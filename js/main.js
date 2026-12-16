import { initLang, setLang, getLang, t } from './i18n/i18n.js';
import { $, $$ } from './modules/util.js';
import { renderAll, closeMission, missionOpen, videoViewerItems } from './modules/render.js';
import { initNav, initObservers, initTilt, recount, initFx } from './modules/fx.js';
import { initGuide } from './modules/guide.js';
import { initContact } from './modules/contact.js';
import { runIntro } from './modules/intro.js';
import { openVault } from './modules/vault.js';
import { isMuted, setMuted, onMuteChange, isMusicOn, setMusic, onMusicChange, sfx } from './modules/sound.js';
import { subscribeAll, cmsConfigured } from './modules/cms.js';
import * as viewer from './modules/viewer.js';

const syncLangButtons = () => {
  $$('#lang-switch button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === getLang() ? 'true' : 'false'));
};

const syncAudio = () => {
  const sfxBtn = $('#sound-btn');
  sfxBtn.setAttribute('aria-pressed', isMuted() ? 'false' : 'true');
  sfxBtn.querySelector('.sr-text').textContent = isMuted() ? t('sound.off') : t('sound.on');
  sfxBtn.classList.toggle('is-off', isMuted());
  const mBtn = $('#music-btn');
  const on = isMusicOn();
  mBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  mBtn.querySelector('.sr-text').textContent = on ? t('music.on') : t('music.off');
  mBtn.classList.toggle('is-off', !on);
};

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
    syncAudio();
  });
  document.addEventListener('datachange', () => renderAll());
};

const bindVault = () => {
  const check = () => { if (location.hash === '#vault') { history.replaceState(null, '', location.pathname + location.search); openVault(); } };
  window.addEventListener('hashchange', check);
  check();
  let n = 0;
  let timer = null;
  $('#logo').addEventListener('click', () => {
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
  initNav();
  initObservers();
  initTilt();
  initFx();
  initGuide();
  initContact();
  bindVault();

  $('#sound-btn').addEventListener('click', () => setMuted(!isMuted()));
  $('#music-btn').addEventListener('click', () => { sfx.click(); setMusic(!isMusicOn()); });
  onMuteChange(syncAudio);
  onMusicChange(syncAudio);
  syncAudio();

  $('#hero-video').addEventListener('click', (e) => {
    sfx.click();
    viewer.open(videoViewerItems(), 0, e.currentTarget);
  });

  $('#year').textContent = String(new Date().getFullYear());
  $('#to-top').addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && missionOpen() && !viewer.isOpen()) closeMission(); });

  await runIntro();
  if (cmsConfigured()) {
    const start = () => subscribeAll();
    if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 2500 }); else setTimeout(start, 1200);
  }
};

boot();
