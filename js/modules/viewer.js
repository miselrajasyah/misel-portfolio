import { h, $, svgIcon, trapFocus, lockScroll, reducedMotion, embedFor } from './util.js';
import { t, L } from '../i18n/i18n.js';
import { sfx } from './sound.js';
import { mountProfilePlayer } from './player.js';

let root;
let state = { items: [], index: 0, origin: null, opener: null };
let zoom = { scale: 1, x: 0, y: 0 };
let release = null;
let refs = {};
let drag = null;
let swipe = null;

const build = () => {
  const stage = h('div', { class: 'vw-stage', id: 'vw-stage' });
  const caption = h('p', { class: 'vw-caption', id: 'vw-caption' });
  const counter = h('span', { class: 'vw-counter', 'aria-live': 'polite' });
  const strip = h('div', { class: 'vw-strip', role: 'group', 'aria-label': t('viewer.thumbs') });
  const btn = (cls, icon, key, fn) => h('button', { class: `vw-btn ${cls}`, type: 'button', 'data-i18n-attr': `aria-label:${key}`, 'aria-label': t(key), onclick: fn }, svgIcon(icon));
  const dl = h('a', { class: 'vw-btn vw-dl', 'data-i18n-attr': 'aria-label:viewer.download', 'aria-label': t('viewer.download'), download: '', href: '#' }, svgIcon('i-download'));
  const open = h('a', { class: 'vw-btn vw-ext', target: '_blank', rel: 'noopener', hidden: true, 'data-i18n-attr': 'aria-label:video.open', 'aria-label': t('video.open'), href: '#' }, svgIcon('i-external'));
  const bar = h('div', { class: 'vw-bar' },
    btn('vw-zin', 'i-plus', 'viewer.zoomIn', () => setZoom(zoom.scale * 1.4)),
    btn('vw-zout', 'i-minus', 'viewer.zoomOut', () => setZoom(zoom.scale / 1.4)),
    btn('vw-zreset', 'i-reset', 'viewer.reset', () => resetZoom()),
    dl, open,
    btn('vw-close', 'i-close', 'viewer.close', close)
  );
  const prev = btn('vw-nav vw-prev', 'i-chev-left', 'viewer.prev', () => go(-1));
  const next = btn('vw-nav vw-next', 'i-chev-right', 'viewer.next', () => go(1));
  const hint = h('p', { class: 'vw-hint', 'data-i18n': 'viewer.hint', text: t('viewer.hint') });
  root = h('div', { class: 'viewer', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('viewer.close'), hidden: true },
    h('div', { class: 'vw-backdrop', onclick: close }),
    h('div', { class: 'vw-frame' }, bar, stage, prev, next,
      h('div', { class: 'vw-foot' }, h('div', { class: 'vw-meta' }, counter, caption, hint), strip))
  );
  document.body.append(root);
  refs = { stage, caption, counter, strip, dl, open, prev, next, bar };
  root.addEventListener('keydown', onKey);
  stage.addEventListener('wheel', onWheel, { passive: false });
  stage.addEventListener('pointerdown', onDown);
  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerup', onUp);
  stage.addEventListener('pointercancel', onUp);
};

const onKey = (e) => {
  if (e.key === 'ArrowRight') go(1);
  else if (e.key === 'ArrowLeft') go(-1);
  else if (e.key === '+' || e.key === '=') setZoom(zoom.scale * 1.3);
  else if (e.key === '-') setZoom(zoom.scale / 1.3);
  else if (e.key === '0') resetZoom();
  else if (e.key === 'Home') show(0);
  else if (e.key === 'End') show(state.items.length - 1);
};

const imgEl = () => $('.vw-img', refs.stage);

const applyZoom = () => {
  const im = imgEl();
  if (!im) return;
  im.style.transform = `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.scale})`;
  refs.stage.classList.toggle('is-zoomed', zoom.scale > 1.01);
};

const clampPan = () => {
  const im = imgEl();
  if (!im) return;
  const r = refs.stage.getBoundingClientRect();
  const maxX = Math.max(0, (im.offsetWidth * zoom.scale - r.width) / 2);
  const maxY = Math.max(0, (im.offsetHeight * zoom.scale - r.height) / 2);
  zoom.x = Math.min(maxX, Math.max(-maxX, zoom.x));
  zoom.y = Math.min(maxY, Math.max(-maxY, zoom.y));
};

const setZoom = (s) => {
  zoom.scale = Math.min(5, Math.max(1, s));
  if (zoom.scale === 1) { zoom.x = 0; zoom.y = 0; }
  clampPan();
  applyZoom();
};

const resetZoom = () => { zoom = { scale: 1, x: 0, y: 0 }; applyZoom(); };

const onWheel = (e) => {
  if (!imgEl()) return;
  e.preventDefault();
  setZoom(zoom.scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15));
};

const onDown = (e) => {
  if (e.target.closest('iframe, video, .motion')) return;
  refs.stage.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, ox: zoom.x, oy: zoom.y, moved: false, t: Date.now() };
  swipe = { x: e.clientX, y: e.clientY };
};

const onMove = (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  const dy = e.clientY - drag.y;
  if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
  if (zoom.scale > 1.01) {
    zoom.x = drag.ox + dx;
    zoom.y = drag.oy + dy;
    clampPan();
    applyZoom();
  }
};

const onUp = (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  const dy = e.clientY - drag.y;
  const moved = drag.moved;
  drag = null;
  if (zoom.scale <= 1.01 && moved && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    go(dx < 0 ? 1 : -1);
    return;
  }
  if (!moved && imgEl() && e.target.closest('.vw-img')) {
    if (zoom.scale > 1.01) resetZoom();
    else {
      const r = imgEl().getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      zoom.scale = 2.2;
      zoom.x = (cx - e.clientX) * 1.2;
      zoom.y = (cy - e.clientY) * 1.2;
      clampPan();
      applyZoom();
    }
  }
};

const captionOf = (it) => L(it.caption) || '';

const renderThumbs = () => {
  const items = state.items;
  refs.strip.replaceChildren(...state.items.map((it, i) => {
    const th = h('button', { class: 'vw-th', type: 'button', 'aria-label': `${i + 1} / ${items.length}`, onclick: () => show(i) },
      it.type === 'image' || it.thumb ? h('img', { src: it.thumb || it.src, alt: '', loading: 'lazy', decoding: 'async' }) : h('span', { class: 'vw-th-vid' }, svgIcon('i-play')));
    return th;
  }));
};

const flip = (from, to) => {
  if (!from || !to || reducedMotion()) return;
  const a = from.getBoundingClientRect();
  const b = to.getBoundingClientRect();
  if (!a.width || !b.width) return;
  const dx = a.left + a.width / 2 - (b.left + b.width / 2);
  const dy = a.top + a.height / 2 - (b.top + b.height / 2);
  const s = Math.max(a.width / b.width, 0.1);
  to.animate([
    { transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(-2deg)`, opacity: 0.2, clipPath: 'polygon(0 0, 100% 6%, 100% 100%, 0 94%)' },
    { transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }
  ], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
};

const show = (i, first = false) => {
  const items = state.items;
  state.index = (i + items.length) % items.length;
  const it = items[state.index];
  resetZoom();
  refs.stage.replaceChildren();
  refs.stage.classList.remove('is-zoomed');
  refs.stage.dataset.kind = it.type;
  const multi = items.length > 1;
  refs.prev.hidden = !multi;
  refs.next.hidden = !multi;
  refs.strip.hidden = !multi;
  if (it.type === 'image') {
    const im = h('img', { class: 'vw-img', src: it.src, alt: captionOf(it), draggable: 'false' });
    if (it.w && it.h) { im.width = it.w; im.height = it.h; }
    refs.stage.append(im);
    refs.dl.hidden = false;
    refs.dl.href = it.src;
    refs.dl.setAttribute('download', it.src.split('/').pop());
    refs.open.hidden = true;
    refs.bar.classList.remove('is-video');
    if (first) im.addEventListener('load', () => flip(state.origin, im), { once: true });
    else if (!reducedMotion()) im.animate([{ opacity: 0, transform: 'translateX(24px) skewX(-3deg)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out' });
  } else {
    const emb = it.embed || embedFor(it.url) || { kind: 'link', src: it.url || '#', ratio: '16 / 9', source: it.url || '' };
    refs.dl.hidden = true;
    refs.open.hidden = !it.url;
    refs.open.href = emb.source || it.url || '#';
    refs.bar.classList.add('is-video');
    const wrap = h('div', { class: `vw-video${(it.local || it.motion) ? ' is-motion' : ''}`, style: (it.local || it.motion) ? {} : { aspectRatio: emb.ratio } });
    if (it.local || it.motion) wrap.append(mountProfilePlayer({ local: it.local, title: captionOf(it) }));
    else if (emb.kind === 'iframe') wrap.append(h('iframe', { src: emb.src, title: captionOf(it), allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, loading: 'lazy', referrerpolicy: 'strict-origin-when-cross-origin' }));
    else if (emb.kind === 'video') wrap.append(h('video', { src: emb.src, controls: true, playsinline: true, preload: 'metadata' }));
    else wrap.append(h('a', { class: 'btn btn-primary', href: emb.src, target: '_blank', rel: 'noopener', text: t('video.open') }));
    refs.stage.append(wrap);
  }
  refs.caption.textContent = captionOf(it);
  refs.counter.textContent = `${state.index + 1} ${t('viewer.of')} ${items.length}`;
  Array.from(refs.strip.children).forEach((c, idx) => {
    const on = idx === state.index;
    c.classList.toggle('is-on', on);
    c.setAttribute('aria-current', on ? 'true' : 'false');
    if (on) c.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
  });
  const pre = items[(state.index + 1) % items.length];
  if (pre && pre.type === 'image') { const p = new Image(); p.src = pre.src; }
};

const go = (d) => { if (state.items.length > 1) { sfx.page(); show(state.index + d); } };

export const open = (items, index = 0, origin = null) => {
  if (!items || !items.length) return;
  if (!root) build();
  state = { items, index, origin, opener: document.activeElement };
  root.hidden = false;
  root.classList.remove('is-closing');
  lockScroll(true);
  renderThumbs();
  refs.bar.querySelectorAll('[data-i18n-attr]').forEach((n) => {
    n.dataset.i18nAttr.split(';').forEach((p) => { const [a, k] = p.split(':'); n.setAttribute(a, t(k)); });
  });
  show(index, true);
  sfx.open();
  release = trapFocus(root, close);
  requestAnimationFrame(() => { root.classList.add('is-open'); $('.vw-close', root).focus({ preventScroll: true }); });
};

export const close = () => {
  if (!root || root.hidden) return;
  sfx.close();
  root.classList.remove('is-open');
  root.classList.add('is-closing');
  const done = () => {
    root.hidden = true;
    root.classList.remove('is-closing');
    refs.stage.replaceChildren();
    lockScroll(false);
    if (release) release();
    release = null;
    if (state.opener && state.opener.focus) state.opener.focus({ preventScroll: true });
  };
  if (reducedMotion()) done(); else setTimeout(done, 260);
};

export const isOpen = () => Boolean(root && !root.hidden);

document.addEventListener('langchange', () => {
  if (!root || root.hidden) return;
  refs.caption.textContent = captionOf(state.items[state.index]);
  refs.counter.textContent = `${state.index + 1} ${t('viewer.of')} ${state.items.length}`;
});

export const imageItems = (list, imgInfo) => list.map((x) => {
  const info = imgInfo(x.img);
  return { type: 'image', src: info.src, thumb: info.thumb, w: info.w, h: info.h, caption: x.cap };
});
