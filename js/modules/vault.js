import { h, $, svgIcon, trapFocus, lockScroll } from './util.js';
import { t, L } from '../i18n/i18n.js';
import { sfx } from './sound.js';
import { store } from './store.js';
import { cmsConfigured, loadFirebase, watchAuth, signIn, signOutAdmin, saveDoc, removeDoc, uploadImage } from './cms.js';

let root;
let release = null;
let opener = null;
let user = null;
let unwatch = null;
let tab = 'missions';

const LANG3 = ['id', 'en', 'ja'];

const schemas = {
  missions: [
    ['num', 'number'], ['cats', 'text', 'game, web, ped, res, glob'], ['title', 'l'], ['tag', 'l'], ['period', 'l'],
    ['k', 'lt'], ['r', 'lt'], ['p', 'lt'], ['h', 'lt'], ['numbers', 'numbers'], ['tech', 'text', 'Unity, Python'],
    ['note', 'l'], ['images', 'images'], ['videoUrl', 'text', 'https://...']
  ],
  awards: [['level', 'select', ['univ', 'school']], ['year', 'number'], ['name', 'l'], ['org', 'text'], ['date', 'l'], ['result', 'l'], ['certs', 'images']],
  copyrights: [['title', 'l'], ['sub', 'l'], ['reg', 'text'], ['app', 'text'], ['date', 'l'], ['type', 'l'], ['role', 'l'], ['img', 'image']],
  photos: [['img', 'image'], ['g', 'select', ['class', 'campus', 'cube', 'global', 'me']], ['cap', 'l']],
  videos: [['url', 'text', 'https://www.instagram.com/reel/...'], ['title', 'l']],
  publications: [['year', 'number'], ['date', 'l'], ['title', 'text'], ['venue', 'text'], ['authors', 'text'], ['url', 'text', 'https://...']]
};

const labelFor = (name) => name;

const buildField = (def, value) => {
  const [name, type, extra] = def;
  const id = `vf-${name}`;
  const wrap = h('div', { class: `vf vf-${type}` });
  const lab = (txt, forId) => h('label', { for: forId, text: txt });
  let read;
  if (type === 'text' || type === 'number') {
    const inp = h('input', { id, type: type === 'number' ? 'number' : 'text', value: value == null ? '' : Array.isArray(value) ? value.join(', ') : value, placeholder: Array.isArray(extra) ? '' : extra || '' });
    wrap.append(lab(labelFor(name), id), inp);
    read = () => (type === 'number' ? Number(inp.value) : inp.value.trim());
  } else if (type === 'select') {
    const sel = h('select', { id }, extra.map((o) => h('option', { value: o, selected: o === value }, o)));
    wrap.append(lab(labelFor(name), id), sel);
    read = () => sel.value;
  } else if (type === 'l' || type === 'lt') {
    const v = value && typeof value === 'object' ? value : { id: value || '', en: value || '', ja: value || '' };
    const inps = LANG3.map((lg) => {
      const el = type === 'l' ? h('input', { id: `${id}-${lg}`, type: 'text', value: v[lg] || '' }) : h('textarea', { id: `${id}-${lg}`, rows: '3' }, v[lg] || '');
      return h('div', { class: 'vf-l' }, h('label', { for: `${id}-${lg}`, text: `${labelFor(name)} (${lg.toUpperCase()})` }), el);
    });
    wrap.append(...inps);
    read = () => Object.fromEntries(LANG3.map((lg, i) => [lg, inps[i].querySelector('input,textarea').value.trim()]));
  } else if (type === 'numbers') {
    const nums = Array.isArray(value) ? value : [];
    const areas = LANG3.map((lg) => {
      const text = nums.map((n) => `${n.v} | ${(n.l && n.l[lg]) || ''}`).join('\n');
      return h('div', { class: 'vf-l' }, h('label', { for: `${id}-${lg}`, text: `numbers value | label (${lg.toUpperCase()})` }), h('textarea', { id: `${id}-${lg}`, rows: '4' }, text));
    });
    wrap.append(...areas);
    read = () => {
      const rows = areas.map((a) => a.querySelector('textarea').value.split('\n').map((s) => s.trim()).filter(Boolean));
      const n = Math.max(...rows.map((r) => r.length), 0);
      return Array.from({ length: n }, (_, i) => {
        const parse = (r) => { const [v, ...rest] = (r[i] || '').split('|'); return [(v || '').trim(), rest.join('|').trim()]; };
        const parts = rows.map(parse);
        return { v: parts.find((p) => p[0])?.[0] || '', l: Object.fromEntries(LANG3.map((lg, j) => [lg, parts[j][1]])) };
      }).filter((x) => x.v);
    };
  } else if (type === 'image' || type === 'images') {
    const multi = type === 'images';
    const area = h('textarea', { id, rows: multi ? '3' : '1', placeholder: 'https://... / kg-05' }, Array.isArray(value) ? value.join('\n') : value || '');
    const status = h('span', { class: 'vf-status', 'aria-live': 'polite' });
    const file = h('input', { type: 'file', accept: 'image/*', class: 'sr-only', id: `${id}-file`, onchange: async () => {
      const f = file.files[0];
      if (!f) return;
      status.textContent = t('vault.uploading');
      try {
        const url = await uploadImage(f, (p) => { status.textContent = `${t('vault.uploading')} ${Math.round(p * 100)}%`; });
        area.value = multi ? `${area.value.trim()}${area.value.trim() ? '\n' : ''}${url}` : url;
        status.textContent = t('vault.saved');
      } catch { status.textContent = t('f.error'); }
    } });
    wrap.append(lab(labelFor(name), id), area, h('label', { class: 'btn btn-ghost btn-sm', for: `${id}-file` }, svgIcon('i-upload'), t('vault.upload')), file, status);
    read = () => (multi ? area.value.split(/\n|,/).map((s) => s.trim()).filter(Boolean) : area.value.trim());
  }
  return { node: wrap, name, read };
};

const sourceList = (col) => store.remote[col] || [];

const renderEditor = (body, col, doc) => {
  const fields = schemas[col].map((d) => buildField(d, doc ? doc[d[0]] : undefined));
  const status = h('p', { class: 'vault-status', role: 'status' });
  const idInput = h('input', { type: 'text', id: 'vf-docid', value: doc ? doc.docId : '', placeholder: 'm01 (replace a built-in entry) or empty for new', 'aria-label': 'Document ID' });
  const form = h('form', { class: 'vault-form', onsubmit: async (e) => {
    e.preventDefault();
    status.textContent = t('vault.saving');
    try {
      const data = Object.fromEntries(fields.map((f) => [f.name, f.read()]));
      const docId = idInput.value.trim() || null;
      await saveDoc(col, docId, data);
      sfx.click();
      status.textContent = t('vault.saved');
      renderBody();
    } catch { status.textContent = t('f.error'); }
  } },
    h('div', { class: 'vf' }, h('label', { for: 'vf-docid', text: 'docId' }), idInput),
    fields.map((f) => f.node),
    h('div', { class: 'vault-acts' },
      h('button', { class: 'btn btn-signal', type: 'submit', text: t('vault.save') }),
      doc ? h('button', { class: 'btn btn-ghost', type: 'button', onclick: () => renderBody(), text: t('vault.cancel') }) : null),
    status);
  body.append(form);
};

function renderBody() {
  const body = $('#vault-body');
  if (!body) return;
  body.replaceChildren();
  if (!cmsConfigured()) { body.append(h('p', { class: 'vault-msg', text: t('vault.notConfigured') })); return; }
  if (!user) {
    const msg = h('p', { class: 'vault-msg', role: 'status' });
    body.append(h('form', { class: 'vault-form', onsubmit: async (e) => {
      e.preventDefault();
      msg.textContent = '';
      try { await signIn($('#vl-email').value.trim(), $('#vl-pass').value); } catch { msg.textContent = t('vault.fail'); }
    } },
      h('div', { class: 'vf' }, h('label', { for: 'vl-email', text: t('vault.email') }), h('input', { id: 'vl-email', type: 'email', autocomplete: 'username', required: true })),
      h('div', { class: 'vf' }, h('label', { for: 'vl-pass', text: t('vault.pass') }), h('input', { id: 'vl-pass', type: 'password', autocomplete: 'current-password', required: true })),
      h('button', { class: 'btn btn-signal', type: 'submit', text: t('vault.login') }), msg));
    return;
  }
  if (user.denied) {
    body.append(h('p', { class: 'vault-msg', text: t('vault.denied') }), h('button', { class: 'btn btn-ghost', type: 'button', onclick: () => signOutAdmin(), text: t('vault.logout') }));
    return;
  }
  const cols = ['missions', 'awards', 'copyrights', 'photos', 'videos', 'publications'];
  body.append(
    h('div', { class: 'vault-who' }, h('span', { text: `${t('vault.signedAs')} ${user.email}` }), h('button', { class: 'btn btn-ghost btn-sm', type: 'button', onclick: () => signOutAdmin(), text: t('vault.logout') })),
    h('p', { class: 'note', text: t('vault.hint') }),
    h('div', { class: 'tabs vault-tabs', role: 'tablist' }, cols.map((c) => h('button', { class: `tab${tab === c ? ' is-on' : ''}`, role: 'tab', type: 'button', 'aria-selected': tab === c ? 'true' : 'false', onclick: () => { tab = c; renderBody(); } }, t(`vault.${c}`)))));
  const list = sourceList(tab);
  const wrap = h('div', { class: 'vault-grid' });
  const left = h('div', { class: 'vault-list' }, h('h3', { text: t('vault.remote') }));
  if (!list.length) left.append(h('p', { class: 'note', text: t('vault.none') }));
  list.forEach((d) => {
    const title = L(d.title || d.name || d.cap) || d.url || d.docId;
    left.append(h('div', { class: 'vault-item' },
      h('span', { text: `${d.docId}: ${title}` }),
      h('button', { class: 'btn btn-ghost btn-sm', type: 'button', onclick: () => { const ed = $('#vault-editor'); ed.replaceChildren(); renderEditor(ed, tab, d); ed.scrollIntoView({ block: 'nearest' }); }, text: t('vault.edit') }),
      h('button', { class: 'btn btn-ghost btn-sm', type: 'button', onclick: async () => { if (confirm(t('vault.confirmDelete'))) { await removeDoc(tab, d.docId); sfx.close(); } }, text: t('vault.delete') })));
  });
  const ed = h('div', { class: 'vault-editor', id: 'vault-editor' }, h('h3', { text: t('vault.new') }));
  wrap.append(left, ed);
  body.append(wrap);
  renderEditor(ed, tab, null);
}

export const openVault = () => {
  if (!root) {
    root = h('div', { class: 'vault', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'vault-title', hidden: true },
      h('div', { class: 'vault-backdrop', onclick: closeVault }),
      h('div', { class: 'vault-sheet' },
        h('header', { class: 'vault-head' },
          h('div', {}, h('h2', { id: 'vault-title', text: t('vault.title') }), h('p', { class: 'note', text: t('vault.lead') })),
          h('button', { class: 'mdos-close', type: 'button', onclick: closeVault, 'aria-label': t('vault.close') }, svgIcon('i-close'))),
        h('div', { id: 'vault-body' })));
    document.body.append(root);
  }
  opener = document.activeElement;
  $('#vault-title', root).textContent = t('vault.title');
  root.hidden = false;
  lockScroll(true);
  sfx.signal();
  release = trapFocus(root, closeVault);
  requestAnimationFrame(() => root.classList.add('is-open'));
  renderBody();
  if (cmsConfigured() && !unwatch) {
    loadFirebase().then(() => watchAuth((u) => { user = u; renderBody(); })).then((fn) => { unwatch = fn; });
  }
  setTimeout(() => { const f = $('input,button.mdos-close', root); if (f) f.focus(); }, 60);
};

export function closeVault() {
  if (!root || root.hidden) return;
  root.classList.remove('is-open');
  root.hidden = true;
  lockScroll(false);
  if (release) release();
  release = null;
  if (opener && opener.focus) opener.focus({ preventScroll: true });
}

document.addEventListener('datachange', () => { if (root && !root.hidden && user && !user.denied) renderBody(); });
document.addEventListener('langchange', () => { if (root && !root.hidden) { $('#vault-title', root).textContent = t('vault.title'); renderBody(); } });
