/*
  Original characters for the profile motion graphic (canvas, no assets).
  - HERO: an original masked guardian with a cape and a hexagon crest (the "Dark Knight of EdTech" persona).
  - VILLAINS: five original foes that stand for real problems in education: bugs, boredom, rote
    learning, maths anxiety and procrastination. All are drawn procedurally; none copies an existing
    character.
*/
const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (x) => 1 - Math.pow(1 - clamp(x), 3);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ICE = '#8ecae6';
const SIL = '#dce7f2';
const AMB = '#c89d54';

const rnd = (seed) => { const x = Math.sin(seed * 127.1) * 43758.5453; return x - Math.floor(x); };

export const VILLAINS = {
  bug: { name: { id: 'SI BUG', en: 'THE BUG', ja: 'バグ男' }, tag: { id: 'Kode error', en: 'Code errors', ja: 'コードの不具合' }, col: '#9be564' },
  bosan: { name: { id: 'NYONYA BOSAN', en: 'LADY BOREDOM', ja: '退屈夫人' }, tag: { id: 'Kelas membosankan', en: 'Dull lessons', ja: '退屈な授業' }, col: '#8fa0b8' },
  panik: { name: { id: 'DR. PANIK', en: 'DR. PANIC', ja: 'パニック博士' }, tag: { id: 'Takut matematika', en: 'Maths anxiety', ja: '数学への不安' }, col: '#e8b86a' },
  hafalan: { name: { id: 'TUAN HAFALAN', en: 'MR. ROTE', ja: '丸暗記氏' }, tag: { id: 'Rumus tanpa makna', en: 'Formulas without meaning', ja: '意味のない公式' }, col: '#a58ee0' },
  raja: { name: { id: 'RAJA PROKRASTINASI', en: 'KING PROCRASTINATION', ja: '先延ばし王' }, tag: { id: 'Menunda-nunda', en: 'Putting things off', ja: '先延ばし' }, col: AMB }
};
export const ORDER = ['bosan', 'panik', 'bug', 'raja', 'hafalan'];
const DEFEATED = { id: 'KALAH!', en: 'DEFEATED!', ja: '撃破！' };
const VILLAIN_WORD = { id: 'VILLAIN', en: 'VILLAIN', ja: 'ヴィラン' };

/* absolute timeline (seconds): villain enters, hero hits */
export const FIGHTS = [
  { v: 'bosan', enter: 10.2, hit: 18.2 },
  { v: 'panik', enter: 23.4, hit: 29.2 },
  { v: 'bug', enter: 33.4, hit: 43.4 },
  { v: 'raja', enter: 48.4, hit: 58.6 },
  { v: 'hafalan', enter: 63.2, hit: 71.6 }
];
const GAL0 = 104.8;
const GAL_STEP = 1.15;

export const CAST_EVENTS = (() => {
  const e = [[0.7, 'land']];
  FIGHTS.forEach((f) => {
    e.push([f.enter, `growl:${f.v}`], [f.hit - 1.05, 'dash'], [f.hit, 'slash'], [f.hit + 0.04, 'impact'], [f.hit + 0.22, 'defeat'], [f.hit + 0.9, 'stamp']);
  });
  ORDER.forEach((_, i) => e.push([GAL0 + i * GAL_STEP, 'stamp']));
  return e.sort((a, b) => a[0] - b[0]);
})();

/* ---------------- hero ---------------- */
// unit height 100, feet at (0,0), facing right
export const drawHero = (c, x, y, s, o = {}) => {
  const { dir = 1, run = 0, slash = -1, tt = 0, lean = 0, alpha = 1 } = o;
  c.save(); c.globalAlpha = alpha; c.translate(x, y); c.scale(s * dir, s); c.rotate(lean);
  const wave = Math.sin(tt * 2.2) * 4;
  const run2 = run ? 1 : 0;
  // cape
  c.fillStyle = '#0f1724'; c.strokeStyle = 'rgba(142,202,230,.45)'; c.lineWidth = 1;
  c.beginPath();
  c.moveTo(-3, -74);
  c.bezierCurveTo(-26 - run2 * 20, -62 + wave, -34 - run2 * 30 + wave, -22, -30 - run2 * 38 + wave * 1.5, -2);
  c.lineTo(-22 - run2 * 22, -9 + wave * 0.4); c.lineTo(-17 - run2 * 14, -1); c.lineTo(-10 - run2 * 8, -8); c.lineTo(-4, -4);
  c.lineTo(5, -62); c.closePath(); c.fill(); c.stroke();
  // legs
  const ph = run * 9;
  c.lineCap = 'round'; c.strokeStyle = '#080c13'; c.lineWidth = 9;
  c.beginPath(); c.moveTo(-2, -36); c.lineTo(-3 + Math.sin(ph) * 11, -3 - Math.max(0, -Math.cos(ph)) * 7); c.stroke();
  c.beginPath(); c.moveTo(3, -36); c.lineTo(5 - Math.sin(ph) * 11, -3 - Math.max(0, Math.cos(ph)) * 7); c.stroke();
  c.strokeStyle = 'rgba(142,202,230,.35)'; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(4, -35); c.lineTo(6 - Math.sin(ph) * 11, -3); c.stroke();
  // torso
  c.fillStyle = '#0b1019'; c.strokeStyle = 'rgba(142,202,230,.55)'; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(-11, -73); c.lineTo(11, -73); c.lineTo(8, -35); c.lineTo(-8, -35); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#16202e'; c.fillRect(-9, -73, 18, 4); // pauldron band
  c.strokeStyle = AMB; c.lineWidth = 2; c.beginPath(); c.moveTo(-8, -38); c.lineTo(8, -38); c.stroke();
  // crest (hexagon)
  c.strokeStyle = ICE; c.lineWidth = 1.4; c.shadowColor = ICE; c.shadowBlur = 5;
  c.beginPath(); for (let i = 0; i < 6; i++) { const a = (TAU / 6) * i - Math.PI / 2; i ? c.lineTo(Math.cos(a) * 5.2, -58 + Math.sin(a) * 5.2) : c.moveTo(Math.cos(a) * 5.2, -58 + Math.sin(a) * 5.2); } c.closePath(); c.stroke();
  c.shadowBlur = 0;
  // back arm
  c.strokeStyle = '#0b1019'; c.lineWidth = 7;
  c.beginPath(); c.moveTo(-8, -70); c.lineTo(-12 + (run ? Math.sin(ph) * 8 : 0), -46); c.stroke();
  // front arm (slash)
  let aa = 1.6;
  if (slash >= 0) aa = -2.3 + slash * 3.6; else if (run) aa = 1.4 + Math.sin(ph + 3) * 0.5;
  const ax = 8 + Math.cos(aa) * 24; const ay = -70 + Math.sin(aa) * 24;
  c.strokeStyle = '#0b1019'; c.lineWidth = 7; c.beginPath(); c.moveTo(8, -70); c.lineTo(ax, ay); c.stroke();
  if (slash >= 0 && slash < 1) {
    c.save(); c.shadowColor = ICE; c.shadowBlur = 14; c.strokeStyle = SIL; c.lineWidth = 3;
    c.beginPath(); c.arc(10, -62, 46, -2.4, -2.4 + slash * 3.6); c.stroke();
    c.strokeStyle = ICE; c.lineWidth = 7; c.globalAlpha = 0.35 * (1 - slash * 0.5); c.beginPath(); c.arc(10, -62, 46, -2.4, -2.4 + slash * 3.6); c.stroke();
    c.restore();
  }
  // head: hood + visor
  c.fillStyle = '#05080d'; c.strokeStyle = 'rgba(142,202,230,.5)'; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(-9, -76); c.lineTo(-9, -87); c.quadraticCurveTo(-8, -99, 0, -101); c.quadraticCurveTo(8, -99, 9, -87); c.lineTo(9, -76); c.lineTo(0, -72); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = ICE; c.shadowColor = ICE; c.shadowBlur = 8;
  c.beginPath(); c.moveTo(-7, -88); c.lineTo(-1.5, -86); c.lineTo(-2, -83.5); c.lineTo(-7, -85.5); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(7, -88); c.lineTo(1.5, -86); c.lineTo(2, -83.5); c.lineTo(7, -85.5); c.closePath(); c.fill();
  c.restore();
};

/* ---------------- villains ---------------- */
const eye = (c, x, y, r, col = '#fff') => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };

const drawVillain = (c, key, tt, hurt = 0) => {
  const col = VILLAINS[key].col;
  const b = Math.sin(tt * 3) * 2;
  c.lineJoin = 'round';
  if (key === 'bug') {
    const j = hurt || rnd(Math.floor(tt * 12)) > 0.82 ? 1 : 0;
    c.save(); if (j) c.translate((rnd(Math.floor(tt * 30)) - 0.5) * 8, 0);
    c.strokeStyle = col; c.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      const ly = -34 + i * 12; const w = Math.sin(tt * 6 + i) * 4;
      c.beginPath(); c.moveTo(-18, ly); c.lineTo(-42, ly + 10 + w); c.lineTo(-48, 0); c.stroke();
      c.beginPath(); c.moveTo(18, ly); c.lineTo(42, ly + 10 - w); c.lineTo(48, 0); c.stroke();
    }
    c.fillStyle = '#10241a'; c.beginPath(); c.ellipse(0, -36 + b, 28, 24, 0, 0, TAU); c.fill(); c.stroke();
    c.beginPath(); c.arc(0, -66 + b, 15, 0, TAU); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-7, -78 + b); c.lineTo(-18, -96 + b); c.moveTo(7, -78 + b); c.lineTo(18, -96 + b); c.stroke();
    c.fillStyle = col; c.fillRect(-9, -70 + b, 6, 6); c.fillRect(3, -70 + b, 6, 6);
    c.font = 'bold 11px monospace'; c.textAlign = 'center'; c.fillStyle = col;
    c.fillText('NaN', -4, -38 + b); c.fillText('null', 8, -26 + b); c.fillText('404', -12, -22 + b);
    for (let i = 0; i < 5; i++) { c.globalAlpha = 0.6; c.fillStyle = col; c.fillRect(-60 + rnd(Math.floor(tt * 8) + i) * 120, -90 + rnd(i + 9) * 80, 8, 3); }
    c.restore();
  } else if (key === 'bosan') {
    c.fillStyle = '#1c2431'; c.strokeStyle = col; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(-14, -66 + b); c.lineTo(14, -66 + b); c.lineTo(30, 0); c.lineTo(-30, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#2b3547'; c.beginPath(); c.arc(0, -78 + b, 17, 0, TAU); c.fill(); c.stroke();
    c.strokeStyle = SIL; c.lineWidth = 2; c.beginPath(); c.moveTo(-10, -82 + b); c.lineTo(-3, -80 + b); c.moveTo(3, -80 + b); c.lineTo(10, -82 + b); c.stroke();
    const yawn = (Math.sin(tt * 1.6) + 1) / 2;
    c.fillStyle = '#05080d'; c.beginPath(); c.ellipse(0, -70 + b, 5 + yawn * 3, 3 + yawn * 7, 0, 0, TAU); c.fill();
    c.fillStyle = col; c.font = 'bold 16px "Chakra Petch", sans-serif'; c.textAlign = 'center';
    for (let i = 0; i < 3; i++) { c.globalAlpha = 0.9 - ((tt * 0.6 + i * 0.33) % 1) * 0.9; c.fillText('z', 26 + i * 8, -96 - ((tt * 30 + i * 12) % 40)); }
    c.globalAlpha = 1;
  } else if (key === 'panik') {
    const sh = hurt ? 0 : Math.sin(tt * 38) * 1.6;
    c.save(); c.translate(sh, 0);
    c.fillStyle = '#26303f'; c.strokeStyle = col; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(-18, -52 + b); c.lineTo(18, -52 + b); c.lineTo(22, -6); c.lineTo(-22, -6); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = SIL; c.fillRect(-16, -50 + b, 12, 30); // lab coat flap
    c.fillStyle = '#e8d2a8'; c.beginPath(); c.arc(0, -70 + b, 19, 0, TAU); c.fill();
    c.fillStyle = '#d7d2c8'; for (let i = 0; i < 9; i++) { const a = -Math.PI + (Math.PI / 8) * i; c.beginPath(); c.moveTo(Math.cos(a) * 17, -70 + b + Math.sin(a) * 17); c.lineTo(Math.cos(a) * 33 + Math.sin(tt * 9 + i) * 2, -70 + b + Math.sin(a) * 33); c.lineTo(Math.cos(a + 0.28) * 17, -70 + b + Math.sin(a + 0.28) * 17); c.fill(); }
    eye(c, -7, -73 + b, 6); eye(c, 7, -73 + b, 6); eye(c, -7 + Math.sin(tt * 20) * 1.5, -73 + b, 2, '#000'); eye(c, 7 + Math.sin(tt * 20) * 1.5, -73 + b, 2, '#000');
    c.fillStyle = '#3a1f1a'; c.beginPath(); c.ellipse(0, -60 + b, 5, 3 + Math.abs(Math.sin(tt * 7)) * 3, 0, 0, TAU); c.fill();
    c.fillStyle = '#8ecae6'; for (let i = 0; i < 3; i++) { const p = (tt * 1.4 + i * 0.33) % 1; c.beginPath(); c.arc(22 + i * 3, -84 + b + p * 30, 2.4, 0, TAU); c.fill(); }
    c.fillStyle = col; c.font = 'bold 22px Anton, Impact, sans-serif'; c.textAlign = 'center'; c.fillText('x² ?!', 0, -104 + b);
    c.restore();
  } else if (key === 'hafalan') {
    c.fillStyle = '#211a33'; c.strokeStyle = col; c.lineWidth = 1.5;
    c.fillRect(-22, -62 + b, 44, 56); c.strokeRect(-22, -62 + b, 44, 56);
    c.fillStyle = col; c.font = '8px monospace'; c.textAlign = 'center';
    ['a²+b²=c²', 'sin²+cos²', 'x=−b±√D', 'Δ=b²−4ac', 'e^iπ+1=0', 'ΣΠ∫∂'].forEach((s2, i) => c.fillText(s2, 0, -52 + b + i * 8.5));
    c.fillStyle = '#2d2447'; c.fillRect(-17, -96 + b, 34, 32); c.strokeRect(-17, -96 + b, 34, 32);
    c.fillStyle = col; c.fillRect(-11, -84 + b, 8, 2.5); c.fillRect(3, -84 + b, 8, 2.5);
    c.fillRect(-8, -72 + b, 16, 2.5);
    c.strokeStyle = col; c.lineWidth = 6; c.beginPath(); c.moveTo(-22, -56 + b); c.lineTo(-34, -20); c.moveTo(22, -56 + b); c.lineTo(34, -20); c.stroke();
    c.fillStyle = '#e6dcc0'; c.fillRect(-48, -30 + b, 18, 26); c.fillStyle = '#6f5e9a'; for (let i = 0; i < 5; i++) c.fillRect(-45, -26 + b + i * 5, 12, 1.5);
  } else { // raja
    c.fillStyle = '#2a2230'; c.strokeStyle = col; c.lineWidth = 1.5;
    c.beginPath(); c.ellipse(0, -26 + b * 0.5, 34, 26, 0, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = '#d8d0c0'; c.beginPath(); c.arc(0, -66 + b, 19, 0, TAU); c.fill(); c.stroke();
    c.strokeStyle = '#05080d'; c.lineWidth = 2;
    for (let i = 0; i < 12; i++) { const a = (TAU / 12) * i; c.beginPath(); c.moveTo(Math.cos(a) * 15, -66 + b + Math.sin(a) * 15); c.lineTo(Math.cos(a) * 17, -66 + b + Math.sin(a) * 17); c.stroke(); }
    c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, -66 + b); c.lineTo(Math.cos(tt * 0.6) * 11, -66 + b + Math.sin(tt * 0.6) * 11); c.stroke();
    c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -66 + b); c.lineTo(Math.cos(tt * 5) * 14, -66 + b + Math.sin(tt * 5) * 14); c.stroke();
    c.fillStyle = col; c.beginPath(); c.moveTo(-17, -82 + b); c.lineTo(-17, -98 + b); c.lineTo(-8, -90 + b); c.lineTo(0, -102 + b); c.lineTo(8, -90 + b); c.lineTo(17, -98 + b); c.lineTo(17, -82 + b); c.closePath(); c.fill();
    c.fillStyle = col; c.font = 'bold 15px "Chakra Petch", sans-serif'; c.textAlign = 'center';
    c.globalAlpha = 0.5 + Math.sin(tt * 3) * 0.4; c.fillText('Z z z', 34, -88 + b); c.globalAlpha = 1;
  }
};

const burst = (c, x, y, p, col) => {
  for (let i = 0; i < 26; i++) {
    const a = rnd(i + 3) * TAU; const v = 70 + rnd(i + 40) * 190;
    const px = x + Math.cos(a) * v * p; const py = y + Math.sin(a) * v * p + 160 * p * p;
    c.globalAlpha = (1 - p) * 0.95; c.fillStyle = i % 3 ? col : SIL;
    const s2 = 6 * (1 - p) + 1; c.fillRect(px, py, s2 * (1 + (i % 3)), s2);
  }
  c.globalAlpha = 1;
};

const label = (c, txt, x, y, size, col, a = 1) => {
  c.save(); c.globalAlpha = a; c.fillStyle = col; c.font = `${size}px Anton, Impact, sans-serif`; c.textAlign = 'center'; c.fillText(txt, x, y); c.restore();
};

/* hero + villain duel overlay, drawn on top of the scene content */
export const drawCast = (c, tt, lang = 'en', ground = 548) => {
  const SC = 2.35;
  let hx = 170; let run = 0; let slash = -1; let dir = 1; let shake = 0;
  const f = FIGHTS.find((x) => tt >= x.enter && tt <= x.hit + 3.2);
  const vx0 = 1070;
  if (f) {
    const vcol = VILLAINS[f.v].col;
    const inT = ease(seg(tt, f.enter, f.enter + 1.4));
    const vx = vx0 + (1 - inT) * 340;
    const dashA = seg(tt, f.hit - 1.05, f.hit);
    const back = seg(tt, f.hit + 0.5, f.hit + 2.0);
    const target = vx0 - 150;
    if (tt < f.hit) { hx = 170 + (target - 170) * dashA * dashA; run = dashA > 0 ? 1 : 0; } else { hx = target + (170 - target) * ease(back); run = back > 0 && back < 1 ? 1 : 0; dir = back > 0 && back < 1 ? -1 : 1; }
    if (tt >= f.hit && tt < f.hit + 0.5) slash = seg(tt, f.hit - 0.05, f.hit + 0.45);
    const dt = tt - f.hit;
    shake = dt >= 0 && dt < 0.45 ? (1 - dt / 0.45) * 7 : 0;
    c.save();
    if (shake) c.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    // villain
    if (dt < 0.1) {
      const hurt = dt >= 0 ? 1 : 0;
      c.save(); c.translate(vx + (hurt ? 14 : 0), ground); c.scale(SC * -1, SC);
      c.globalAlpha = 1; drawVillain(c, f.v, tt, hurt); c.restore();
      c.save(); c.globalAlpha = clamp(inT * 1.2) * (1 - clamp(dt * 10));
      const nm = VILLAINS[f.v].name[lang] || VILLAINS[f.v].name.en;
      const tg = VILLAINS[f.v].tag[lang] || VILLAINS[f.v].tag.en;
      c.fillStyle = 'rgba(5,8,12,.78)'; c.strokeStyle = vcol; c.lineWidth = 1.5;
      c.font = '28px Anton, Impact, sans-serif'; const w2 = Math.max(c.measureText(nm).width, 190) + 36;
      c.beginPath(); c.rect(vx - w2 / 2, ground - 300, w2, 62); c.fill(); c.stroke();
      c.fillStyle = vcol; c.textAlign = 'center'; c.font = '13px "Chakra Petch", sans-serif'; c.fillText(`${VILLAIN_WORD[lang] || 'VILLAIN'} · ${tg}`, vx, ground - 280);
      c.fillStyle = SIL; c.font = '28px Anton, Impact, sans-serif'; c.fillText(nm, vx, ground - 250);
      c.restore();
    } else if (dt < 1.6) {
      const p = clamp((dt - 0.1) / 1.4);
      burst(c, vx0, ground - 90, p, vcol);
    }
    if (dt >= -0.05 && dt < 0.18) { c.fillStyle = `rgba(255,255,255,${0.55 * (1 - (dt + 0.05) / 0.23)})`; c.fillRect(0, 0, 1280, 720); }
    if (dt > 0.9 && dt < 3.2) {
      const a = Math.min(seg(dt, 0.9, 1.2), 1 - seg(dt, 2.6, 3.2));
      c.save(); c.translate(vx0, ground - 140); c.rotate(-0.12); label(c, DEFEATED[lang] || 'DEFEATED!', 0, 0, 54, SIL, a); c.restore();
    }
    c.restore();
  }
  // ground line
  c.save(); c.globalAlpha = 0.5; c.strokeStyle = 'rgba(142,202,230,.35)'; c.lineWidth = 1.2;
  c.beginPath(); c.moveTo(0, ground + 2); c.lineTo(1280, ground + 2); c.stroke(); c.restore();
  drawHero(c, hx, ground, SC, { run, slash, tt, dir, lean: run && dir === 1 ? 0.12 : 0 });
};

/* "rogues' gallery" of defeated villains for the stats scene */
export const drawGallery = (c, local, lang = 'en') => {
  ORDER.forEach((k, i) => {
    const t0 = GAL0 - 104 + i * GAL_STEP;
    const p = ease(seg(local, t0, t0 + 0.5));
    if (p <= 0) return;
    const x = 200 + i * 220; const y = 520;
    c.save(); c.translate(x, y); c.globalAlpha = p * 0.5; c.scale(0.75, 0.75); c.rotate((1 - p) * 0.4);
    drawVillain(c, k, 2 + i, 1); c.restore();
    c.save(); c.strokeStyle = SIL; c.lineWidth = 4; c.globalAlpha = p * 0.9; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 34, y - 78); c.lineTo(x - 34 + 68 * p, y - 78 + 72 * p); c.moveTo(x + 34, y - 78); c.lineTo(x + 34 - 68 * p, y - 78 + 72 * p); c.stroke(); c.restore();
    label(c, VILLAINS[k].name[lang] || VILLAINS[k].name.en, x, y - 92, 18, VILLAINS[k].col, p);
  });
};
