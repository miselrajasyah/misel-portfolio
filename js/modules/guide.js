import { h, $, svgIcon, reducedMotion, safeStore } from './util.js';
import { t } from '../i18n/i18n.js';
import { sfx } from './sound.js';
import { openMission, uiState, renderMissionFilters, renderMissionGrid } from './render.js';

const art = {
  dk: `<svg viewBox="0 0 120 140" role="img" aria-hidden="true"><defs><linearGradient id="gg-dk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8ecae6"/><stop offset="1" stop-color="#64a6bd"/></linearGradient></defs><path d="M60 8l46 26v58l-46 40-46-40V34z" fill="#121924" stroke="url(#gg-dk)" stroke-width="3"/><path d="M60 22l34 19v44l-34 30-34-30V41z" fill="none" stroke="#8ecae6" stroke-opacity=".35" stroke-width="1.5"/><path d="M32 86L60 40l28 46M44 72h32" fill="none" stroke="#dce7f2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="60" cy="40" r="5" fill="#8ecae6"/></svg>`,
  fox: `<svg viewBox="0 0 120 140" role="img" aria-hidden="true"><defs><linearGradient id="gg-fox" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#64a6bd"/><stop offset="1" stop-color="#dce7f2"/></linearGradient></defs><path d="M60 8l46 26v58l-46 40-46-40V34z" fill="#121924" stroke="url(#gg-fox)" stroke-width="3"/><path d="M60 22l34 19v44l-34 30-34-30V41z" fill="none" stroke="#64a6bd" stroke-opacity=".35" stroke-width="1.5"/><circle cx="60" cy="68" r="12" fill="none" stroke="#dce7f2" stroke-width="5"/><path d="M60 38v12M60 86v12M30 68h12M78 68h12M39 47l9 9M72 80l9 9M81 47l-9 9M48 80l-9 9" stroke="#8ecae6" stroke-width="4" stroke-linecap="round"/></svg>`,
  alf: `<svg viewBox="0 0 120 140" role="img" aria-hidden="true"><defs><linearGradient id="gg-alf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dce7f2"/><stop offset="1" stop-color="#c89d54"/></linearGradient></defs><path d="M60 8l46 26v58l-46 40-46-40V34z" fill="#121924" stroke="url(#gg-alf)" stroke-width="3"/><path d="M60 22l34 19v44l-34 30-34-30V41z" fill="none" stroke="#dce7f2" stroke-opacity=".35" stroke-width="1.5"/><rect x="34" y="52" width="52" height="38" rx="5" fill="none" stroke="#dce7f2" stroke-width="5"/><path d="M34 56l26 20 26-20" fill="none" stroke="#8ecae6" stroke-width="5" stroke-linejoin="round"/></svg>`
};

const script = {
  dk: { lines: ['dk.1', 'dk.2', 'dk.3'], actions: [['dk.a1', { m: 'm01' }], ['dk.a2', { m: 'm02' }], ['dk.a3', { m: 'm03' }], ['dk.a4', { go: '#missions' }]] },
  fox: { lines: ['fox.1', 'fox.2', 'fox.3'], actions: [['fox.a1', { go: '#toolkit-box' }], ['fox.a2', { cat: 'game' }], ['fox.a3', { cat: 'web' }]] },
  alf: { lines: ['alf.1', 'alf.2', 'alf.3'], actions: [['alf.a1', { dl: 'assets/files/CV_ATS_Misel_Rajasyah_Hadi_Putra.pdf' }], ['alf.a2', { dl: 'assets/files/CV_Misel_Rajasyah_Hadi_Putra_Design.pdf' }], ['alf.a3', { go: '#plan-box' }], ['alf.a4', { go: '#contact' }]] }
};

const names = ['dk', 'fox', 'alf'];
let who = 'dk';
let page = 0;
let typing = null;
let panel;
let dock;
let bubbleVisible;
let bubbleSr;
let actionsBox;
let pageLabel;
let portrait;
let nextBtn;
let tabs;

const go = (sel) => {
  const el = $(sel);
  if (!el) return;
  el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
};

const run = (a) => {
  sfx.click();
  if (a.m) { openMission(a.m); return; }
  if (a.go) { go(a.go); close(); return; }
  if (a.cat) {
    uiState.filter = a.cat;
    renderMissionFilters();
    renderMissionGrid(true);
    go('#missions');
    close();
    return;
  }
  if (a.dl) {
    const link = h('a', { href: a.dl, download: '' });
    document.body.append(link);
    link.click();
    link.remove();
  }
};

const say = () => {
  const s = script[who];
  const text = t(s.lines[page]);
  if (typing) clearInterval(typing);
  bubbleSr.textContent = text;
  pageLabel.textContent = `${page + 1} / ${s.lines.length}`;
  const last = page === s.lines.length - 1;
  nextBtn.hidden = last;
  actionsBox.hidden = !last;
  if (reducedMotion()) { bubbleVisible.textContent = text; return; }
  let i = 0;
  bubbleVisible.textContent = '';
  typing = setInterval(() => {
    i += 2;
    bubbleVisible.textContent = text.slice(0, i);
    if (i % 6 === 0) sfx.talk();
    if (i >= text.length) { clearInterval(typing); typing = null; bubbleVisible.textContent = text; }
  }, 22);
};

const renderActions = () => {
  actionsBox.replaceChildren(...script[who].actions.map(([k, a]) => h('button', { class: 'btn btn-ghost btn-sm', type: 'button', onclick: () => run(a) }, t(k))));
};

const pick = (k, silent = false) => {
  who = k;
  page = 0;
  if (!silent) sfx.click();
  portrait.innerHTML = art[k];
  portrait.dataset.who = k;
  panel.dataset.who = k;
  tabs.forEach((b) => { const on = b.dataset.who === k; b.setAttribute('aria-checked', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
  $('#guide-name').textContent = t(`guide.${k}.n`);
  $('#guide-role').textContent = t(`guide.${k}.r`);
  renderActions();
  if (silent) { const tx = t(script[k].lines[0]); bubbleVisible.textContent = tx; bubbleSr.textContent = tx; pageLabel.textContent = `1 / ${script[k].lines.length}`; nextBtn.hidden = false; actionsBox.hidden = true; return; }
  say();
};

export const openGuide = () => {
  panel.hidden = false;
  dock.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => panel.classList.add('is-open'));
  sfx.open();
  safeStore.sset('mr-guide-seen', '1');
  pick(who, true); say();
};

const close = () => {
  if (panel.hidden) return;
  panel.classList.remove('is-open');
  dock.setAttribute('aria-expanded', 'false');
  if (typing) { clearInterval(typing); typing = null; }
  setTimeout(() => { panel.hidden = true; }, reducedMotion() ? 0 : 240);
  sfx.close();
};

export const refreshGuide = () => {
  if (!panel) return;
  $('#guide-name').textContent = t(`guide.${who}.n`);
  $('#guide-role').textContent = t(`guide.${who}.r`);
  tabs.forEach((b) => { b.setAttribute('aria-label', `${t(`guide.${b.dataset.who}.n`)}, ${t(`guide.${b.dataset.who}.r`)}`); });
  renderActions();
  const s = script[who];
  const text = t(s.lines[page]);
  bubbleVisible.textContent = text;
  bubbleSr.textContent = text;
  dock.setAttribute('aria-label', t('guide.open'));
  $('#guide-close').setAttribute('aria-label', t('guide.close'));
  $('#guide-pick').setAttribute('aria-label', t('guide.pick'));
  nextBtn.textContent = t('guide.next');
  panel.setAttribute('aria-label', t('guide.title'));
};

export const initGuide = () => {
  portrait = h('div', { class: 'guide-art', 'aria-hidden': 'true' });
  bubbleVisible = h('p', { class: 'guide-text', 'aria-hidden': 'true' });
  bubbleSr = h('p', { class: 'sr-only', 'aria-live': 'polite' });
  actionsBox = h('div', { class: 'guide-actions' });
  pageLabel = h('span', { class: 'guide-page' });
  nextBtn = h('button', { class: 'btn btn-primary btn-sm', type: 'button', onclick: () => { sfx.click(); page += 1; say(); } }, t('guide.next'));
  tabs = names.map((k) => h('button', {
    class: 'guide-tab', type: 'button', role: 'radio', 'data-who': k, 'aria-checked': k === who ? 'true' : 'false',
    onclick: () => pick(k),
    onkeydown: (e) => {
      const i = names.indexOf(k);
      const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = names[(i + d + 3) % 3];
      pick(n);
      tabs[names.indexOf(n)].focus();
    }
  }, h('span', { class: 'guide-mini', html: art[k] })));
  panel = h('aside', { class: 'guide', hidden: true, 'aria-label': t('guide.title') },
    h('div', { class: 'guide-head' },
      h('div', { class: 'guide-id' }, h('p', { class: 'guide-name', id: 'guide-name' }), h('p', { class: 'guide-role', id: 'guide-role' })),
      h('button', { class: 'guide-x', id: 'guide-close', type: 'button', onclick: close, 'aria-label': t('guide.close') }, svgIcon('i-close'))),
    h('div', { class: 'guide-picker', id: 'guide-pick', role: 'radiogroup', 'aria-label': t('guide.pick') }, tabs),
    h('div', { class: 'guide-stage' }, portrait,
      h('div', { class: 'guide-bubble' }, bubbleVisible, bubbleSr,
        h('div', { class: 'guide-foot' }, pageLabel, nextBtn), actionsBox)));
  dock = h('button', { class: 'guide-dock', type: 'button', 'aria-expanded': 'false', 'aria-label': t('guide.open'), onclick: () => { if (panel.hidden) openGuide(); else close(); } },
    h('span', { class: 'guide-dock-art', html: art.dk }),
    h('span', { class: 'guide-dock-ping', 'aria-hidden': 'true' }));
  document.body.append(panel, dock);
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); dock.focus(); } });
  pick('dk', true);
  panel.hidden = true;
  panel.classList.remove('is-open');
  document.addEventListener('langchange', refreshGuide);
  if (!safeStore.sget('mr-guide-seen')) setTimeout(() => dock.classList.add('is-ping'), 6000);
};
