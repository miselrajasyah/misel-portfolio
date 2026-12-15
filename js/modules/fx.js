import { $, $$, finePointer, reducedMotion } from './util.js';
import { sfx, isMusicOn, isUnlocked, onAudioChange, setMusic, isMuted, setMuted, isPlaying } from './sound.js';
import { onSection } from './scrolly.js';
import { t } from '../i18n/i18n.js';

/* ---------- 3D tilt ---------- */
const CARD = '[data-tilt],.story-panel,.plan-step,.target,.pillar,.philo,.tile,.kp,.hki-card,.pub,.award,.lang-card,.prog,.crow,.stat,.panel-shot,.assess-item,.knum,.tool,.ph-btn,.vid,.cv-card,.skill,.chip-card';

/* Interactive cards: 3D tilt toward the pointer, moving spotlight, lift, press and ripple. */
export const initTilt = () => {
  const fine = finePointer() && !reducedMotion();
  let cur = null;
  const glowOf = (el) => {
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    let g = el.querySelector(':scope > .fx-glow');
    if (!g) { g = document.createElement('span'); g.className = 'fx-glow'; g.setAttribute('aria-hidden', 'true'); el.append(g); }
    return g;
  };
  const leave = () => {
    if (!cur) return;
    cur.classList.remove('is-tilting', 'is-pressed');
    ['--rx', '--ry', '--gx', '--gy'].forEach((k) => cur.style.removeProperty(k));
    cur = null;
  };
  if (fine) {
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest && e.target.closest(CARD);
      if (cur && cur !== el) leave();
      if (!el) return;
      if (cur !== el) { cur = el; el.classList.add('fx-card'); glowOf(el); }
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const k = Math.min(1, 520 / Math.max(r.width, r.height));
      el.style.setProperty('--ry', `${((px - 0.5) * 12 * k).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${((0.5 - py) * 10 * k).toFixed(2)}deg`);
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      el.classList.add('is-tilting');
    }, { passive: true });
    document.addEventListener('pointerleave', leave, true);
    document.addEventListener('scroll', () => { if (cur) leave(); }, { passive: true });
  }
  // press + ripple (also on touch)
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest && e.target.closest(CARD);
    if (!el) return;
    el.classList.add('fx-card', 'is-pressed');
    if (reducedMotion()) return;
    const r = el.getBoundingClientRect();
    const rip = document.createElement('span');
    rip.className = 'fx-ripple';
    rip.style.left = `${e.clientX - r.left}px`;
    rip.style.top = `${e.clientY - r.top}px`;
    el.append(rip);
    setTimeout(() => rip.remove(), 700);
  }, { passive: true });
  const up = (e) => { const el = e.target.closest && e.target.closest('.is-pressed'); if (el) el.classList.remove('is-pressed'); document.querySelectorAll('.is-pressed').forEach((n) => n.classList.remove('is-pressed')); };
  document.addEventListener('pointerup', up, true);
  document.addEventListener('pointercancel', up, true);
};

/* ---------- count-up stats ---------- */
const countUp = (el) => {
  const target = Number(el.dataset.count);
  const dec = Number(el.dataset.decimals || 0);
  const suf = el.dataset.suffix || '';
  if (reducedMotion()) { el.textContent = target.toFixed(dec) + suf; return; }
  const t0 = performance.now();
  const dur = 1300;
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = (target * e).toFixed(dec) + (p === 1 ? suf : '');
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

export const initObservers = () => {
  const stats = $('#stats');
  if (!stats) return;
  const once = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { $$('[data-count]', stats).forEach(countUp); once.disconnect(); }
  }), { threshold: 0.4 });
  once.observe(stats);
};

export const recount = () => {
  const stats = $('#stats');
  if (stats) $$('[data-count]', stats).forEach((n) => { n.textContent = Number(n.dataset.count).toFixed(Number(n.dataset.decimals || 0)) + (n.dataset.suffix || ''); });
};

/* ---------- Gotham rain (fixed background) ---------- */
export const initRain = () => {
  const cv = $('#rain');
  if (!cv || reducedMotion()) return;
  const c = cv.getContext('2d');
  let W = 0, H = 0;
  const drops = [];
  const size = () => {
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;
    drops.length = 0;
    const n = Math.min(170, Math.round(W / 9));
    for (let i = 0; i < n; i++) drops.push({ x: Math.random() * W, y: Math.random() * H, l: 10 + Math.random() * 18, v: 700 + Math.random() * 700, a: .05 + Math.random() * .14 });
  };
  size();
  addEventListener('resize', size);
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    c.clearRect(0, 0, W, H);
    c.lineWidth = 1;
    for (const d of drops) {
      d.y += d.v * dt;
      d.x -= d.v * dt * 0.18;
      if (d.y > H) { d.y = -d.l; d.x = Math.random() * (W + 120); }
      c.strokeStyle = `rgba(220,231,242,${d.a})`;
      c.beginPath();
      c.moveTo(d.x, d.y);
      c.lineTo(d.x + d.l * 0.18, d.y - d.l);
      c.stroke();
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
};

/* ---------- Flight transition: a night-wing glides across the screen ---------- */
let flying = false;
export const flight = (mid) => new Promise((resolve) => {
  const el = $('#flight');
  const wing = el && $('.flight-wing', el);
  if (!el || !wing || reducedMotion() || flying) { if (mid) mid(); resolve(); return; }
  flying = true;
  const D = 1250;
  el.classList.add('is-on');
  sfx.whoosh();
  const cv = $('#flight-fx');
  const c = cv.getContext('2d');
  const W = cv.width = innerWidth;
  const H = cv.height = innerHeight;
  const rain = Array.from({ length: 130 }, () => ({ x: Math.random() * W * 1.3, y: Math.random() * H, l: 24 + Math.random() * 50, v: 1800 + Math.random() * 1600 }));
  const motes = [];
  const t0 = performance.now();
  let alive = true;
  const frame = (now) => {
    if (!alive) return;
    const p = Math.min(1, (now - t0) / D);
    c.clearRect(0, 0, W, H);
    c.lineWidth = 1.2;
    rain.forEach((d) => {
      d.y += d.v / 60;
      d.x -= d.v / 60 * 0.22;
      if (d.y > H + 60) { d.y = -60; d.x = Math.random() * W * 1.3; }
      c.strokeStyle = 'rgba(220,231,242,.22)';
      c.beginPath(); c.moveTo(d.x, d.y); c.lineTo(d.x + d.l * 0.22, d.y - d.l); c.stroke();
    });
    // shadow motes shed along the glide path
    const gx = W * (-0.2 + 1.4 * p);
    const gy = H * (0.62 - 0.4 * p);
    for (let i = 0; i < 4; i++) motes.push({ x: gx + (Math.random() - .5) * W * .25, y: gy + (Math.random() - .5) * H * .25, r: 1 + Math.random() * 3, vx: -40 - Math.random() * 120, vy: (Math.random() - .5) * 60, life: 1 });
    for (let i = motes.length - 1; i >= 0; i--) {
      const m = motes[i];
      m.x += m.vx / 60; m.y += m.vy / 60; m.life -= 0.018;
      if (m.life <= 0) { motes.splice(i, 1); continue; }
      c.fillStyle = `rgba(100,166,189,${m.life * 0.5})`;
      c.beginPath(); c.arc(m.x, m.y, m.r, 0, 6.283); c.fill();
    }
    if (p < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  el.animate([{ opacity: 0 }, { opacity: 1, offset: .3 }, { opacity: 1, offset: .62 }, { opacity: 0 }], { duration: D, easing: 'linear' });
  wing.animate([
    { transform: 'translate(-75%,34%) scale(.26) rotate(-16deg)', opacity: 0 },
    { transform: 'translate(-22%,8%) scale(.7) rotate(-6deg)', opacity: 1, offset: .3 },
    { transform: 'translate(0,-2%) scale(1.15) rotate(0deg)', opacity: 1, offset: .5 },
    { transform: 'translate(36%,-28%) scale(1.9) rotate(7deg)', opacity: .9, offset: .78 },
    { transform: 'translate(75%,-58%) scale(2.7) rotate(12deg)', opacity: 0 }
  ], { duration: D, easing: 'cubic-bezier(.4,0,.3,1)' });
  setTimeout(() => { if (mid) mid(); }, D * 0.5);
  setTimeout(() => {
    alive = false;
    el.classList.remove('is-on');
    c.clearRect(0, 0, W, H);
    flying = false;
    resolve();
  }, D);
});

const jump = (hash) => {
  const target = $(hash);
  if (!target) return;
  const go = () => {
    if (window.cbGo && window.cbGo(hash)) { history.replaceState(null, '', hash); return; }
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
    history.replaceState(null, '', hash);
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };
  flight(go);
};

/* ---------- Utility belt dock (radial) ---------- */
export const initBelt = () => {
  const belt = $('#belt');
  const core = $('#belt-toggle');
  if (!belt || !core) return;
  const links = $$('#nav a');
  /* Fan layout: items climb above the crest along a curve, each with its name always visible. */
  const layout = () => {
    const n = links.length || 1;
    const step = Math.max(38, Math.min(54, (window.innerHeight - 190) / n));
    links.forEach((el, i) => {
      const k = n > 1 ? i / (n - 1) : 0;
      el.style.setProperty('--x', `${(14 + 44 * Math.sin(Math.PI * k)).toFixed(1)}px`);
      el.style.setProperty('--y', `${(-(70 + i * step)).toFixed(1)}px`);
      el.style.setProperty('--i', String(i));
    });
  };
  layout();
  addEventListener('resize', layout);

  let pinned = false;
  let closeT = 0;
  const setOpen = (open) => {
    belt.classList.toggle('is-open', open);
    core.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) pinned = false;
  };
  core.addEventListener('click', () => {
    sfx.click();
    const open = !belt.classList.contains('is-open');
    pinned = open;
    setOpen(open);
  });
  if (finePointer()) {
    document.addEventListener('pointerover', (e) => {
      const inside = e.target.closest && e.target.closest('#belt');
      if (inside) {
        clearTimeout(closeT);
        if (!belt.classList.contains('is-open')) { setOpen(true); sfx.open(); }
      } else if (belt.classList.contains('is-open') && !pinned) {
        clearTimeout(closeT);
        closeT = setTimeout(() => setOpen(false), 420);
      }
    });
  }
  document.addEventListener('pointerdown', (e) => {
    if (belt.classList.contains('is-open') && !(e.target.closest && e.target.closest('#belt'))) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && belt.classList.contains('is-open')) { setOpen(false); core.focus(); }
  });
  links.forEach((a) => a.addEventListener('mouseenter', () => sfx.hover()));

  // current-section readout
  const now = $('#belt-now');
  let curId = 'cover';
  const readout = () => {
    const i = Math.max(0, links.findIndex((a) => a.dataset.sec === curId));
    if (now) { now.querySelector('b').textContent = String(i + 1).padStart(2, '0'); now.querySelector('span').textContent = t(`nav.${curId}`); }
    links.forEach((a) => { if (a.dataset.sec === curId) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
  };
  onSection((id) => { curId = id; readout(); });
  document.addEventListener('langchange', readout);
  readout();

  // audio buttons
  const musicBtn = $('#music-btn');
  const sfxBtn = $('#sound-btn');
  const sync = () => {
    if (musicBtn) {
      const on = isMusicOn();
      musicBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      musicBtn.classList.toggle('is-off', !on);
      musicBtn.classList.toggle('is-wait', on && !isUnlocked());
      const s = musicBtn.querySelector('.sr-text');
      if (s) s.textContent = on ? t('music.on') : t('music.off');
    }
    if (sfxBtn) {
      sfxBtn.setAttribute('aria-pressed', isMuted() ? 'false' : 'true');
      sfxBtn.classList.toggle('is-off', isMuted());
      const s = sfxBtn.querySelector('.sr-text');
      if (s) s.textContent = isMuted() ? t('sound.off') : t('sound.on');
    }
    belt.classList.toggle('is-armed', isPlaying());
  };
  if (musicBtn) musicBtn.addEventListener('click', () => { setMusic(!isMusicOn()); sfx.click(); });
  if (sfxBtn) sfxBtn.addEventListener('click', () => setMuted(!isMuted()));
  onAudioChange(sync);
  document.addEventListener('langchange', sync);
  sync();

  // anchor links anywhere
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    if (hash === '#' || hash === '#vault' || !$(hash)) return;
    e.preventDefault();
    setOpen(false);
    jump(hash);
  });
};
