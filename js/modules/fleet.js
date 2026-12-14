import { h, $, $$ } from './util.js';
import { t } from '../i18n/i18n.js';

/*
  The night fleet: three original vector vehicles (stealth glider, armored interceptor, recon cycle).
  Drawn inline so their wheels can spin with CSS. Colours stay inside the Dark Knight palette.
*/
const STEEL = '#202b3c';
const RIM = '#8ecae6';
const ICE = '#64a6bd';
const OBS = '#05070a';
const SILVER = '#dce7f2';

const spokes = (cx, cy, r) => `<path d="M${cx} ${cy - r + 3}V${cy + r - 3}M${cx - r + 3} ${cy}H${cx + r - 3}M${cx - r * .66} ${cy - r * .66}L${cx + r * .66} ${cy + r * .66}M${cx + r * .66} ${cy - r * .66}L${cx - r * .66} ${cy + r * .66}" stroke="${ICE}" stroke-width="1" fill="none"/>`;

export const gliderSVG = () => `<svg viewBox="0 0 160 70" aria-hidden="true" focusable="false">
  <path d="M158 35L118 27L60 2L74 26L30 24L8 12L22 35L8 58L30 46L74 44L60 68L118 43Z" fill="${STEEL}" stroke="${RIM}" stroke-width="1.1" stroke-linejoin="round"/>
  <path d="M118 27L74 26M118 43L74 44M60 2L84 35L60 68" stroke="${ICE}" stroke-width=".8" fill="none" opacity=".8"/>
  <path d="M104 35L127 30L141 35L127 40Z" fill="${RIM}" opacity=".85"/>
  <ellipse cx="9" cy="35" rx="9" ry="3.2" fill="${RIM}" opacity=".75"/>
</svg>`;

export const interceptorSVG = () => `<svg viewBox="0 0 190 58" aria-hidden="true" focusable="false">
  <path d="M4 42L8 27L44 22L74 12L112 14L132 24L168 30L187 39L187 46L4 46Z" fill="${STEEL}" stroke="${RIM}" stroke-width="1.1" stroke-linejoin="round"/>
  <path d="M77 15L108 17L124 25L72 25Z" fill="#0b1018" stroke="${ICE}" stroke-width=".8"/>
  <path d="M18 32H62M94 33H152" stroke="${ICE}" stroke-width=".8" opacity=".75"/>
  <path d="M176 37L187 39" stroke="${SILVER}" stroke-width="2.6" stroke-linecap="round"/>
  <rect x="2" y="31" width="7" height="3" fill="${RIM}"/>
  <g class="wheel"><circle cx="40" cy="46" r="12" fill="${OBS}" stroke="${ICE}" stroke-width="1.5"/>${spokes(40, 46, 12)}</g>
  <g class="wheel"><circle cx="146" cy="46" r="12" fill="${OBS}" stroke="${ICE}" stroke-width="1.5"/>${spokes(146, 46, 12)}</g>
</svg>`;

export const cycleSVG = () => `<svg viewBox="0 0 132 60" aria-hidden="true" focusable="false">
  <g class="wheel"><circle cx="22" cy="42" r="16" fill="${OBS}" stroke="${ICE}" stroke-width="1.6"/>${spokes(22, 42, 16)}</g>
  <g class="wheel"><circle cx="110" cy="42" r="16" fill="${OBS}" stroke="${ICE}" stroke-width="1.6"/>${spokes(110, 42, 16)}</g>
  <path d="M22 42L42 28L84 25L100 32L110 42" fill="none" stroke="${RIM}" stroke-width="1.3" stroke-linejoin="round"/>
  <path d="M36 27L54 14L84 13L98 24L86 29L46 31Z" fill="${STEEL}" stroke="${RIM}" stroke-width="1.1" stroke-linejoin="round"/>
  <path d="M98 24L113 9" stroke="${RIM}" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M118 34L128 36" stroke="${SILVER}" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;

export const mountSky = (host, variant = 1) => {
  if (!host || host.querySelector(':scope > .sky')) return null;
  const sky = h('div', { class: `sky${variant === 2 ? ' is-2' : ''}`, 'aria-hidden': 'true' },
    h('div', { class: 'glider', html: gliderSVG() }));
  host.prepend(sky);
  return sky;
};

export const mountRoads = () => {
  const secs = $$('main > section');
  secs.slice(1).forEach((sec, i) => {
    if (sec.previousElementSibling && sec.previousElementSibling.classList.contains('road')) return;
    const rev = i % 2 === 1;
    const road = h('div', { class: `road${rev ? ' is-rev' : ''}`, 'aria-hidden': 'true', 'data-road': '' },
      h('i', { class: 'road-line' }),
      h('i', { class: 'road-trail' }),
      h('div', { class: 'veh' }, h('span', { class: 'veh-beam' }), h('span', { html: interceptorSVG() })));
    sec.before(road);
  });
};

export const renderPlanTrack = () => {
  const box = $('#plan-box');
  if (!box) return;
  let tr = $('#plan-track', box);
  if (!tr) {
    tr = h('div', { class: 'plan-track', id: 'plan-track', 'aria-hidden': 'true' });
    const note = $('.note', box);
    if (note) note.before(tr); else box.append(tr);
  }
  const keys = ['now', 'next', 'then', 'backup'];
  tr.replaceChildren(
    h('i', { class: 'pt-line' }),
    h('i', { class: 'pt-fill' }),
    ...keys.map((k, i) => h('div', { class: 'pt-node', 'data-pos': String(12.5 + i * 25), style: { left: `${12.5 + i * 25}%` } }, h('span', { text: t(`plan.${k}`) }))),
    h('div', { class: 'pt-cycle', html: cycleSVG() }));
};
