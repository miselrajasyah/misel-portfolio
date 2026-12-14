import { $, $$, reducedMotion } from './util.js';

/*
  Scroll-driven graphic-novel engine.
  One rAF-throttled loop drives: hand-inked panel borders (stroke draw), staggered panel reveals,
  Gotham fog parallax, interceptor road dividers, the roadmap cycle, the altimeter and the section spy.
*/
const INK_SEL = '.story-panel,.plan-step,.target,.pillar,.philo,.ready-detail,.tile,.kp,.hki-card,.pub,.award,.lang-card,.prog,.cv,.crow,.cform,.stat,.panel-shot,.book-stage,.vid-stage,.cls,.knum,.assess-item';
const RV_SEL = `${INK_SEL},.sec-head,.sub,.ph,.chips,.lead,.toolkit,.bubble,.hero-role,.profile-copy>*,.tabs`;
const ALT_MAX = 2026;

const ink = new Map(); // el -> {svg,p1,p2,len1,len2,w,h,p}
const rv = new Map(); // el -> {d,p}
let roads = [];
let track = null;
let sections = [];
let raf = 0;
let listeners = new Set();
let lastSec = '';
let lastIntensity = -1;
let onIntensity = null;

const mulberry = (a) => () => {
  a |= 0; a = (a + 0x6D2B79F5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const NS = 'http://www.w3.org/2000/svg';

const roughRect = (w, h, rnd, inset, j) => {
  const pts = [];
  const edge = (x0, y0, x1, y1) => {
    const len = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(2, Math.round(len / 70));
    for (let i = 1; i <= n; i++) {
      const k = i / n;
      pts.push([x0 + (x1 - x0) * k + (rnd() - .5) * j, y0 + (y1 - y0) * k + (rnd() - .5) * j]);
    }
  };
  const a = inset, b = w - inset, c = inset, d = h - inset;
  pts.push([a + 9, c + (rnd() - .5) * j]);
  edge(a + 9, c, b + 2, c);
  edge(b, c, b + (rnd() - .5) * 2, d + 2);
  edge(b, d, a - 2, d);
  edge(a, d, a + (rnd() - .5) * 2, c + 12);
  return 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
};

const buildInk = (el, rec) => {
  const w = el.offsetWidth, h = el.offsetHeight;
  if (w < 20 || h < 20) return false;
  const seed = Math.round(w * 7 + h * 13 + rec.seed * 101);
  const rnd = mulberry(seed);
  rec.svg.setAttribute('width', w);
  rec.svg.setAttribute('height', h);
  rec.svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  rec.p1.setAttribute('d', roughRect(w, h, rnd, 2, 2.6));
  rec.p2.setAttribute('d', roughRect(w, h, rnd, 5, 3.4));
  rec.len1 = rec.p1.getTotalLength();
  rec.len2 = rec.p2.getTotalLength();
  rec.p1.style.strokeDasharray = rec.len1;
  rec.p2.style.strokeDasharray = rec.len2;
  rec.w = w; rec.h = h;
  rec.p = -1;
  return true;
};

const applyInk = (rec, p) => {
  if (Math.abs(p - rec.p) < 0.004) return;
  rec.p = p;
  rec.p1.style.strokeDashoffset = (rec.len1 * (1 - p)).toFixed(1);
  rec.p2.style.strokeDashoffset = (rec.len2 * (1 - clamp(p * 1.15 - .1))).toFixed(1);
};

export const refresh = () => {
  const stat = reducedMotion();
  // prune detached
  [ink, rv].forEach((m) => m.forEach((_, el) => { if (!el.isConnected) m.delete(el); }));
  let seed = 0;
  $$(INK_SEL).forEach((el) => {
    seed += 1;
    if (ink.has(el)) return;
    if (el.closest('[hidden]')) return;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'ink');
    svg.setAttribute('aria-hidden', 'true');
    const p1 = document.createElementNS(NS, 'path');
    p1.setAttribute('class', 'i1');
    const p2 = document.createElementNS(NS, 'path');
    p2.setAttribute('class', 'i2');
    svg.append(p2, p1);
    el.append(svg);
    el.classList.add('ink-panel');
    ink.set(el, { svg, p1, p2, len1: 0, len2: 0, w: 0, h: 0, p: -1, seed, ready: false });
  });
  $$(RV_SEL).forEach((el) => {
    if (rv.has(el)) return;
    const sibs = el.parentElement ? Array.from(el.parentElement.children) : [el];
    const d = sibs.indexOf(el) % 6;
    el.setAttribute('data-rv', '');
    rv.set(el, { d, p: -1 });
    if (stat) el.style.setProperty('--rv', '1');
  });
  roads = $$('[data-road]');
  track = $('#plan-track');
  sections = $$('main > section[id]');
  buildAltTicks();
  schedule();
};

const buildAltTicks = () => {
  const box = $('#alt-ticks');
  if (!box) return;
  if (box.childElementCount !== sections.length) {
    box.replaceChildren(...sections.map((s) => {
      const i = document.createElement('span');
      i.className = 'alt-tick';
      i.dataset.sec = s.id;
      return i;
    }));
  }
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  Array.from(box.children).forEach((n) => {
    const s = document.getElementById(n.dataset.sec);
    if (!s) return;
    n.style.top = `${clamp(s.offsetTop / max) * 100}%`;
  });
};

export const setAltLabels = (map) => {
  $$('#alt-ticks .alt-tick').forEach((n) => { n.textContent = map[n.dataset.sec] || n.dataset.sec; });
};

const tick = () => {
  raf = 0;
  const vh = innerHeight;
  const y = scrollY;
  const root = document.documentElement;
  const max = Math.max(1, root.scrollHeight - vh);
  const sp = clamp(y / max);
  const still = reducedMotion();
  root.style.setProperty('--sy', String(Math.round(y)));

  // altimeter
  const alt = $('#alt');
  if (alt) {
    alt.style.setProperty('--sp', sp.toFixed(4));
    alt.setAttribute('aria-valuenow', String(Math.round(sp * 100)));
    const v = $('#alt-val');
    if (v) v.textContent = String(Math.round(sp * ALT_MAX)).padStart(4, '0');
  }

  // ink + reveal
  if (!still) {
    ink.forEach((rec, el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -vh * 0.3 || r.top > vh * 1.2) return;
      if (!rec.ready || Math.abs(r.width - rec.w) > 2 || Math.abs(r.height - rec.h) > 2) rec.ready = buildInk(el, rec);
      if (!rec.ready) return;
      const dist = clamp(r.height * 0.6, 160, vh * 0.5);
      applyInk(rec, clamp((vh * 0.94 - r.top) / dist));
    });
    rv.forEach((rec, el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -vh * 0.3 || r.top > vh * 1.2) return;
      const x = clamp((vh * 0.99 - (r.top + rec.d * 26)) / (vh * 0.3));
      const e = 1 - (1 - x) * (1 - x);
      if (Math.abs(e - rec.p) < 0.004) return;
      rec.p = e;
      el.style.setProperty('--rv', e.toFixed(3));
    });
  } else {
    ink.forEach((rec, el) => {
      if (!rec.ready) rec.ready = buildInk(el, rec);
      if (rec.ready) applyInk(rec, 1);
    });
  }

  // roads
  roads.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < -50 || r.top > vh + 50) return;
    el.style.setProperty('--rp', still ? '.5' : clamp((vh - r.top) / (vh + r.height)).toFixed(4));
  });

  // roadmap cycle
  if (track) {
    const r = track.getBoundingClientRect();
    if (r.bottom > -50 && r.top < vh + 50) {
      const p = still ? 1 : clamp((vh * 0.92 - r.top) / (vh * 0.52));
      track.style.setProperty('--pp', p.toFixed(4));
      const pos = 8 + 84 * p;
      $$('.pt-node', track).forEach((n) => n.classList.toggle('is-on', pos >= Number(n.dataset.pos) - 1));
    }
  }

  // section spy
  let cur = sections[0];
  sections.forEach((s) => { if (s.getBoundingClientRect().top <= vh * 0.42) cur = s; });
  if (cur && cur.id !== lastSec) {
    lastSec = cur.id;
    const idx = sections.indexOf(cur);
    $$('#alt-ticks .alt-tick').forEach((n) => n.classList.toggle('is-on', n.dataset.sec === cur.id));
    listeners.forEach((fn) => fn(cur.id, idx));
  }

  // music tension follows depth
  const inten = Math.round((0.15 + sp * 0.8) * 20) / 20;
  if (onIntensity && inten !== lastIntensity) { lastIntensity = inten; onIntensity(inten); }
};

const schedule = () => { if (!raf) raf = requestAnimationFrame(tick); };

export const onSection = (fn) => { listeners.add(fn); if (lastSec) fn(lastSec, sections.findIndex((s) => s.id === lastSec)); };
export const onDepth = (fn) => { onIntensity = fn; };
export const currentSection = () => lastSec;

export const initScrolly = () => {
  refresh();
  addEventListener('scroll', schedule, { passive: true });
  let rt = 0;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { ink.forEach((r) => { r.ready = false; }); buildAltTicks(); schedule(); }, 120);
  });
  let mt = 0;
  new MutationObserver((list) => {
    // ignore our own svg injections
    if (list.every((m) => Array.from(m.addedNodes).every((n) => n.nodeType === 1 && (n.classList.contains('ink'))))) return;
    clearTimeout(mt);
    mt = setTimeout(refresh, 60);
  }).observe($('main') || document.body, { childList: true, subtree: true });
  window.addEventListener('load', () => { buildAltTicks(); schedule(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { ink.forEach((r) => { r.ready = false; }); buildAltTicks(); schedule(); });
  schedule();
};
