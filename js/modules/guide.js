import { h, $, svgIcon, reducedMotion, safeStore } from './util.js';
import { t } from '../i18n/i18n.js';
import { sfx } from './sound.js';
import { openMission, uiState, renderMissionFilters, renderMissionGrid } from './render.js';

const art = {
  dk: `<svg viewBox="0 0 120 140" role="img" aria-hidden="true"><path d="M4 140C6 110 30 98 60 96c30 2 54 14 56 44z" fill="#0d131d" stroke="#2c3445" stroke-width="1.5"/><path d="M28 102l32 18 32-18 8 38H20z" fill="#0b0e13"/><ellipse cx="60" cy="128" rx="15" ry="7.5" fill="#8ecae6"/><path d="M47 128l5-3 3 2 5-2 5 2 3-2 5 3-5 1-3 3-5-2-5 2-3-3z" fill="#05070a"/><path d="M50 88h20l3 16-13 9-13-9z" fill="#171c25"/><path d="M33 50 37 8l12 22h22l12-22 4 42c2 22-8 40-27 45-19-5-29-23-27-45z" fill="#0f1319" stroke="#2c3445" stroke-width="1.5"/><path d="M41 67c5 13 12 23 19 25 7-2 14-12 19-25-6 4-12 6-19 6s-13-2-19-6z" fill="#cfc4b4"/><path d="M53 82h14" stroke="#05070a" stroke-width="2" stroke-linecap="round"/><path d="M43 55l13 5-2 5-12-3zM77 55l-13 5 2 5 12-3z" fill="#dce7f2"/><path d="M40 46l20 6 20-6" stroke="#05070a" stroke-width="3" fill="none"/></svg>`,
  fox: `<svg viewBox="0 0 120 140" role="img" aria-hidden="true"><path d="M4 140C6 112 28 100 60 98c32 2 54 14 56 42z" fill="#2a3140" stroke="#3b4559" stroke-width="1.5"/><path d="M46 98l14 20 14-20 8 4-22 38-22-38z" fill="#dce7f2"/><path d="M56 106h8l3 28-7 6-7-6z" fill="#64a6bd"/><path d="M52 88h16l2 14-10 8-10-8z" fill="#7e5d48"/><ellipse cx="60" cy="58" rx="27" ry="34" fill="#9b765d"/><path d="M33 52c-2-22 11-34 27-34s29 12 27 34c-3-9-8-13-14-14-9 4-31 4-40 0-0 3-2 8 0 14z" fill="#15110f"/><rect x="38" y="52" width="19" height="13" rx="3" fill="none" stroke="#8ecae6" stroke-width="2.2"/><rect x="63" y="52" width="19" height="13" rx="3" fill="none" stroke="#8ecae6" stroke-width="2.2"/><path d="M57 57h6" stroke="#8ecae6" stroke-width="2"/><circle cx="47" cy="58" r="2" fill="#05070a"/><circle cx="72" cy="58" r="2" fill="#05070a"/><path d="M51 80c5 4 13 4 18 0" stroke="#3c2a20" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M87 58q6 4 3 14" stroke="#05070a" stroke-width="2" fill="none"/><circle cx="89" cy="73" r="2.4" fill="#8ecae6"/><path d="M36 112h10v6H36z" fill="#8ecae6" opacity=".9"/></svg>`,
  alf: `<svg viewBox="0 0 120 140" role="img" aria-hidden="true"><path d="M4 140C6 112 28 100 60 98c32 2 54 14 56 42z" fill="#0d131d" stroke="#2c3445" stroke-width="1.5"/><path d="M42 100l18 40 18-40 6 3-24 37-24-37z" fill="#dce7f2"/><path d="M48 116l12 24 12-24-12-8z" fill="#3a4252"/><path d="M50 98l10 8 10-8-4 9h-12z" fill="#05070a"/><path d="M52 90h16l2 10-10 7-10-7z" fill="#cdb7a1"/><ellipse cx="60" cy="58" rx="25" ry="33" fill="#d8c3ae"/><path d="M35 56c-3-10-2-22 6-30-8 2-12 12-10 22zM85 56c3-10 2-22-6-30 8 2 12 12 10 22z" fill="#cfd2d8"/><path d="M33 62c-2-8 0-16 4-20l2 28zM87 62c2-8 0-16-4-20l-2 28z" fill="#cfd2d8"/><path d="M42 50c4-3 10-3 14 0M64 50c4-3 10-3 14 0" stroke="#8d939f" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="49" cy="58" r="2" fill="#05070a"/><circle cx="71" cy="58" r="2" fill="#05070a"/><path d="M60 62v9" stroke="#a88f78" stroke-width="2" stroke-linecap="round"/><path d="M52 80c5 3 11 3 16 0" stroke="#7a5f4d" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M52 40c4-6 12-6 16 0" stroke="#bfc3cb" stroke-width="2" fill="none"/></svg>`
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
  nextBtn = h('button', { class: 'btn btn-signal btn-sm', type: 'button', onclick: () => { sfx.click(); page += 1; say(); } }, t('guide.next'));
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
