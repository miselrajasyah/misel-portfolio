import { ui } from './ui.js';

export const LANGS = ['id', 'en', 'ja'];
const KEY = 'mr-lang';
let current = 'id';

const safeGet = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch { return; } };

export const detectLang = () => {
  const q = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(q)) return q;
  const saved = safeGet(KEY);
  if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || 'id').slice(0, 2).toLowerCase();
  if (nav === 'ja') return 'ja';
  if (nav === 'en') return 'en';
  return 'id';
};

export const getLang = () => current;
export const t = (key) => (ui[current] && ui[current][key]) || ui.en[key] || key;
export const L = (obj) => {
  if (obj == null) return '';
  const out = typeof obj === 'string' ? obj : (obj[current] || obj.en || obj.id || '');
  return out === 'null' || out === 'undefined' ? '' : String(out);
};

export const applyStatic = (root = document) => {
  root.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n); });
  root.querySelectorAll('[data-i18n-attr]').forEach((n) => {
    n.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      if (attr && key) n.setAttribute(attr.trim(), t(key.trim()));
    });
  });
};

export const setLang = (lang) => {
  if (!LANGS.includes(lang)) return;
  current = lang;
  safeSet(KEY, lang);
  document.documentElement.lang = lang;
  document.title = t('meta.title');
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', t('meta.desc'));
  applyStatic();
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
};

export const initLang = () => {
  current = detectLang();
  document.documentElement.lang = current;
};
