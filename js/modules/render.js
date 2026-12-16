import { h, $, $$, svgIcon, imgInfo, trapFocus, lockScroll, reducedMotion, embedFor, joinMeta } from './util.js';
import { glide } from './fx.js';
import { createFilm } from './film.js';
import { t, L, getLang } from '../i18n/i18n.js';
import { sfx } from './sound.js';
import * as viewer from './viewer.js';
import { store } from './store.js';
import { site, pillars, assessment, toolkit, readiness } from '../data/site.js';
import { languages, programmes, techCredentials } from '../data/archive.js';
import { cvSets, dossierPages } from '../data/media.js';

const ui = {
  filter: 'all',
  archiveTab: 'a',
  awardsFilter: 'all',
  galleryFilter: 'all',
  ready: 'academic',
  dossier: 1,
  mission: null
};

const num = (n) => String(n).padStart(2, '0');
const fill = (box, ...kids) => box.replaceChildren(...kids.flat(Infinity).filter((x) => x != null && x !== false && x !== 'null' && x !== 'undefined'));
const clean = (arr) => (Array.isArray(arr) ? arr : []).filter((x) => x && x !== 'null' && x !== 'undefined');

const imgItems = (names, caption) => names.map((n) => {
  const i = imgInfo(n);
  return { type: 'image', src: i.src, thumb: i.thumb, w: i.w, h: i.h, caption };
});

const openImages = (names, index, origin, caption) => {
  sfx.click();
  viewer.open(imgItems(names, caption), index, origin);
};

const thumbBtn = (name, caption, group, index, cls = 'cert-th') => {
  const i = imgInfo(name);
  return h('button', { class: cls, type: 'button', 'data-tilt': '', 'aria-label': `${typeof caption === 'string' ? caption : L(caption)} (${index + 1}/${group.length})`, onclick: (e) => openImages(group, index, e.currentTarget.querySelector('img'), caption) },
    h('img', { src: i.thumb, alt: '', width: i.w, height: i.h, loading: 'lazy', decoding: 'async' }),
    h('span', { class: 'tilt-glare', 'aria-hidden': 'true' }));
};

export const renderStats = () => {
  const box = $('#stats');
  if (!box) return;
  box.replaceChildren(...site.stats.map((s) => h('li', { class: 'stat' },
    h('span', { class: 'stat-n', 'data-count': s.value, 'data-decimals': s.decimals, 'data-suffix': s.suffix, text: s.decimals ? s.value.toFixed(s.decimals) : `${s.value}${s.suffix}` }),
    h('span', { class: 'stat-l', text: t(`stat.${s.key}`) }))));
};

export const renderStory = () => {
  const box = $('#story');
  if (!box) return;
  const col = (k, cls) => h('li', { class: `story-panel ${cls}` },
    h('p', { class: 'story-k', text: t(`story.${k}`) }),
    h('h4', { text: t(`story.${k[0]}.t`) }),
    h('ul', {}, [1, 2, 3].map((i) => h('li', { text: t(`story.${k[0]}.${i}`) }))));
  fill(box, col('from', 'sp-1'), col('to', 'sp-2'), col('next', 'sp-3'));
};

export const renderTargets = () => {
  const box = $('#targets');
  if (!box) return;
  const card = (kind, key, cls) => h('article', { class: `target ${cls}` },
    h('p', { class: 'target-k', text: t(`target.${kind}`) }),
    h('h4', { text: t(`target.${key}.n`) }),
    h('ul', {}, [1, 2, 3].map((i) => h('li', { text: t(`target.${key}.${i}`) }))));
  fill(box, card('main', 'ui', 't-main'), card('reach', 'nus', 't-reach'), card('also', 'abroad', 't-also'));
};

export const renderReadiness = () => {
  const box = $('#ready');
  if (!box) return;
  const ring = h('div', { class: 'ready-ring', role: 'tablist', 'aria-label': t('ready.title') });
  readiness.forEach((k, i) => {
    const on = ui.ready === k;
    ring.append(h('button', {
      class: `ready-node${on ? ' is-on' : ''}`, type: 'button', role: 'tab', id: `rd-${k}`, 'aria-selected': on ? 'true' : 'false', 'aria-controls': 'ready-detail',
      style: { '--a': `${i * 60}deg` }, tabindex: on ? '0' : '-1',
      onclick: () => { ui.ready = k; sfx.click(); renderReadiness(); $(`#rd-${k}`).focus(); },
      onkeydown: (e) => {
        const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        ui.ready = readiness[(i + d + readiness.length) % readiness.length];
        renderReadiness();
        $(`#rd-${ui.ready}`).focus();
      }
    }, h('span', { text: t(`ready.${k}`) })));
  });
  ring.append(h('div', { class: 'ready-core', 'aria-hidden': 'true' }, h('span', { text: t('ready.center') })));
  const svg = `<svg class="ready-lines" viewBox="-100 -100 200 200" aria-hidden="true"><polygon points="${readiness.map((_, i) => { const a = (i * 60 - 90) * Math.PI / 180; return `${(Math.cos(a) * 78).toFixed(1)},${(Math.sin(a) * 78).toFixed(1)}`; }).join(' ')}"/><polygon points="${readiness.map((_, i) => { const a = (i * 60 - 90) * Math.PI / 180; return `${(Math.cos(a) * 40).toFixed(1)},${(Math.sin(a) * 40).toFixed(1)}`; }).join(' ')}"/>${readiness.map((_, i) => { const a = (i * 60 - 90) * Math.PI / 180; return `<line x1="0" y1="0" x2="${(Math.cos(a) * 78).toFixed(1)}" y2="${(Math.sin(a) * 78).toFixed(1)}"/>`; }).join('')}</svg>`;
  const wrap = h('div', { class: 'ready-stage', html: svg });
  wrap.append(ring);
  fill(box, wrap,
    h('div', { class: 'ready-detail', id: 'ready-detail', role: 'tabpanel', 'aria-labelledby': `rd-${ui.ready}`, 'aria-live': 'polite' },
      h('p', { class: 'ready-hint', text: t('ready.hint') }),
      h('h4', { text: t(`ready.${ui.ready}`) }),
      h('p', { text: t(`ready.${ui.ready}.e`) }),
      h('p', { class: 'ready-note', text: t('ready.note') })));
};

export const renderPlan = () => {
  const box = $('#plan');
  if (!box) return;
  const steps = [['now', 3], ['next', 4], ['then', 3], ['backup', 3]];
  box.replaceChildren(...steps.map(([k, n], i) => h('li', { class: `plan-step ps-${i + 1}` },
    h('p', { class: 'plan-k', text: t(`plan.${k}`) }),
    h('h4', { text: t(`plan.${k}.h`) }),
    h('ul', {}, Array.from({ length: n }, (_, j) => h('li', { text: t(`plan.${k}.${j + 1}`) }))))));
  if (!$('.plan-track')) {
    box.after(h('div', { class: 'plan-track', 'aria-hidden': 'true', 'data-label': t('plan.track') },
      h('span', { class: 'pt-line' }), h('span', { class: 'pt-fill' }),
      [0, 1, 2, 3].map((i) => h('span', { class: 'pt-node', style: { left: `${(i * 100) / 3}%` } })),
      h('span', { class: 'batpod' }, svgIcon('i-batpod', 'pod-svg'))));
  }
};

export const renderSkills = () => {
  const pBox = $('#pillars');
  if (pBox) {
    const ms = store.missions;
    pBox.replaceChildren(...pillars.map((p, i) => h('article', { class: `pillar pl-${i + 1}` },
      h('h4', { text: L(p.title) }),
      h('ul', {}, p.items.map((it) => h('li', { text: L(it) }))),
      h('div', { class: 'pillar-ev' },
        h('span', { class: 'pillar-evk', text: `${t('skills.evidence')}:` }),
        p.evidence.map((n) => {
          const m = ms.find((x) => x.num === n);
          return m ? h('button', { class: 'chip-link', type: 'button', onclick: () => openMission(m.id), 'aria-label': `${num(n)}: ${L(m.title)}` }, num(n)) : null;
        })))));
  }
  const aBox = $('#assess');
  if (aBox) aBox.replaceChildren(...assessment.map((a) => h('li', { class: 'assess-item' }, h('h4', { text: L(a.t) }), h('p', { text: L(a.d) }))));
  const tBox = $('#toolkit');
  if (tBox) tBox.replaceChildren(...toolkit.map((x, i) => h('li', { class: 'tool', style: { '--i': i }, tabindex: '0' }, x)));
};

const spans = ['w7 r2', 'w5 r1', 'w5 r1', 'w4 r2', 'w4 r1', 'w4 r1', 'w8 r1', 'w4 r1', 'w6 r1'];
const catLabel = (c) => t(`missions.${c}`);

export const renderMissionFilters = () => {
  const box = $('#mfilters');
  if (!box) return;
  const cats = ['all', 'game', 'web', 'ped', 'res', 'glob'];
  box.replaceChildren(...cats.map((c) => h('button', {
    class: `chip${ui.filter === c ? ' is-on' : ''}`, type: 'button', 'aria-pressed': ui.filter === c ? 'true' : 'false',
    onclick: () => { ui.filter = c; sfx.click(); renderMissionFilters(); renderMissionGrid(true); }
  }, catLabel(c))));
};

export const renderMissionGrid = (animate = false) => {
  const grid = $('#mgrid');
  if (!grid) return;
  const list = store.missions.filter((m) => ui.filter === 'all' || m.cats.includes(ui.filter));
  if (!list.length) { grid.replaceChildren(h('p', { class: 'empty', text: t('missions.empty') })); return; }
  grid.replaceChildren(...list.map((m, i) => {
    const first = clean(m.images)[0];
    const info = first ? imgInfo(first) : null;
    const tile = h('button', {
      class: `tile ${spans[i % spans.length].split(' ').map((s) => `tile-${s}`).join(' ')}${m.bonus ? ' is-bonus' : ''}`, type: 'button',
      'data-tilt': '', 'data-speed': '',
      onclick: () => openMission(m.id)
    },
      h('span', { class: 'tile-in' },
        info ? h('img', { class: 'tile-bg', src: info.thumb, alt: '', loading: 'lazy', decoding: 'async', width: info.w, height: info.h }) : h('span', { class: 'tile-bg tile-bg--none', 'aria-hidden': 'true' }),
        h('span', { class: 'tile-ht', 'aria-hidden': 'true' }),
        h('span', { class: 'tile-sp', 'aria-hidden': 'true' }),
        m.classified ? h('span', { class: 'tile-lock', 'aria-hidden': 'true', text: t('classified.head') }) : null,
        h('span', { class: 'tile-num burst', 'aria-hidden': 'true' }, num(m.num)),
        h('span', { class: 'tile-body' },
          h('span', { class: 'tile-tag', text: m.bonus ? t('missions.bonus') : L(m.tag) }),
          h('span', { class: 'tile-title', text: L(m.title) }),
          m.numbers && m.numbers[0] ? h('span', { class: 'tile-key' }, h('b', { text: m.numbers[0].v }), ` ${L(m.numbers[0].l)}`) : null)));
    if (animate && !reducedMotion()) tile.animate([{ opacity: 0, transform: 'translateY(22px) skewY(2deg)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 55, easing: 'ease-out', fill: 'backwards' });
    return tile;
  }));
};

let mdos = null;
let mdosRelease = null;

const buildMissionDossier = () => {
  mdos = h('div', { class: 'mdos', role: 'dialog', 'aria-modal': 'true', hidden: true, 'aria-labelledby': 'mdos-title' },
    h('div', { class: 'mdos-backdrop', onclick: closeMission }),
    h('div', { class: 'mdos-sheet' },
      h('button', { class: 'mdos-close', type: 'button', onclick: closeMission, 'aria-label': t('m.close') }, svgIcon('i-close')),
      h('div', { class: 'mdos-scroll', id: 'mdos-scroll' })));
  document.body.append(mdos);
};

const classifiedPanel = (m) => {
  const n0 = (m.numbers || [])[0];
  const head = `[ ${t('classified.head')}${n0 ? `: ${n0.v} ${L(n0.l).toUpperCase()} ${t('classified.verified')}` : ''} ]`;
  const title = h('p', { class: 'cl-head', text: head });
  const status = h('p', { class: 'cl-status', role: 'status', 'aria-live': 'polite' });
  const bar = h('span', { class: 'cl-bar', 'aria-hidden': 'true' }, h('i'));
  const body = h('div', { class: 'cl-body', hidden: true },
    h('ul', { class: 'cl-nums' }, (m.numbers || []).map((n) => h('li', { class: 'knum' }, h('b', { text: n.v }), h('span', { text: L(n.l) })))),
    h('ul', { class: 'cl-tags' }, clean(m.tech).map((x) => h('li', { class: 'tag', text: x }))),
    L(m.note) ? h('p', { class: 'mdos-note', text: L(m.note) }) : null);
  const btn = h('button', { class: 'btn btn-signal btn-sm', type: 'button', 'aria-expanded': 'false' }, svgIcon('i-eye'), t('classified.decrypt'));
  const hud = h('div', { class: 'cl-hud', 'aria-hidden': 'true', html: '<svg viewBox="0 0 200 200"><circle class="r1" cx="100" cy="100" r="92"/><circle class="r2" cx="100" cy="100" r="74"/><circle class="r3" cx="100" cy="100" r="54"/><path class="hx" d="M100 52l42 24v48l-42 24-42-24V76z"/><line class="sw" x1="100" y1="100" x2="100" y2="8"/><use href="#i-bat" x="70" y="84" width="60" height="30"/></svg>' });
  let busy = false;
  const glyphs = '#%&01ABCDEF<>/\\=+*';
  btn.addEventListener('click', () => {
    if (busy) return;
    if (btn.getAttribute('aria-expanded') === 'true') {
      body.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      btn.replaceChildren(svgIcon('i-eye'), t('classified.decrypt'));
      status.textContent = '';
      bar.firstChild.style.width = '0%';
      sfx.close();
      return;
    }
    busy = true;
    sfx.click();
    const steps = reducedMotion() ? 1 : 24;
    let i = 0;
    const tick = () => {
      i += 1;
      const f = i / steps;
      status.textContent = `${t('classified.scan')} ${Math.round(f * 100)}%  ${head.split('').map((ch, k) => (k / head.length < f ? ch : (ch === ' ' ? ' ' : glyphs[Math.floor(Math.random() * glyphs.length)]))).join('')}`;
      bar.firstChild.style.width = `${f * 100}%`;
      if (!reducedMotion()) sfx.decrypt();
      if (i < steps) setTimeout(tick, 60);
      else {
        busy = false;
        body.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
        btn.replaceChildren(svgIcon('i-close'), t('classified.lock'));
        status.textContent = head;
        sfx.open();
        document.dispatchEvent(new CustomEvent('rendered'));
      }
    };
    tick();
  });
  return h('section', { class: 'mdos-evid classified' }, h('h3', { text: t('m.evidence') }),
    h('div', { class: 'cl-box' }, hud, h('div', { class: 'cl-info' }, title, status, bar, btn, body)));
};

const fillMission = () => {
  const ms = store.missions;
  const idx = ms.findIndex((x) => x.id === ui.mission);
  const m = ms[idx];
  if (!m) return;
  const scroll = $('#mdos-scroll');
  const pane = (key, label, text) => h('section', { class: `kp kp-${key}` },
    h('h3', { class: 'kp-cap' }, label),
    h('p', { text: L(text) }));
  const evid = clean(m.images);
  const mTitle = L(m.title);
  fill(scroll, 
    h('header', { class: 'mdos-head' },
      h('span', { class: 'mdos-num burst', 'aria-hidden': 'true' }, num(m.num)),
      h('div', {},
        h('p', { class: 'mdos-tag', text: joinMeta(m.bonus ? t('missions.bonus') : L(m.tag), L(m.period)) }),
        h('h2', { id: 'mdos-title', text: mTitle }))),
    h('div', { class: 'kpgrid' },
      pane('k', t('m.context'), m.k), pane('r', t('m.role'), m.r), pane('p', t('m.process'), m.p), pane('h', t('m.result'), m.h)),
    h('div', { class: 'mdos-row' },
      h('section', { class: 'mdos-nums' },
        h('h3', { text: t('m.numbers') }),
        h('ul', {}, (m.numbers || []).map((n) => h('li', { class: 'knum' }, h('b', { text: n.v }), h('span', { text: L(n.l) }))))),
      h('section', { class: 'mdos-tech' },
        h('h3', { text: t('m.tech') }),
        h('ul', {}, (m.tech || []).map((x) => h('li', { class: 'tag', text: x }))),
        m.note && L(m.note) ? h('p', { class: 'mdos-note', text: L(m.note) }) : null)),
    m.id === 'm08' ? h('div', { class: 'mdos-sky', 'aria-hidden': 'true' }, h('div', { class: 'fleet-bat small' }, svgIcon('i-thebat', 'bat-svg'))) : null,
    evid.length || m.videoUrl ? h('section', { class: 'mdos-evid' },
      h('h3', { text: t('m.evidence') }),
      h('div', { class: 'evid-grid' },
        m.videoUrl ? h('button', { class: 'cert-th cert-th--vid', type: 'button', onclick: () => viewer.open([{ type: 'video', url: m.videoUrl, caption: m.title }], 0, null) }, svgIcon('i-play'), h('span', { text: t('m.video') })) : null,
        evid.map((n, i) => thumbBtn(n, m.title, evid, i)))) : null,
    m.classified || !(evid.length || m.videoUrl) ? classifiedPanel(m) : null,
    h('nav', { class: 'mdos-nav', 'aria-label': t('missions.title') },
      h('button', { class: 'btn btn-ghost', type: 'button', disabled: idx <= 0, onclick: () => stepMission(-1) }, svgIcon('i-chev-left'), t('m.prev')),
      h('button', { class: 'btn btn-ghost', type: 'button', disabled: idx >= ms.length - 1, onclick: () => stepMission(1) }, t('m.next'), svgIcon('i-chev-right'))));
  scroll.scrollTop = 0;
  $('.mdos-close', mdos).setAttribute('aria-label', t('m.close'));
  document.dispatchEvent(new CustomEvent('rendered'));
};

const stepMission = (d) => {
  const ms = store.missions;
  const idx = ms.findIndex((x) => x.id === ui.mission);
  const n = ms[idx + d];
  if (!n) return;
  sfx.page();
  ui.mission = n.id;
  fillMission();
  if (!reducedMotion()) $('#mdos-scroll').animate([{ opacity: 0, transform: 'translateX(30px) skewX(-2deg)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out' });
};

export const openMission = (id) => {
  if (mdos && !mdos.hidden) { stepTo(id); return; }
  glide(() => doOpen(id));
};

const stepTo = (id) => { ui.mission = id; fillMission(); };

const doOpen = (id) => {
  if (!mdos) buildMissionDossier();
  ui.mission = id;
  fillMission();
  mdos.hidden = false;
  lockScroll(true);
  sfx.open();
  mdos.opener = document.activeElement;
  mdosRelease = trapFocus(mdos, () => { if (!viewer.isOpen()) closeMission(); });
  requestAnimationFrame(() => { mdos.classList.add('is-open'); $('.mdos-close', mdos).focus({ preventScroll: true }); });
};

export function closeMission() {
  if (!mdos || mdos.hidden) return;
  sfx.close();
  mdos.classList.remove('is-open');
  const done = () => {
    mdos.hidden = true;
    lockScroll(false);
    if (mdosRelease) mdosRelease();
    mdosRelease = null;
    if (mdos.opener && mdos.opener.focus) mdos.opener.focus({ preventScroll: true });
  };
  if (reducedMotion()) done(); else setTimeout(done, 260);
}

export const missionOpen = () => Boolean(mdos && !mdos.hidden);

const certCaption = (a) => `${L(a.name)}: ${L(a.result)}`;

const renderHki = () => {
  const list = store.copyrights;
  return h('div', { class: 'hki' },
    h('p', { class: 'lead', text: t('hki.lead') }),
    h('ul', { class: 'hki-grid' }, list.map((c, i) => h('li', { class: `hki-card hk-${(i % 4) + 1}` },
      c.img ? thumbBtn(c.img, L(c.title), [c.img], 0, 'cert-th hki-th') : null,
      h('div', { class: 'hki-body' },
        h('p', { class: 'hki-no', text: `${num(i + 1)}` }),
        h('h3', { text: L(c.title) }),
        L(c.sub) ? h('p', { class: 'hki-sub', text: L(c.sub) }) : null,
        h('dl', {},
          h('div', {}, h('dt', { text: t('hki.reg') }), h('dd', { text: c.reg })),
          h('div', {}, h('dt', { text: t('hki.date') }), h('dd', { text: L(c.date) })),
          h('div', {}, h('dt', { text: t('hki.role') }), h('dd', { text: L(c.role) }))),
        c.img ? h('button', { class: 'btn btn-ghost btn-sm', type: 'button', onclick: (e) => openImages([c.img], 0, e.currentTarget, L(c.title)) }, svgIcon('i-eye'), t('hki.open')) : null)))));
};

const renderPubs = () => h('div', { class: 'pubs' },
  h('p', { class: 'lead', text: t('pub.lead') }),
  h('ol', { class: 'pub-list' }, store.publications.map((p) => h('li', { class: 'pub' },
    h('p', { class: 'pub-meta', text: joinMeta(L(p.date), p.venue) }),
    h('h3', { text: p.title }),
    h('p', { class: 'pub-auth' }, h('span', { text: `${t('pub.authors')}: ` }), p.authors),
    h('a', { class: 'btn btn-ghost btn-sm', href: p.url, target: '_blank', rel: 'noopener' }, svgIcon('i-external'), t('pub.link'))))),
  );

const renderAwards = () => {
  const f = ui.awardsFilter;
  const list = store.awards.filter((a) => f === 'all' || a.level === f);
  const chips = ['all', 'univ', 'school'].map((k) => h('button', { class: `chip${f === k ? ' is-on' : ''}`, type: 'button', 'aria-pressed': f === k ? 'true' : 'false', onclick: () => { ui.awardsFilter = k; sfx.click(); renderArchive(); } }, t(`awards.${k}`)));
  return h('div', { class: 'awards' },
    h('p', { class: 'lead', text: t('awards.lead') }),
    h('div', { class: 'chips', role: 'group', 'aria-label': t('awards.lead') }, chips),
    h('ul', { class: 'award-list' }, list.map((a) => h('li', { class: `award aw-${a.level}` },
      h('span', { class: 'award-year', 'aria-hidden': 'true', text: a.year }),
      h('div', { class: 'award-main' },
        h('p', { class: 'award-res', text: L(a.result) }),
        h('h3', { text: L(a.name) }),
        h('p', { class: 'award-org', text: joinMeta(a.org, L(a.date)) })),
      a.certs && a.certs.length
        ? h('div', { class: 'award-certs', role: 'group', 'aria-label': `${a.certs.length} ${t('awards.certs')}` }, a.certs.map((c, i) => thumbBtn(c, certCaption(a), a.certs, i)))
        : h('p', { class: 'award-none', text: t('awards.noCert') })))));
};

const renderLangCreds = () => h('div', { class: 'creds' },
  h('h3', { class: 'sub', text: t('lang.title') }),
  h('ul', { class: 'lang-grid' },
    languages.map((l) => h('li', { class: 'lang-card' },
      h('span', { class: 'lang-score', text: l.score }),
      h('div', {}, h('h4', { text: l.name }), h('p', { text: L(l.detail) })),
      thumbBtn(l.img, l.name, [l.img], 0))),
    h('li', { class: 'lang-card lang-native' }, h('span', { class: 'lang-score', text: 'ID' }), h('div', {}, h('h4', { text: t('lang.native') })))),
  h('p', { class: 'note', text: t('lang.why') }),
  h('p', { class: 'note', text: t('lang.note') }),
  h('h3', { class: 'sub', text: t('cred.title') }),
  h('ul', { class: 'prog-list' }, programmes.map((p) => h('li', { class: 'prog' },
    h('div', { class: 'prog-main' }, h('p', { class: 'prog-date', text: L(p.date) }), h('h4', { text: L(p.name) }), h('p', { text: L(p.detail) })),
    h('div', { class: 'prog-th' }, p.imgs.map((n, i) => thumbBtn(n, L(p.name), p.imgs, i)))))),
  h('h3', { class: 'sub', text: t('cred.tech') }),
  h('ul', { class: 'toolkit toolkit--cred' }, techCredentials.map((x) => h('li', { class: 'tool', text: x }))),
  h('p', { class: 'note', text: t('cred.techNote') }));

export const renderArchive = () => {
  const box = $('#archive-panels');
  const tabs = $('#archive-tabs');
  if (!box || !tabs) return;
  const defs = [['a', renderHki], ['b', renderPubs], ['c', renderAwards], ['d', renderLangCreds]];
  tabs.replaceChildren(...defs.map(([k], i) => h('button', {
    class: `tab${ui.archiveTab === k ? ' is-on' : ''}`, role: 'tab', type: 'button', id: `tab-${k}`, 'aria-selected': ui.archiveTab === k ? 'true' : 'false', 'aria-controls': `panel-${k}`, tabindex: ui.archiveTab === k ? '0' : '-1',
    onclick: () => { ui.archiveTab = k; sfx.click(); renderArchive(); },
    onkeydown: (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (e.key === 'Home') { ui.archiveTab = defs[0][0]; } else if (e.key === 'End') { ui.archiveTab = defs[3][0]; } else if (d) { ui.archiveTab = defs[(i + d + 4) % 4][0]; } else return;
      e.preventDefault();
      renderArchive();
      $(`#tab-${ui.archiveTab}`).focus();
    }
  }, t(`archive.${k}`))));
  const active = defs.find(([k]) => k === ui.archiveTab);
  fill(box, h('div', { class: 'panel', role: 'tabpanel', id: `panel-${active[0]}`, 'aria-labelledby': `tab-${active[0]}`, tabindex: '0' }, active[1]()));
};

export const renderGallery = () => {
  const bar = $('#gfilters');
  const grid = $('#ggrid');
  if (!bar || !grid) return;
  const cats = ['all', 'class', 'campus', 'cube', 'global', 'me'];
  bar.replaceChildren(...cats.map((c) => h('button', { class: `chip${ui.galleryFilter === c ? ' is-on' : ''}`, type: 'button', 'aria-pressed': ui.galleryFilter === c ? 'true' : 'false', onclick: () => { ui.galleryFilter = c; sfx.click(); renderGallery(); } }, t(`gallery.${c}`))));
  const list = store.gallery.filter((x) => ui.galleryFilter === 'all' || x.g === ui.galleryFilter);
  const items = imgItems(list.map((x) => x.img), '').map((it, i) => ({ ...it, caption: list[i].cap }));
  grid.replaceChildren(...list.map((x, i) => {
    const info = imgInfo(x.img);
    const rot = ((i * 37) % 7 - 3) * 0.45;
    return h('li', { class: 'ph', style: { '--rot': `${rot}deg` } },
      h('button', { class: 'ph-btn', type: 'button', 'data-tilt': '', 'data-speed': '', 'aria-label': L(x.cap),
        onclick: (e) => { sfx.click(); viewer.open(items, i, e.currentTarget.querySelector('img')); } },
        h('img', { src: info.thumb, alt: '', width: info.w, height: info.h, loading: 'lazy', decoding: 'async' }),
        h('span', { class: 'tilt-glare', 'aria-hidden': 'true' }),
        h('span', { class: 'ph-cap', text: L(x.cap) })));
  }));
};

export const videoViewerItems = () => store.videos.map((v) => (v.film ? { type: 'film', caption: v.title } : { type: 'video', url: v.url, caption: v.title }));

const nodeForEmbed = (emb, title) => {
  const wrap = h('div', { class: 'vid-frame', style: { aspectRatio: emb.ratio } });
  if (emb.kind === 'iframe') wrap.append(h('iframe', { src: emb.src, title, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' }));
  else if (emb.kind === 'video') wrap.append(h('video', { src: emb.src, controls: true, playsinline: true }));
  else wrap.append(h('a', { class: 'btn btn-signal', href: emb.src, target: '_blank', rel: 'noopener', text: t('video.open') }));
  return wrap;
};

let filmInst = null;

export const renderVideos = () => {
  const box = $('#videos');
  if (!box) return;
  box.replaceChildren(...store.videos.map((v, i) => {
    const title = L(v.title);
    const card = h('article', { class: `vid${i === 0 ? ' vid--main' : ''}` });
    if (v.film) {
      const film = filmInst || (filmInst = createFilm());
      card.append(h('h3', { class: 'vid-title', text: title }), h('div', { class: 'vid-stage' }, film.el));
      return card;
    }
    const emb = embedFor(v.url);
    card.append(h('h3', { class: 'vid-title', text: title }), h('div', { class: 'vid-stage is-reel' }, nodeForEmbed(emb, title)),
      h('div', { class: 'vid-actions' }, h('a', { class: 'btn btn-ghost btn-sm', href: v.url, target: '_blank', rel: 'noopener' }, svgIcon('i-external'), t('video.open'))));
    return card;
  }));
};

const dossierNames = Array.from({ length: dossierPages }, (_, i) => `dos-${String(i + 1).padStart(2, '0')}`);

const flipTo = (n, dir) => {
  const book = $('#book-page');
  if (!book) return;
  const next = Math.min(dossierPages, Math.max(1, n));
  if (next === ui.dossier) return;
  const info = imgInfo(dossierNames[next - 1]);
  const old = book.querySelector('img');
  const fresh = h('img', { src: info.src, alt: `${t('dossier.page')} ${next}`, width: info.w, height: info.h, draggable: 'false' });
  ui.dossier = next;
  sfx.page();
  if (reducedMotion() || !old) { fill(book, fresh); } else {
    book.prepend(fresh);
    old.classList.add('book-over');
    old.animate([{ transform: 'rotateY(0)', opacity: 1 }, { transform: `rotateY(${dir > 0 ? -95 : 95}deg)`, opacity: 0.2 }], { duration: 520, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }).onfinish = () => old.remove();
    fresh.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 520 });
  }
  $('#book-count').textContent = `${t('dossier.page')} ${next} ${t('dossier.of')} ${dossierPages}`;
  $$('#book-thumbs button').forEach((b, i) => { const on = i === next - 1; b.classList.toggle('is-on', on); b.setAttribute('aria-current', on ? 'true' : 'false'); if (on) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' }); });
  $('#book-prev').disabled = next === 1;
  $('#book-next').disabled = next === dossierPages;
};

export const renderDossier = () => {
  const box = $('#book');
  if (!box) return;
  const info = imgInfo(dossierNames[ui.dossier - 1]);
  const page = h('div', { class: 'book-page', id: 'book-page' }, h('img', { src: info.src, alt: `${t('dossier.page')} ${ui.dossier}`, width: info.w, height: info.h, draggable: 'false' }));
  const thumbs = h('div', { class: 'book-thumbs', id: 'book-thumbs', role: 'group', 'aria-label': t('dossier.title') }, dossierNames.map((n, i) => {
    const ti = imgInfo(n);
    return h('button', { class: `bt${i + 1 === ui.dossier ? ' is-on' : ''}`, type: 'button', 'aria-label': `${t('dossier.page')} ${i + 1}`, onclick: () => flipTo(i + 1, i + 1 > ui.dossier ? 1 : -1) }, h('img', { src: ti.thumb, alt: '', loading: 'lazy', width: ti.w, height: ti.h }));
  }));
  let sx = null;
  page.addEventListener('pointerdown', (e) => { sx = e.clientX; });
  page.addEventListener('pointerup', (e) => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) flipTo(ui.dossier + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); });
  fill(box, 
    h('div', { class: 'book-stage' }, page),
    h('div', { class: 'book-ctl' },
      h('button', { class: 'btn btn-ghost', type: 'button', id: 'book-prev', disabled: ui.dossier === 1, onclick: () => flipTo(ui.dossier - 1, -1) }, svgIcon('i-chev-left'), t('dossier.prev')),
      h('p', { class: 'book-count', id: 'book-count', 'aria-live': 'polite', text: `${t('dossier.page')} ${ui.dossier} ${t('dossier.of')} ${dossierPages}` }),
      h('button', { class: 'btn btn-ghost', type: 'button', id: 'book-next', disabled: ui.dossier === dossierPages, onclick: () => flipTo(ui.dossier + 1, 1) }, t('dossier.next'), svgIcon('i-chev-right'))),
    thumbs,
    h('div', { class: 'book-acts' },
      h('button', { class: 'btn btn-signal', type: 'button', onclick: (e) => { sfx.click(); viewer.open(dossierNames.map((n, i) => ({ type: 'image', src: imgInfo(n).src, thumb: imgInfo(n).thumb, w: imgInfo(n).w, h: imgInfo(n).h, caption: `${t('dossier.page')} ${i + 1}` })), ui.dossier - 1, e.currentTarget); } }, svgIcon('i-expand'), t('dossier.full')),
      h('a', { class: 'btn btn-ghost', href: 'assets/files/Career_Portfolio_Misel_Rajasyah.pdf', download: '' }, svgIcon('i-download'), t('dossier.dl'))));
};

export const renderCv = () => {
  const box = $('#cvs');
  if (!box) return;
  const card = (key, set) => {
    const first = imgInfo(set.pages[0]);
    return h('article', { class: `cv cv-${key}` },
      thumbBtn(set.pages[0], t(`cv.${key}`), [set.pages[0]], 0, 'cert-th cv-th'),
      h('div', { class: 'cv-body' },
        h('h4', { text: t(`cv.${key}`) }),
        h('p', { text: t(`cv.${key}d`) }),
        h('div', { class: 'cv-acts' },
          h('button', { class: 'btn btn-signal btn-sm', type: 'button', onclick: (e) => openImages(set.pages, 0, e.currentTarget, t(`cv.${key}`)) }, svgIcon('i-eye'), t('cv.preview')),
          h('a', { class: 'btn btn-ghost btn-sm', href: set.file, download: '' }, svgIcon('i-download'), t('cv.download')))));
  };
  const a = card('ats', cvSets.ats);
  const d = card('design', cvSets.design);
  [a, d].forEach((c, i) => { const th = $('.cv-th', c); if (th) th.onclick = (e) => openImages((i ? cvSets.design : cvSets.ats).pages, 0, e.currentTarget.querySelector('img'), t(i ? 'cv.design' : 'cv.ats')); });
  fill(box, a, d);
};

export const renderContact = () => {
  const box = $('#contact-links');
  if (!box) return;
  const copy = (value, btn) => {
    const done = () => {
      sfx.click();
      const old = btn.textContent;
      btn.textContent = t('contact.copied');
      btn.classList.add('is-done');
      setTimeout(() => { btn.textContent = t('contact.copy'); btn.classList.remove('is-done'); }, 1600);
      void old;
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(value).then(done, done);
    else {
      const ta = h('textarea', { value, readonly: true, style: { position: 'fixed', opacity: 0 } });
      document.body.append(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { void 0; }
      ta.remove();
      done();
    }
  };
  const row = (label, text, href, copyVal, icon) => h('li', { class: 'crow' },
    h('span', { class: 'crow-ico' }, svgIcon(icon)),
    h('div', { class: 'crow-main' }, h('span', { class: 'crow-l', text: label }), h('a', { href, target: href.startsWith('http') ? '_blank' : null, rel: href.startsWith('http') ? 'noopener' : null, text })),
    copyVal ? h('button', { class: 'btn btn-ghost btn-sm', type: 'button', onclick: (e) => copy(copyVal, e.currentTarget), text: t('contact.copy') }) : null);
  fill(box, 
    row(t('contact.email'), site.email, `mailto:${site.email}`, site.email, 'i-mail'),
    row(t('contact.wa'), site.phone, `https://wa.me/${site.phoneWa}`, site.phone, 'i-phone'),
    row(t('contact.li'), 'linkedin.com/in/misel-rajasyah-hadi-putra', site.linkedin, site.linkedin, 'i-link'),
    row('s.id', 's.id/misel_portfolio', site.portfolio, site.portfolio, 'i-qr'),
    row(t('contact.ig'), '@rubik.cheng', site.instagram, null, 'i-cube'));
};

export const renderAll = () => {
  renderStats();
  renderStory();
  renderTargets();
  renderReadiness();
  renderPlan();
  renderSkills();
  renderMissionFilters();
  renderMissionGrid();
  renderArchive();
  renderGallery();
  renderVideos();
  renderDossier();
  renderCv();
  renderContact();
  if (mdos && !mdos.hidden) fillMission();
  document.dispatchEvent(new CustomEvent('rendered'));
};

export const uiState = ui;
export { getLang };
