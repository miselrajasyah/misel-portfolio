import { $, reducedMotion, safeStore, lockScroll } from './util.js';
import { sfx } from './sound.js';

export const runIntro = () => new Promise((resolve) => {
  const el = $('#intro');
  if (!el) { resolve(); return; }
  const seen = safeStore.sget('mr-intro-seen') === '1';
  const skipBtn = $('#intro-skip');
  if (seen || reducedMotion()) {
    el.remove();
    document.body.classList.add('is-ready');
    resolve();
    return;
  }
  el.hidden = false;
  lockScroll(true);
  let done = false;
  const timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const finish = () => {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    el.classList.add('is-wipe');
    sfx.page();
    setTimeout(() => {
      el.remove();
      lockScroll(false);
      safeStore.sset('mr-intro-seen', '1');
      document.body.classList.add('is-ready');
      window.scrollTo(0, 0);
      const first = $('#cover h1');
      if (first) { first.setAttribute('tabindex', '-1'); first.focus({ preventScroll: true }); }
      resolve();
    }, 760);
  };
  skipBtn.addEventListener('click', finish);
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape' || e.key === 'Enter') finish(); });
  skipBtn.focus({ preventScroll: true });
  at(150, () => el.classList.add('s1'));
  at(900, () => { el.classList.add('s2'); sfx.signal(); });
  at(1900, () => el.classList.add('s3'));
  at(3300, finish);
});
