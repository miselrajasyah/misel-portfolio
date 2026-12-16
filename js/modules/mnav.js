/* Phone navigation: a slim sticky bar with section chips and a language button. */
import { $, $$ } from './util.js';
import { t, getLang, setLang, LANGS } from '../i18n/i18n.js';

const SECS = ['cover', 'profile', 'skills', 'missions', 'archive', 'gallery', 'dossier', 'contact'];
const LABEL = { id: 'ID', en: 'EN', ja: '日本語' };

export const initMobileNav = () => {
  if ($('.mnav')) return;
  const bar = document.createElement('header');
  bar.className = 'mnav';
  bar.innerHTML = '<nav class="mnav-chips" aria-label="Sections"></nav><button class="mnav-lang" type="button" aria-label="Language"></button>';
  document.body.prepend(bar);
  const chips = $('.mnav-chips', bar); const langBtn = $('.mnav-lang', bar);
  SECS.forEach((k) => {
    const a = document.createElement('a'); a.href = `#${k}`; a.dataset.sec = k; chips.append(a);
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const el = document.getElementById(k); if (!el) return;
      const y = k === 'cover' ? 0 : el.getBoundingClientRect().top + scrollY - bar.offsetHeight + 1;
      scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });
  const label = () => {
    $$('a', chips).forEach((a) => { a.textContent = t(`nav.${a.dataset.sec}`); });
    langBtn.textContent = `${LABEL[getLang()]} ▾`;
  };
  langBtn.addEventListener('click', () => setLang(LANGS[(LANGS.indexOf(getLang()) + 1) % LANGS.length]));
  document.addEventListener('langchange', label);
  label();
  let cur = '';
  const mark = () => {
    const line = bar.offsetHeight + innerHeight * 0.25;
    let k = 'cover';
    SECS.forEach((s) => { const el = document.getElementById(s); if (el && el.getBoundingClientRect().top <= line) k = s; });
    if (k === cur) return; cur = k;
    $$('a', chips).forEach((a) => { const on = a.dataset.sec === k; a.classList.toggle('is-on', on); if (on) { a.setAttribute('aria-current', 'true'); chips.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' }); } else a.removeAttribute('aria-current'); });
  };
  let r = 0;
  addEventListener('scroll', () => { if (!r) r = requestAnimationFrame(() => { r = 0; mark(); }); }, { passive: true });
  mark();
};
