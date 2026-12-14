import { $, h } from './util.js';
import { t } from '../i18n/i18n.js';
import { site } from '../data/site.js';
import { cmsConfigured, sendMessage } from './cms.js';
import { sfx } from './sound.js';

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export const initContact = () => {
  const form = $('#contact-form');
  if (!form) return;
  const status = $('#contact-status');
  const fields = ['name', 'email', 'msg'].map((k) => ({ k, input: $(`#cf-${k}`), err: $(`#cf-${k}-err`) }));

  const check = () => {
    let ok = true;
    fields.forEach(({ k, input, err }) => {
      const v = input.value.trim();
      let m = '';
      if (!v) m = t('contact.required');
      else if (k === 'email' && !isEmail(v)) m = t('contact.invalid');
      err.textContent = m;
      input.setAttribute('aria-invalid', m ? 'true' : 'false');
      if (m) ok = false;
    });
    return ok;
  };

  fields.forEach(({ input }) => input.addEventListener('blur', () => { if (input.value || input.getAttribute('aria-invalid') === 'true') check(); }));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.className = 'form-status';
    if (!check()) {
      const bad = fields.find((f) => f.input.getAttribute('aria-invalid') === 'true');
      if (bad) bad.input.focus();
      return;
    }
    const data = { name: $('#cf-name').value.trim(), email: $('#cf-email').value.trim(), message: $('#cf-msg').value.trim(), lang: document.documentElement.lang };
    const btn = $('button[type="submit"]', form);
    btn.disabled = true;
    status.textContent = t('contact.sending');
    try {
      if (cmsConfigured()) {
        await sendMessage(data);
        status.textContent = t('contact.ok');
        status.classList.add('is-ok');
        form.reset();
        sfx.signal();
      } else {
        throw new Error('fallback');
      }
    } catch {
      const subject = encodeURIComponent(`Portfolio contact from ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
      location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      status.textContent = t('contact.mailto');
      status.classList.add('is-ok');
    } finally {
      btn.disabled = false;
    }
  });
  void h;
};
