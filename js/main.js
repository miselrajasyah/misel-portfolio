import { initLang, setLang, getLang, t } from './i18n/i18n.js';
import { $, $$ } from './modules/util.js';
import { renderAll, closeMission, missionOpen } from './modules/render.js';
import { initBelt, initObservers, initTilt, initRain, recount } from './modules/fx.js';
import { initScrolly, refresh, setAltLabels, onDepth } from './modules/scrolly.js';
import { mountRoads, mountSky } from './modules/fleet.js';
import { initGuide } from './modules/guide.js';
import { initContact } from './modules/contact.js';
import { runIntro } from './modules/intro.js';
import { openVault } from './modules/vault.js';
import { sfx, setIntensity } from './modules/sound.js';
import { subscribeAll, cmsConfigured } from './modules/cms.js';
import * as viewer from './modules/viewer.js';
import { store } from './modules/store.js';
import { initBook } from './modules/book.js';

const syncLangButtons = () => {
  $$('#lang-switch button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === getLang() ? 'true' : 'false'));
};

const SECS = ['cover', 'profile', 'skills', 'missions', 'archive', 'gallery', 'dossier', 'contact'];
const syncAlt = () => setAltLabels(Object.fromEntries(SECS.map((k) => [k, t(`nav.${k}`)])));

const bindLang = () => {
  $$('#lang-switch button').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.lang === getLang()) return;
    sfx.click();
    setLang(b.dataset.lang);
  }));
  document.addEventListener('langchange', () => {
    renderAll();
    recount();
    syncLangButtons();
    syncAlt();
    requestAnimationFrame(refresh);
  });
  document.addEventListener('datachange', () => renderAll());
};

const bindVault = () => {
  const check = () => { if (location.hash === '#vault') { history.replaceState(null, '', location.pathname + location.search); openVault(); } };
  window.addEventListener('hashchange', check);
  check();
  const logo = $('#logo');
  let n = 0;
  let timer = null;
  logo.addEventListener('click', () => {
    n += 1;
    clearTimeout(timer);
    timer = setTimeout(() => { n = 0; }, 2500);
    if (n >= 5) { n = 0; openVault(); }
  });
  let buf = '';
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select') || e.key.length !== 1) return;
    buf = (buf + e.key.toLowerCase()).slice(-5);
    if (buf === 'vault') openVault();
  });
};

const boot = async () => {
  initLang();
  setLang(getLang());
  renderAll();
  syncLangButtons();
  bindLang();
  mountRoads();
  mountSky($('#cover'), 1);
  mountSky($('#archive'), 2);
  initRain();
  initBelt();
  initScrolly();
  onDepth(setIntensity);
  syncAlt();
  requestAnimationFrame(refresh);
  initObservers();
  initTilt();
  initGuide();
  initContact();
  initBook();
  bindVault();

  $('#hero-video').addEventListener('click', (e) => {
    sfx.click();
    viewer.open(store.videos.map((v) => ({ type: 'video', url: v.url, local: v.local, motion: v.motion, caption: v.title })), 0, e.currentTarget);
  });

  $('#year').textContent = String(new Date().getFullYear());
  $('#to-top').addEventListener('click', (e) => { e.preventDefault(); if (window.cbHome && document.documentElement.classList.contains('cb')) { window.cbHome(); return; } window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && missionOpen()) closeMission(); });

  await runIntro();
  if (cmsConfigured()) {
    const start = () => subscribeAll();
    if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 2500 }); else setTimeout(start, 1200);
  }
};

boot();
