import { h, svgIcon, reducedMotion } from './util.js';
import { t, L } from '../i18n/i18n.js';
import { sfx } from './sound.js';

const clean = (v) => {
  const s = v == null ? '' : String(v).trim();
  return s && !/^(null|undefined|nan)$/i.test(s) ? s : '';
};

export const hasMedia = (m) => Boolean((m.images || []).some((n) => clean(n)) || clean(m.videoUrl));

export const hoursOf = (m) => {
  const n = (m.numbers || []).find((x) => /^(hours?|jam|時間)$/i.test(clean(L(x.l))));
  return n ? clean(n.v) : '';
};

export const classifiedLabel = (m) => {
  const hrs = hoursOf(m);
  return hrs ? t('m.cls.hours').replace('{n}', hrs) : t('m.cls.sealed');
};

/* Interactive HUD illustration for missions whose material is company-confidential. */
export const createClassified = (m) => {
  const cv = h('canvas', { width: 960, height: 420, 'aria-hidden': 'true' });
  const bar = h('i', { class: 'cls-bar', 'aria-hidden': 'true' });
  const noteTxt = clean(L(m.note)) || t('m.cls.note');
  const btn = h('button', { class: 'btn btn-primary cls-btn', type: 'button' }, svgIcon('i-eye'), t('m.cls.decrypt'));
  const read = h('div', { class: 'cls-read', 'aria-live': 'polite' }, h('p', { text: noteTxt }));
  const el = h('section', { class: 'cls', 'aria-label': classifiedLabel(m) },
    cv,
    h('div', { class: 'cls-copy' },
      h('p', { class: 'cls-title', text: classifiedLabel(m) }),
      h('p', { class: 'cls-sub', text: t('m.cls.sub') }),
      btn, read),
    bar);
  const c = cv.getContext('2d');
  const W = cv.width;
  const H = cv.height;
  const ptr = { x: W / 2, y: H / 2, in: false };
  let k = 0;
  let decrypting = false;
  let open = false;
  let raf = 0;
  let t0 = performance.now();

  cv.addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect();
    ptr.x = ((e.clientX - r.left) / r.width) * W;
    ptr.y = ((e.clientY - r.top) / r.height) * H;
    ptr.in = true;
  });
  el.addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect();
    ptr.x = ((e.clientX - r.left) / r.width) * W;
    ptr.y = ((e.clientY - r.top) / r.height) * H;
    ptr.in = true;
  });
  el.addEventListener('pointerleave', () => { ptr.in = false; });

  btn.addEventListener('click', () => {
    if (decrypting) return;
    decrypting = true;
    sfx.signal();
    btn.disabled = true;
    const start = performance.now();
    const dur = reducedMotion() ? 10 : 1600;
    const step = (now) => {
      k = Math.min(1, (now - start) / dur);
      el.style.setProperty('--k', k.toFixed(3));
      if (k < 1) requestAnimationFrame(step);
      else { open = true; el.classList.add('is-open'); sfx.open(); }
    };
    requestAnimationFrame(step);
  });

  const hex = (x, y, r) => { c.beginPath(); for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i + Math.PI / 6; i ? c.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)) : c.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)); } c.closePath(); };

  const frame = (now) => {
    if (!el.isConnected && now - t0 > 400) return;
    const tt = (now - t0) / 1000;
    c.clearRect(0, 0, W, H);
    // hex grid
    c.lineWidth = 1;
    const R = 30;
    for (let row = 0; row < 8; row++) for (let col = 0; col < 18; col++) {
      const x = col * R * 1.74 + (row % 2) * R * 0.87;
      const y = row * R * 1.5;
      const d = Math.hypot(x - ptr.x, y - ptr.y);
      const near = ptr.in ? Math.max(0, 1 - d / 190) : 0;
      c.strokeStyle = `rgba(100,166,189,${0.08 + near * 0.5})`;
      hex(x, y, R - 2); c.stroke();
    }
    const cx = W / 2, cy = H / 2;
    // rings
    const ring = (r, w, dash, speed, col) => {
      c.save(); c.translate(cx, cy); c.rotate(tt * speed * (1 - k * 0.8));
      c.setLineDash(dash); c.lineWidth = w; c.strokeStyle = col;
      c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke(); c.restore();
    };
    ring(190, 2, [4, 14], 0.35, 'rgba(142,202,230,.45)');
    ring(150, 3, [60, 24], -0.5, 'rgba(220,231,242,.35)');
    ring(110, 1.5, [2, 8], 0.9, 'rgba(100,166,189,.7)');
    c.setLineDash([]);
    // radar sweep
    const sw = tt * 1.4;
    const g = c.createConicGradient(sw, cx, cy);
    g.addColorStop(0, 'rgba(142,202,230,.38)');
    g.addColorStop(0.12, 'rgba(142,202,230,0)');
    g.addColorStop(1, 'rgba(142,202,230,0)');
    c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 190, 0, Math.PI * 2); c.fill();
    // progress arc
    if (k > 0) {
      c.strokeStyle = '#dce7f2'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); c.arc(cx, cy, 210, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); c.stroke(); c.lineCap = 'butt';
    }
    // blips
    for (let i = 0; i < 5; i++) {
      const a = i * 1.37 + 0.4, r = 70 + i * 22;
      const fade = ((sw - a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      const al = Math.max(0, 1 - fade / 3.4);
      c.fillStyle = `rgba(200,157,84,${al})`;
      c.beginPath(); c.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 4, 0, Math.PI * 2); c.fill();
    }
    // padlock
    c.save(); c.translate(cx, cy - 8); c.globalAlpha = open ? 0.12 : 0.85;
    c.strokeStyle = '#dce7f2'; c.lineWidth = 6; c.lineJoin = 'round';
    const lift = k * 16;
    c.beginPath(); c.arc(0, -26 - lift * 0.4, 20, Math.PI, 0); c.lineTo(20, -26 + 2 - lift * 0.4 + (k > 0.5 ? -8 : 0)); c.stroke();
    c.fillStyle = '#121924'; c.beginPath(); c.roundRect(-34, -26, 68, 52, 8); c.fill(); c.stroke();
    c.fillStyle = '#8ecae6'; c.beginPath(); c.arc(0, -2, 6, 0, Math.PI * 2); c.fill(); c.fillRect(-2, -2, 4, 16);
    c.restore();
    // reticle
    if (ptr.in) {
      c.strokeStyle = '#8ecae6'; c.lineWidth = 2;
      c.beginPath(); c.arc(ptr.x, ptr.y, 16, 0, Math.PI * 2);
      c.moveTo(ptr.x - 26, ptr.y); c.lineTo(ptr.x - 8, ptr.y); c.moveTo(ptr.x + 8, ptr.y); c.lineTo(ptr.x + 26, ptr.y);
      c.moveTo(ptr.x, ptr.y - 26); c.lineTo(ptr.x, ptr.y - 8); c.moveTo(ptr.x, ptr.y + 8); c.lineTo(ptr.x, ptr.y + 26);
      c.stroke();
    }
    // scanline
    c.fillStyle = 'rgba(2,3,5,.14)';
    for (let y = (tt * 40) % 6; y < H; y += 6) c.fillRect(0, y, W, 1);
    raf = requestAnimationFrame(frame);
  };
  if (reducedMotion()) { t0 = performance.now(); frame(t0); cancelAnimationFrame(raf); } else raf = requestAnimationFrame(frame);
  return el;
};
