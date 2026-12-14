import { safeStore } from './util.js';

/*
  Web Audio synthesiser: SFX + an original cinematic score (no audio files).
  Style: dark, brooding orchestral pulse in the spirit of modern superhero scores:
  low-string eighth-note ostinato, swelling brass chords, sub hits, war-drum thumps,
  rising tension risers. The composition is original (D minor, 8-bar loop, 76 bpm).
  Browsers block audio until the first user gesture, so playback is "armed" and
  starts on the first pointer / key / touch interaction.
*/

let ctx = null;
let master = null;
let sfxBus = null;
let musicBus = null;
let reverb = null;
let sfxOn = safeStore.get('mr-sfx') !== '0';
let musicOn = safeStore.get('mr-music') !== '0';
let unlocked = false;
let playing = false;
let intensity = 0.2;
const listeners = new Set();

const notify = () => listeners.forEach((fn) => fn({ sfx: sfxOn, music: musicOn, unlocked, playing }));

const build = () => {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.9;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -20;
  comp.knee.value = 24;
  comp.ratio.value = 5;
  comp.attack.value = 0.01;
  comp.release.value = 0.28;
  master.connect(comp).connect(ctx.destination);
  sfxBus = ctx.createGain();
  sfxBus.gain.value = 1;
  sfxBus.connect(master);
  musicBus = ctx.createGain();
  musicBus.gain.value = 0.0001;
  musicBus.connect(master);
  // generated hall reverb (decaying noise impulse)
  const len = Math.floor(ctx.sampleRate * 3.2);
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  reverb = ctx.createConvolver();
  reverb.buffer = ir;
  const rvGain = ctx.createGain();
  rvGain.gain.value = 0.55;
  reverb.connect(rvGain).connect(musicBus);
  return ctx;
};

const ready = () => {
  if (!unlocked) return null;
  const c = build();
  if (c && c.state === 'suspended') c.resume();
  return c;
};

/* ---------- SFX ---------- */
const tone = (freq, dur, type = 'square', vol = 0.04, slideTo = null, delay = 0) => {
  if (!sfxOn) return;
  const c = ready();
  if (!c) return;
  const t0 = c.currentTime + delay;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(sfxBus);
  o.start(t0);
  o.stop(t0 + dur + 0.02);
};

const noise = (dur = 0.25, vol = 0.05, from = 1800, to = 300) => {
  if (!sfxOn) return;
  const c = ready();
  if (!c) return;
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.setValueAtTime(from, c.currentTime);
  f.frequency.exponentialRampToValueAtTime(to, c.currentTime + dur);
  const g = c.createGain();
  g.gain.value = vol;
  src.connect(f).connect(g).connect(sfxBus);
  src.start();
};

export const sfx = {
  click() { tone(1180, 0.05, 'square', 0.03); tone(1760, 0.04, 'square', 0.02, null, 0.045); },
  hover() { tone(820, 0.03, 'triangle', 0.012); },
  open() { noise(0.3, 0.05, 600, 2400); tone(220, 0.2, 'sawtooth', 0.025, 440); },
  close() { noise(0.25, 0.04, 2200, 400); },
  signal() { tone(70, 1.1, 'sawtooth', 0.045, 180); noise(0.9, 0.03, 300, 1500); },
  page() { noise(0.22, 0.045, 3000, 500); },
  whoosh() { noise(0.9, 0.07, 350, 3600); tone(90, 0.8, 'sawtooth', 0.03, 40); },
  land() { tone(90, 0.5, 'sine', 0.12, 32); noise(0.35, 0.06, 900, 120); },
  dash() { noise(0.7, 0.08, 500, 4200); tone(180, 0.6, 'sawtooth', 0.03, 640); },
  slash() { noise(0.28, 0.12, 6000, 1400); tone(1500, 0.18, 'sawtooth', 0.04, 380); tone(2400, 0.1, 'square', 0.02, 900, 0.03); },
  impact() { tone(120, 0.5, 'sine', 0.2, 28); noise(0.45, 0.14, 1800, 90); tone(60, 0.7, 'sawtooth', 0.05, 25); },
  defeat() { [880, 660, 520, 390, 260].forEach((f, i) => tone(f, 0.16, 'square', 0.035, f * 0.6, i * 0.07)); noise(0.9, 0.08, 4000, 200); },
  stamp() { tone(150, 0.18, 'square', 0.07, 60); noise(0.12, 0.08, 2600, 600); tone(1320, 0.12, 'triangle', 0.03, null, 0.1); },
  growl(k) {
    if (k === 'bug') { for (let i = 0; i < 7; i++) tone(300 + Math.random() * 1200, 0.05, 'square', 0.03, null, i * 0.05); noise(0.35, 0.05, 3000, 900);
    } else if (k === 'bosan') { tone(190, 1.1, 'sawtooth', 0.04, 95); noise(0.9, 0.025, 500, 200);
    } else if (k === 'panik') { for (let i = 0; i < 8; i++) tone(620 + (i % 2) * 140, 0.07, 'triangle', 0.035, null, i * 0.07);
    } else if (k === 'hafalan') { for (let i = 0; i < 4; i++) tone(110, 0.16, 'square', 0.04, null, i * 0.2);
    } else { tone(70, 1.3, 'sawtooth', 0.06, 40); tone(72, 1.3, 'sawtooth', 0.04, 41); }
  },
  talk() { tone(300 + Math.random() * 120, 0.04, 'square', 0.018); }
};

/* ---------- Score ---------- */
const BPM = 76;
const BEAT = 60 / BPM;
const STEP = BEAT / 4; // 16th
const BARS = 8;
const TOTAL = BARS * 16;
const hz = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

// roots (midi) per bar: D2 D2 Bb1 Bb1 G1 G1 A1 A1  (D minor: i - VI - iv - V)
const ROOTS = [38, 38, 34, 34, 31, 31, 33, 33];
// chord colour above the root (semitones): minor / major / minor / major-ish tension
const CHORDS = [[0, 7, 12, 15], [0, 7, 12, 15], [0, 7, 12, 16], [0, 7, 12, 16], [0, 7, 12, 15], [0, 7, 12, 14], [0, 7, 12, 16], [0, 5, 12, 16]];
// 16th-step accent pattern for the string ostinato: value is scale offset (semitones above root), null = rest
const OSTI = [0, null, 0, null, 7, null, 0, null, 12, null, 7, null, 0, null, 3, 0];

let nextTime = 0;
let stepIdx = 0;
let timer = null;

const voice = (type, freq, t0, dur, vol, cutoff, attack = 0.01, release = 0.1, detune = 0, send = 0.25) => {
  const o = ctx.createOscillator();
  const f = ctx.createBiquadFilter();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  o.detune.value = detune;
  f.type = 'lowpass';
  f.frequency.setValueAtTime(cutoff, t0);
  f.Q.value = 0.8;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + attack);
  g.gain.setValueAtTime(vol, t0 + Math.max(attack, dur - release));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(f).connect(g);
  g.connect(musicBus);
  if (send > 0 && reverb) { const s = ctx.createGain(); s.gain.value = send; g.connect(s).connect(reverb); }
  o.start(t0);
  o.stop(t0 + dur + 0.05);
};

const thump = (t0, vol = 0.5, low = 62) => {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(low * 2.4, t0);
  o.frequency.exponentialRampToValueAtTime(low * 0.6, t0 + 0.38);
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.55);
  o.connect(g);
  g.connect(musicBus);
  if (reverb) { const s = ctx.createGain(); s.gain.value = 0.4; g.connect(s).connect(reverb); }
  o.start(t0);
  o.stop(t0 + 0.6);
  // skin slap
  const len = Math.floor(ctx.sampleRate * 0.08);
  const nb = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = nb.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = ctx.createBufferSource();
  src.buffer = nb;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 380;
  const ng = ctx.createGain();
  ng.gain.value = vol * 0.35;
  src.connect(bp).connect(ng).connect(musicBus);
  src.start(t0);
};

const riser = (t0, dur) => {
  const len = Math.floor(ctx.sampleRate * dur);
  const nb = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = nb.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = nb;
  const f = ctx.createBiquadFilter();
  f.type = 'bandpass';
  f.Q.value = 3;
  f.frequency.setValueAtTime(260, t0);
  f.frequency.exponentialRampToValueAtTime(5200, t0 + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.1 + intensity * 0.1, t0 + dur * 0.97);
  g.gain.linearRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f).connect(g).connect(musicBus);
  const g2 = ctx.createGain();
  g2.gain.value = 0.5;
  g.connect(g2).connect(reverb);
  src.start(t0);
};

const LEAD = [
  [[0, 62, 6], [8, 65, 4], [12, 69, 4]], [[0, 70, 8], [8, 69, 4], [12, 65, 4]],
  [[0, 67, 6], [8, 70, 4], [12, 74, 4]], [[0, 72, 8], [8, 70, 4], [12, 67, 4]],
  [[0, 67, 6], [8, 70, 4], [12, 72, 4]], [[0, 74, 8], [8, 72, 4], [12, 70, 4]],
  [[0, 73, 6], [8, 76, 4], [12, 74, 4]], [[0, 69, 12], [12, 73, 2], [14, 74, 2]]
];

const playStep = (s, t0) => {
  const bar = Math.floor(s / 16);
  const st = s % 16;
  const root = ROOTS[bar];
  const chord = CHORDS[bar];
  const it = intensity;

  // 1. string ostinato (cello/bass synth): driving eighth/sixteenth pulse
  const o = OSTI[st];
  if (o !== null && o !== undefined) {
    const acc = st === 0 ? 1.15 : st % 4 === 0 ? 1 : 0.78;
    const f = hz(root + 12 + o);
    const cut = 520 + it * 1900 + (st % 4 === 0 ? 500 : 0);
    voice('sawtooth', f, t0, STEP * 1.7, 0.085 * acc, cut, 0.008, STEP * 1.2, -6, 0.22);
    voice('sawtooth', f, t0, STEP * 1.7, 0.07 * acc, cut, 0.008, STEP * 1.2, 7, 0.22);
    if (it > 0.45) voice('square', f * 2, t0, STEP * 1.1, 0.02 * acc, cut * 1.2, 0.005, STEP, 0, 0.15);
  }

  // 2. sustained brass / string chord swell on the first step of every second bar
  if (st === 0 && bar % 2 === 0) {
    const dur = BEAT * 8.4;
    chord.forEach((n, i) => {
      const f = hz(root + 24 + n);
      voice('sawtooth', f, t0, dur, 0.026 + it * 0.016, 480 + it * 900, BEAT * 3.2, BEAT * 3.4, (i - 1.5) * 5, 0.5);
    });
    // brass bloom on the fifth, delayed for a "rising horn" feel
    voice('sawtooth', hz(root + 12 + 7), t0 + BEAT * 4, BEAT * 3.8, 0.045 + it * 0.03, 900 + it * 1200, BEAT * 1.4, BEAT * 1.6, 0, 0.55);
    voice('square', hz(root + 12), t0 + BEAT * 4, BEAT * 3.8, 0.018 + it * 0.015, 700, BEAT * 1.4, BEAT * 1.6, 3, 0.55);
  }

  // 3. sub bass + drum hits
  if (st === 0) {
    voice('sine', hz(root), t0, BEAT * 3.6, 0.3, 200, 0.02, BEAT * 1.4, 0, 0.1);
    thump(t0, bar % 4 === 0 ? 0.62 : 0.46, 58);
  }
  if (st === 8) { thump(t0, 0.3 + it * 0.18, 52); }
  if (st === 12 && bar % 2 === 1) { thump(t0, 0.22 + it * 0.2, 70); }

  // 4. ticking hi-frequency pulse (strings col legno feel), denser with intensity
  if (it > 0.3 && st % 2 === 1) {
    voice('square', hz(root + 48 + (st % 4 === 1 ? 0 : 7)), t0, STEP * 0.35, 0.012 + it * 0.012, 3200, 0.002, STEP * 0.3, 0, 0.1);
  }

  // 4b. heroic brass theme (original motif, D minor)
  LEAD[bar].forEach(([at, note, len]) => {
    if (at !== st) return;
    const d = STEP * len;
    voice('sawtooth', hz(note), t0, d, 0.03 + it * 0.04, 1300 + it * 1700, 0.05, d * 0.45, -5, 0.5);
    voice('square', hz(note), t0, d, 0.014 + it * 0.014, 1000 + it * 900, 0.05, d * 0.45, 6, 0.5);
    voice('sawtooth', hz(note - 12), t0, d, 0.025, 700, 0.06, d * 0.5, 0, 0.3);
  });

  // 5. riser into the loop point
  if (bar === 7 && st === 0) riser(t0, BEAT * 8);
  // leading-tone sting
  if (bar === 7 && st === 12) voice('sawtooth', hz(root + 25), t0, BEAT * 1.6, 0.05, 1500, 0.02, BEAT, 0, 0.5);
};

const scheduler = () => {
  if (!ctx || !playing) return;
  while (nextTime < ctx.currentTime + 0.25) {
    playStep(stepIdx, nextTime);
    nextTime += STEP;
    stepIdx = (stepIdx + 1) % TOTAL;
  }
};

const startMusic = () => {
  const c = ready();
  if (!c || playing || !musicOn) return;
  playing = true;
  nextTime = c.currentTime + 0.12;
  stepIdx = 0;
  musicBus.gain.cancelScheduledValues(c.currentTime);
  musicBus.gain.setValueAtTime(Math.max(0.0001, musicBus.gain.value), c.currentTime);
  musicBus.gain.exponentialRampToValueAtTime(0.5, c.currentTime + 3.2);
  timer = setInterval(scheduler, 40);
  scheduler();
  notify();
};

const stopMusic = () => {
  if (!ctx || !playing) return;
  playing = false;
  clearInterval(timer);
  timer = null;
  const t = ctx.currentTime;
  musicBus.gain.cancelScheduledValues(t);
  musicBus.gain.setValueAtTime(Math.max(0.0001, musicBus.gain.value), t);
  musicBus.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
  notify();
};

const unlock = () => {
  if (unlocked) return;
  unlocked = true;
  if (musicOn) startMusic();
  notify();
};
['pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.addEventListener(ev, unlock, { once: true, capture: true }));

document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend();
  else if (unlocked && (musicOn || sfxOn)) ctx.resume();
});

/* ---------- Public API ---------- */
export const isMuted = () => !sfxOn; // sound effects
export const setMuted = (v) => {
  sfxOn = !v;
  safeStore.set('mr-sfx', sfxOn ? '1' : '0');
  notify();
  if (sfxOn) sfx.click();
};
export const isMusicOn = () => musicOn;
export const setMusic = (on) => {
  musicOn = Boolean(on);
  safeStore.set('mr-music', musicOn ? '1' : '0');
  if (musicOn) { if (unlocked) startMusic(); } else stopMusic();
  notify();
};
export const isUnlocked = () => unlocked;
export const isPlaying = () => playing;
export const onMuteChange = (fn) => listeners.add(fn);
export const onAudioChange = onMuteChange;
export const setIntensity = (v) => {
  intensity = Math.min(1, Math.max(0, v));
  if (musicBus && playing) {
    // subtle master swell with scroll depth
    musicBus.gain.setTargetAtTime(0.42 + intensity * 0.2, ctx.currentTime, 0.6);
  }
};
