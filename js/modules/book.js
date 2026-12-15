/*
  Comic-book mode for phones (<=700px): every panel is a page, pages turn sideways with scroll-snap.
  Nothing is cloned. Sections are flattened with CSS (display:contents) so the renderers keep working,
  and a few small blocks (filters, footer) are moved into the flow and restored on desktop.
*/
import { $, $$ } from './util.js';
import { t } from '../i18n/i18n.js';

const SECS = ['cover', 'profile', 'skills', 'missions', 'archive', 'gallery', 'dossier', 'contact'];
const mq = matchMedia('(max-width: 700px)');
const root = document.documentElement;
let main; let hud; let on = false; let starts = {}; let raf = 0; let hinted = false;
const moved = [];

const W = () => main.clientWidth || innerWidth;
const total = () => Math.max(1, Math.round(main.scrollWidth / W()));
const index = () => Math.max(0, Math.min(total() - 1, Math.round(main.scrollLeft / W())));
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const goPage = (i) => {
  const n = Math.max(0, Math.min(total() - 1, i));
  main.scrollTo({ left: n * W(), behavior: reduce() ? 'auto' : 'smooth' });
};

const firstUnit = (key) => (key === 'cover' ? $('#cover .cover-grid') : $(`#${key} .sec-head`));
const measure = () => {
  starts = {};
  SECS.forEach((k) => { const el = firstUnit(k); if (el) starts[k] = Math.round(el.offsetLeft / W()); });
};

export const cbGo = (hash) => {
  if (!on) return false;
  const key = (hash || '').replace('#', '');
  measure();
  if (key in starts) { goPage(starts[key]); return true; }
  const el = key && document.getElementById(key);
  if (el && el.offsetParent !== undefined) { const r = el.getBoundingClientRect(); const i = index() + Math.floor((r.left + 1) / W()); if (Number.isFinite(i)) { goPage(i); return true; } }
  return false;
};

const chapterOf = (i) => {
  let cur = 'cover';
  SECS.forEach((k) => { if (starts[k] !== undefined && i >= starts[k]) cur = k; });
  return cur;
};

const paint = () => {
  raf = 0;
  if (!on) return;
  measure();
  const i = index(); const n = total();
  const key = chapterOf(i);
  const ks = SECS.filter((k) => starts[k] !== undefined);
  const next = ks[ks.indexOf(key) + 1];
  const from = starts[key] || 0; const to = next ? starts[next] : n;
  $('.cb-ch', hud).textContent = `${String(SECS.indexOf(key) + 1).padStart(2, '0')} · ${t(`nav.${key}`)}`;
  $('.cb-pg', hud).textContent = `${i - from + 1} / ${Math.max(1, to - from)}`;
  $('.cb-bar i', hud).style.transform = `scaleX(${n > 1 ? i / (n - 1) : 0})`;
  $('.cb-prev', hud).disabled = i <= 0;
  $('.cb-next', hud).disabled = i >= n - 1;
  hud.classList.toggle('is-first', i === 0);
  if (i > 0 && !hinted) { hinted = true; hud.classList.add('is-hinted'); }
};
const schedule = () => { if (!raf) raf = requestAnimationFrame(paint); };

const relocate = (sel, host) => {
  const el = $(sel); const into = $(host);
  if (!el || !into) return;
  const ph = document.createComment('cb');
  el.before(ph); into.append(el); moved.push([el, ph]);
};

const build = () => {
  hud = document.createElement('div');
  hud.className = 'cb-hud';
  hud.innerHTML = '<div class="cb-bar" aria-hidden="true"><i></i></div><p class="cb-ch" aria-live="polite"></p>'
    + '<div class="cb-pager"><button class="cb-prev" type="button" aria-label="Previous page"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"/></svg></button>'
    + '<span class="cb-pg"></span><button class="cb-next" type="button" aria-label="Next page"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"/></svg></button></div>'
    + '<div class="cb-hint" aria-hidden="true"><span>◂ ▸</span></div>';
  document.body.append(hud);
  $('.cb-prev', hud).addEventListener('click', () => goPage(index() - 1));
  $('.cb-next', hud).addEventListener('click', () => goPage(index() + 1));
};

const enable = () => {
  if (on) return;
  on = true; root.classList.add('cb');
  relocate('#mfilters', '#missions .sec-head');
  relocate('#gfilters', '#gallery .sec-head');
  relocate('#archive-tabs', '#archive .sec-head');
  const f = $('.site-footer'); if (f) { const ph = document.createComment('cb'); f.before(ph); main.append(f); moved.push([f, ph]); }
  if (!hud) build();
  hud.hidden = false;
  main.scrollTo({ left: 0 });
  requestAnimationFrame(paint);
};
const disable = () => {
  if (!on) return;
  on = false; root.classList.remove('cb');
  moved.splice(0).reverse().forEach(([el, ph]) => ph.replaceWith(el));
  if (hud) hud.hidden = true;
};
const apply = () => (mq.matches ? enable() : disable());

export const initBook = () => {
  main = $('#main');
  if (!main) return;
  main.addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', () => { schedule(); });
  document.addEventListener('langchange', () => setTimeout(schedule, 60));
  document.addEventListener('keydown', (e) => {
    if (!on || e.target.closest('input, textarea, select') || document.querySelector('.viewer.is-open, .mdos.is-open')) return;
    if (e.key === 'ArrowRight') goPage(index() + 1); else if (e.key === 'ArrowLeft') goPage(index() - 1);
  });
  window.cbGo = cbGo; window.cbHome = () => goPage(0);
  mq.addEventListener('change', apply);
  apply();
  new MutationObserver(schedule).observe(main, { childList: true, subtree: true });
};
