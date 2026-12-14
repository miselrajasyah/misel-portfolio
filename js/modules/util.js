import { IMG_SIZE } from '../data/image-sizes.js';

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export const h = (tag, attrs = {}, ...kids) => {
  const node = document.createElement(tag);
  Object.entries(attrs || {}).forEach(([k, v]) => {
    if (v === false || v == null) return;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.entries(v).forEach(([sk, sv]) => { if (sk.startsWith('--')) node.style.setProperty(sk, sv); else node.style[sk] = sv; });
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else if (k === 'dataset') Object.entries(v).forEach(([dk, dv]) => { node.dataset[dk] = dv; });
    else node.setAttribute(k, v === true ? '' : v);
  });
  kids.flat().forEach((c) => {
    if (c == null || c === false) return;
    node.append(c.nodeType ? c : document.createTextNode(String(c)));
  });
  return node;
};

export const svgIcon = (id, cls = 'ico') => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('class', cls);
  s.setAttribute('aria-hidden', 'true');
  s.setAttribute('focusable', 'false');
  const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  u.setAttribute('href', `#${id}`);
  s.append(u);
  return s;
};

export const imgInfo = (name) => {
  if (/^(https?:|data:|blob:)/.test(name)) return { src: name, thumb: name, w: 1200, h: 800 };
  const size = IMG_SIZE[name] || [1200, 800];
  return { src: `assets/img/full/${name}.webp`, thumb: `assets/img/thumb/${name}.webp`, w: size[0], h: size[1] };
};

export const safeStore = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { return; } },
  sget(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
  sset(k, v) { try { sessionStorage.setItem(k, v); } catch { return; } }
};

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export const trapFocus = (container, onEscape) => {
  const sel = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  const handler = (e) => {
    if (e.key === 'Escape' && onEscape) { e.stopPropagation(); onEscape(); return; }
    if (e.key !== 'Tab') return;
    const items = $$(sel, container).filter((n) => n.offsetParent !== null || n === document.activeElement);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  container.addEventListener('keydown', handler);
  return () => container.removeEventListener('keydown', handler);
};

export const lockScroll = (() => {
  let count = 0;
  return (on) => {
    count += on ? 1 : -1;
    if (count < 0) count = 0;
    document.documentElement.classList.toggle('is-locked', count > 0);
  };
})();

export const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const embedFor = (url) => {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, '');
    if (host === 'instagram.com') {
      const m = u.pathname.match(/\/(reel|reels|p|tv)\/([^/]+)/);
      if (m) return { kind: 'iframe', src: `https://www.instagram.com/${m[1] === 'reels' ? 'reel' : m[1]}/${m[2]}/embed/`, ratio: '9 / 16', source: url };
    }
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const id = u.searchParams.get('v') || (u.pathname.match(/\/shorts\/([^/]+)/) || [])[1];
      if (id) return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}`, ratio: '16 / 9', source: url };
    }
    if (host === 'youtu.be') return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}`, ratio: '16 / 9', source: url };
    if (host === 'vimeo.com') return { kind: 'iframe', src: `https://player.vimeo.com/video/${u.pathname.split('/').filter(Boolean)[0]}`, ratio: '16 / 9', source: url };
    if (/\.(mp4|webm|mov)(\?|$)/i.test(u.pathname)) return { kind: 'video', src: url, ratio: '16 / 9', source: url };
  } catch { return null; }
  return { kind: 'link', src: url, ratio: '16 / 9', source: url };
};

/* Never let a null/undefined/false child become the literal text "null" (native DOM stringifies them). */
['replaceChildren', 'append', 'prepend', 'before', 'after'].forEach((fn) => {
  [Element.prototype, DocumentFragment.prototype].forEach((proto) => {
    const orig = proto[fn];
    if (!orig || orig.__safe) return;
    const safe = function (...nodes) { return orig.apply(this, nodes.flat(Infinity).filter((n) => n != null && n !== false && n !== true)); };
    safe.__safe = true;
    proto[fn] = safe;
  });
});
