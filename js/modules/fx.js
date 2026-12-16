import { $, $$, finePointer, reducedMotion, safeStore } from './util.js';
import { sfx } from './sound.js';
import { t } from '../i18n/i18n.js';

const NS = 'http://www.w3.org/2000/svg';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const initTilt = () => {
  if (!finePointer() || reducedMotion()) return;
  let cur = null;
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest && e.target.closest('[data-tilt]');
    if (cur && cur !== el) { cur.style.removeProperty('--rx'); cur.style.removeProperty('--ry'); cur.classList.remove('is-tilting'); }
    cur = el;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', `${((px - 0.5) * 10).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${((0.5 - py) * 8).toFixed(2)}deg`);
    el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    el.classList.add('is-tilting');
  }, { passive: true });
  document.addEventListener('pointerleave', () => { if (cur) { cur.classList.remove('is-tilting'); cur.style.removeProperty('--rx'); cur.style.removeProperty('--ry'); cur = null; } }, true);
};

const countUp = (el) => {
  const target = Number(el.dataset.count);
  const dec = Number(el.dataset.decimals || 0);
  const suf = el.dataset.suffix || '';
  if (reducedMotion()) { el.textContent = target.toFixed(dec) + suf; return; }
  const t0 = performance.now();
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / 1300);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = (target * e).toFixed(dec) + (p === 1 ? suf : '');
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

export const recount = () => {
  const stats = $('#stats');
  if (stats) $$('[data-count]', stats).forEach((n) => { n.textContent = Number(n.dataset.count).toFixed(Number(n.dataset.decimals || 0)) + (n.dataset.suffix || ''); });
};

export const initObservers = () => {
  const heads = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-seen'); heads.unobserve(en.target); } }), { threshold: 0.35 });
  $$('.sec-head').forEach((n) => heads.observe(n));
  const stats = $('#stats');
  if (stats) {
    const once = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) { $$('[data-count]', stats).forEach(countUp); once.disconnect(); }
    }), { threshold: 0.4 });
    once.observe(stats);
  }
};

const BAT_PATH = 'M100 12l6 10 6-4 1 13c8 3 12 10 12 19 15-9 37-14 75-10-12 8-18 18-22 32-6-7-14-9-22-6-5-6-13-7-19-2-6-5-12-3-15 6l-8 30-7-18-6-8-6 8-7 18-8-30c-3-9-9-11-15-6-6-5-14-4-19 2-8-3-16-1-22 6-4-14-10-24-22-32 38-4 60 1 75 10 0-9 4-16 12-19l1-13 6 4z';

let gliding = false;
export const glide = (mid) => {
  const cv = $('#glide');
  if (!cv || reducedMotion() || gliding) { mid(); return Promise.resolve(); }
  gliding = true;
  sfx.glide();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = window.innerWidth;
  const H = window.innerHeight;
  cv.width = Math.floor(W * dpr);
  cv.height = Math.floor(H * dpr);
  const ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  cv.classList.add('on');
  const bat = new Path2D(BAT_PATH);
  const drops = Array.from({ length: 150 }, () => ({ x: Math.random() * (W + 200) - 100, y: Math.random() * H, l: 14 + Math.random() * 26, v: 1.4 + Math.random() * 1.6 }));
  const parts = [];
  const D = 1050;
  const t0 = performance.now();
  let fired = false;
  return new Promise((resolve) => {
    const frame = (now) => {
      const t = clamp((now - t0) / D);
      const a = (t < 0.3 ? t / 0.3 : t < 0.66 ? 1 : 1 - (t - 0.66) / 0.34) * 0.97;
      ctx.clearRect(0, 0, W, H);
      const g = ctx.createRadialGradient(W * 0.5, H * 0.42, 10, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
      g.addColorStop(0, `rgba(142,202,230,${0.42 * a})`);
      g.addColorStop(0.45, `rgba(26,36,51,${0.97 * a})`);
      g.addColorStop(1, `rgba(5,7,10,${a})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 0.5 * a;
      for (let i = 0; i < 3; i++) {
        const fx = ((t * 0.6 + i * 0.33) % 1) * (W + 600) - 300;
        const fg = ctx.createRadialGradient(fx, H * (0.3 + i * 0.22), 10, fx, H * (0.3 + i * 0.22), 340);
        fg.addColorStop(0, 'rgba(220,231,242,.25)');
        fg.addColorStop(1, 'rgba(220,231,242,0)');
        ctx.fillStyle = fg;
        ctx.fillRect(0, 0, W, H);
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = `rgba(180,210,232,${0.35 * a})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      drops.forEach((d) => {
        d.y += d.v * 14;
        d.x -= d.v * 3;
        if (d.y > H + 40) { d.y = -40; d.x = Math.random() * (W + 200); }
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + 3, d.y + d.l);
      });
      ctx.stroke();
      const e = t * t * (3 - 2 * t);
      const bx = -0.25 * W + e * 1.5 * W;
      const by = H * (0.78 - 0.5 * e) + Math.sin(t * Math.PI * 2) * 18;
      const sc = (0.25 + 1.9 * Math.sin(Math.min(1, t * 1.05) * Math.PI * 0.62)) * (W / 1100);
      const bank = (e - 0.5) * -0.5;
      for (let i = 0; i < 5; i++) {
        const side = Math.random() < 0.5 ? -1 : 1;
        parts.push({ x: bx + side * 90 * sc * (0.5 + Math.random()), y: by + 5 * sc * Math.random(), vx: -3 - Math.random() * 3, vy: (Math.random() - 0.3) * 2, life: 1, r: 1 + Math.random() * 2.6, ice: Math.random() < 0.45 });
      }
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.x += p.vx; p.y += p.vy; p.life -= 0.022;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        ctx.fillStyle = p.ice ? `rgba(142,202,230,${p.life * 0.8})` : `rgba(0,0,0,${p.life * 0.9})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life + 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(bank);
      ctx.scale(sc * 1.6, sc * 1.6);
      ctx.translate(-100, -50);
      ctx.shadowColor = 'rgba(142,202,230,.7)';
      ctx.shadowBlur = 26;
      ctx.fillStyle = '#000';
      ctx.fill(bat);
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(142,202,230,.9)';
      ctx.fillRect(94, 30, 4, 1.6);
      ctx.fillRect(102, 30, 4, 1.6);
      ctx.restore();
      if (!fired && t >= 0.5) { fired = true; mid(); }
      if (t < 1) requestAnimationFrame(frame);
      else {
        ctx.clearRect(0, 0, W, H);
        cv.classList.remove('on');
        gliding = false;
        resolve();
      }
    };
    requestAnimationFrame(frame);
  });
};

export const jump = (hash) => {
  const target = $(hash);
  if (!target) return;
  const go = () => {
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
    history.replaceState(null, '', hash);
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    updateScrollUi();
  };
  glide(go);
};

export const initNav = () => {
  const links = $$('#nav a[href^="#"]');
  const belt = $('#belt');
  const toggle = $('#belt-toggle');
  const setOpen = (open, silent) => {
    belt.classList.toggle('is-compact', !open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!silent) sfx.bloom();
  };
  setOpen(!window.matchMedia('(max-width: 1199px)').matches, true);
  toggle.addEventListener('click', () => setOpen(belt.classList.contains('is-compact')));

  const reveal = $('#belt-reveal');
  const hideBtn = $('#belt-hide');
  const MENU_KEY = 'mr-menu';
  const setShown = (show, silent) => {
    belt.classList.toggle('is-hidden', !show);
    belt.inert = !show;
    reveal.classList.toggle('is-gone', show);
    reveal.setAttribute('aria-expanded', show ? 'true' : 'false');
    safeStore.set(MENU_KEY, show ? '1' : '0');
    if (!silent) sfx.bloom();
  };
  setShown(safeStore.get(MENU_KEY) === '1', true);
  reveal.addEventListener('click', () => { setShown(true); const first = $('#nav a'); if (first) first.focus({ preventScroll: true }); });
  hideBtn.addEventListener('click', () => { setShown(false); reveal.focus({ preventScroll: true }); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !belt.classList.contains('is-hidden') && belt.contains(document.activeElement)) { setShown(false); reveal.focus({ preventScroll: true }); }
  });
  document.addEventListener('pointerdown', (e) => {
    if (belt.classList.contains('is-hidden')) return;
    if (e.target.closest('#belt, #belt-reveal')) return;
    setShown(false, true);
  });
  $('#nav').addEventListener('click', (e) => { if (e.target.closest('a[href^="#"]')) setShown(false, true); });

  const secs = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver((es) => {
    es.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => {
        const on = a.getAttribute('href') === `#${en.target.id}`;
        if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
      const cur = links.find((a) => a.getAttribute('href') === `#${en.target.id}`);
      const lab = $('.alt-sec');
      if (lab && cur) lab.textContent = cur.textContent.trim();
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => spy.observe(s));

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    if (hash === '#' || hash === '#vault' || !$(hash)) return;
    e.preventDefault();
    jump(hash);
  });
  $('#logo').addEventListener('click', () => { if (window.scrollY > 200) jump('#cover'); });
  document.addEventListener('langchange', () => { const cur = links.find((a) => a.hasAttribute('aria-current')); const lab = $('.alt-sec'); if (lab && cur) lab.textContent = cur.textContent.trim(); });
};

const cutPx = () => (window.innerWidth <= 600 ? 22 : clamp(window.innerWidth * 0.044, 28, 64));

let lastY = 0;
let dir = 1;
let moveTimer = null;
const fleet = { roads: [], track: null };

function updateScrollUi() {
  const y = window.scrollY;
  const vh = window.innerHeight;
  const max = Math.max(1, document.documentElement.scrollHeight - vh);
  const p = clamp(y / max);
  const root = document.documentElement;
  root.style.setProperty('--sy', String(Math.round(y)));
  const alt = $('#altimeter');
  if (alt) {
    alt.style.setProperty('--p', p.toFixed(4));
    $('.alt-val', alt).textContent = String(Math.round(p * 3000)).padStart(4, '0');
  }
  if (Math.abs(y - lastY) > 1) dir = y > lastY ? 1 : -1;
  lastY = y;
  fleet.roads.forEach((r) => {
    const rect = r.el.getBoundingClientRect();
    const pr = clamp((vh * 0.95 - rect.top) / (vh * 0.8));
    r.car.style.left = `calc(${(pr * 100).toFixed(2)}% - ${(pr * 130).toFixed(1)}px)`;
    r.car.classList.toggle('rev', dir < 0);
    r.car.classList.add('moving');
  });
  if (fleet.track) {
    const rect = fleet.track.el.getBoundingClientRect();
    const pr = clamp((vh * 0.88 - rect.top) / (vh * 0.5));
    fleet.track.pod.style.left = `calc(${(pr * 100).toFixed(2)}% - ${(pr * 92).toFixed(1)}px)`;
    fleet.track.fill.style.width = `${(pr * 100).toFixed(1)}%`;
    fleet.track.pod.classList.add('moving');
    fleet.track.nodes.forEach((n, i) => n.classList.toggle('is-on', pr >= i / 3 - 0.02));
  }
  clearTimeout(moveTimer);
  moveTimer = setTimeout(() => {
    fleet.roads.forEach((r) => r.car.classList.remove('moving'));
    if (fleet.track) fleet.track.pod.classList.remove('moving');
  }, 160);
}

const setSlope = () => {
  const deg = (-Math.atan(cutPx() / window.innerWidth) * 180) / Math.PI;
  document.documentElement.style.setProperty('--slope', `${deg.toFixed(3)}deg`);
};

export const initFleet = () => {
  $$('.sec').forEach((sec) => {
    if (sec.querySelector(':scope > .road')) return;
    const road = document.createElement('div');
    road.className = 'road';
    road.setAttribute('aria-hidden', 'true');
    road.innerHTML = '<span class="road-line"></span><span class="tumbler"><i class="beam"></i><svg viewBox="0 0 130 46"><use href="#i-tumbler"/></svg></span>';
    sec.prepend(road);
    fleet.roads.push({ el: road, car: $('.tumbler', road) });
  });
  setSlope();
  window.addEventListener('resize', () => { setSlope(); updateScrollUi(); });
  let raf = 0;
  window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; updateScrollUi(); }); }, { passive: true });
  updateScrollUi();
};

export const bindPlanTrack = () => {
  const el = $('.plan-track');
  if (!el) { fleet.track = null; return; }
  fleet.track = { el, pod: $('.batpod', el), fill: $('.pt-fill', el), nodes: $$('.pt-node', el) };
  updateScrollUi();
};

const FX_SEL = '.pillar,.target,.story-panel,.plan-step,.hki-card,.pub,.award,.lang-card,.prog,.cv,.crow,.assess-item,.stat,.philo,.ready-detail,.kp,.knum,.cform';
const NOTILT = '.stat,.knum,.story-panel,.plan-step,.cform';
const INK_SEL = '.pillar,.target,.ready-detail,.cform,.philo,.hki-card,.kp,.crow,.lang-card,.cv,.pub,.award,.prog';
const RV_SEL = '.story-panel,.target,.pillar,.assess-item,.plan-step,.hki-card,.pub,.award,.lang-card,.prog,.cv,.crow,.ready-detail,.cform,.philo,.kp,.knum,.bubble,.book-stage,.vid,.qr,.plan-track';
const FADE_SEL = '.tile,.ph';

let rvObs = null;
const inkObs = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver((es) => es.forEach((en) => sizeInk(en.target)));

function sizeInk(el) {
  const svg = el.querySelector(':scope > .ink');
  if (!svg) return;
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  const rect = svg.firstChild;
  rect.setAttribute('x', '1.5');
  rect.setAttribute('y', '1.5');
  rect.setAttribute('width', String(Math.max(0, w - 3)));
  rect.setAttribute('height', String(Math.max(0, h - 3)));
  svg.style.setProperty('--p', String(Math.round(2 * (w + h) - 12)));
}

const attachInk = (el) => {
  if (el.querySelector(':scope > .ink')) return;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'ink');
  svg.setAttribute('aria-hidden', 'true');
  svg.append(document.createElementNS(NS, 'rect'));
  el.append(svg);
  sizeInk(el);
  if (inkObs) inkObs.observe(el);
};

const attachFx = (el) => {
  if (el.querySelector(':scope > .fxw')) return;
  el.classList.add('fx-card');
  if (!el.matches(NOTILT)) el.setAttribute('data-tilt', '');
  const w = document.createElement('div');
  w.className = 'fxw';
  w.setAttribute('aria-hidden', 'true');
  w.innerHTML = '<i class="shine"></i>';
  el.append(w);
};

export const scan = (root = document) => {
  if (!rvObs) {
    rvObs = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting || en.boundingClientRect.top < 0) { en.target.classList.add('is-in'); rvObs.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  }
  const quick = reducedMotion();
  $$(INK_SEL, root).forEach(attachInk);
  $$(FX_SEL, root).forEach(attachFx);
  [[RV_SEL, 'rv'], [FADE_SEL, 'rv-fade']].forEach(([sel, cls]) => {
    $$(sel, root).forEach((el) => {
      if (el.dataset.rv) return;
      el.dataset.rv = '1';
      const idx = Array.prototype.indexOf.call(el.parentElement ? el.parentElement.children : [], el);
      el.style.setProperty('--d', String(Math.max(0, idx) % 8));
      el.classList.add(cls);
      if (quick) el.classList.add('is-in'); else rvObs.observe(el);
    });
  });
};

export const labelPages = () => {
  const heads = $$('.sec-head');
  heads.forEach((hd, i) => {
    let pg = hd.querySelector('.pg');
    if (!pg) { pg = document.createElement('span'); pg.className = 'pg'; pg.setAttribute('aria-hidden', 'true'); hd.prepend(pg); }
    pg.textContent = `${t('novel.page')} ${String(i + 2).padStart(2, '0')} / ${String(heads.length + 1).padStart(2, '0')}`;
  });
};

export const initFx = () => {
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest && e.target.closest('.fx-card');
    if (!el || reducedMotion()) return;
    const w = el.querySelector(':scope > .fxw');
    if (!w) return;
    const r = el.getBoundingClientRect();
    const d = document.createElement('span');
    d.className = 'rip';
    d.style.left = `${e.clientX - r.left}px`;
    d.style.top = `${e.clientY - r.top}px`;
    w.append(d);
    setTimeout(() => d.remove(), 720);
  }, { passive: true });
  initFleet();
  scan();
  labelPages();
  document.addEventListener('rendered', () => { scan(); bindPlanTrack(); });
  document.addEventListener('langchange', labelPages);
  bindPlanTrack();
};
