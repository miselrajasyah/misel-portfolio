import { safeStore } from './util.js';
import { createMusic } from './music.js';

let ctx = null;
let master = null;
let sfxBus = null;
let musicGain = null;
let music = null;
let unlocked = false;
let sfxMuted = safeStore.get('mr-muted') === '1';
let musicWanted = safeStore.get('mr-music') !== '0';
let playing = false;
let timer = null;
let nextBar = 0;
let barIdx = 0;
const activeBars = [];
const muteListeners = new Set();
const musicListeners = new Set();
const unlockListeners = new Set();

const build = () => {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.ratio.value = 4;
  master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(comp).connect(ctx.destination);
  sfxBus = ctx.createGain();
  sfxBus.gain.value = 1;
  sfxBus.connect(master);
  musicGain = ctx.createGain();
  musicGain.gain.value = 0;
  musicGain.connect(master);
  music = createMusic(ctx, musicGain);
  return ctx;
};

const ensure = () => {
  if (!unlocked) return null;
  const c = build();
  if (c && c.state === 'suspended') c.resume();
  return c;
};

['pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.addEventListener(ev, () => {
  if (unlocked) return;
  unlocked = true;
  unlockListeners.forEach((fn) => fn());
  if (musicWanted) startMusic();
}, { capture: true, once: false }));

const emitMusic = () => musicListeners.forEach((fn) => fn(isMusicOn()));

const pump = () => {
  if (!ctx || !playing) return;
  while (nextBar < ctx.currentTime + 1.2) {
    const bar = music.scheduleBar(barIdx, nextBar);
    activeBars.push({ node: bar, end: nextBar + music.bar + 3 });
    nextBar += music.bar;
    barIdx += 1;
  }
  const now = ctx.currentTime;
  while (activeBars.length && activeBars[0].end < now) {
    try { activeBars.shift().node.disconnect(); } catch { void 0; }
  }
};

function startMusic() {
  const c = ensure();
  if (!c || playing) return;
  playing = true;
  nextBar = c.currentTime + 0.15;
  barIdx = 0;
  musicGain.gain.cancelScheduledValues(c.currentTime);
  musicGain.gain.setValueAtTime(Math.max(musicGain.gain.value, 0.0001), c.currentTime);
  musicGain.gain.linearRampToValueAtTime(0.5, c.currentTime + 3.2);
  pump();
  timer = setInterval(pump, 250);
  emitMusic();
}

function stopMusic() {
  if (!ctx || !playing) return;
  playing = false;
  clearInterval(timer);
  timer = null;
  const t = ctx.currentTime;
  musicGain.gain.cancelScheduledValues(t);
  musicGain.gain.setValueAtTime(musicGain.gain.value, t);
  musicGain.gain.linearRampToValueAtTime(0.0001, t + 0.7);
  const bars = activeBars.splice(0);
  setTimeout(() => bars.forEach((b) => { try { b.node.disconnect(); } catch { void 0; } }), 900);
  emitMusic();
}

const tone = (freq, dur, type = 'square', vol = 0.04, slideTo = null, delay = 0) => {
  const c = ensure();
  if (!c || sfxMuted) return;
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
  const c = ensure();
  if (!c || sfxMuted) return;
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
  signal() { tone(70, 1.1, 'sawtooth', 0.04, 180); noise(0.9, 0.03, 300, 1500); },
  page() { noise(0.22, 0.04, 3000, 500); },
  talk() { tone(300 + Math.random() * 120, 0.04, 'square', 0.015); },
  glide() { noise(0.9, 0.07, 400, 3200); tone(90, 0.9, 'sawtooth', 0.035, 36); tone(520, 0.5, 'triangle', 0.012, 130, 0.15); },
  bloom() { tone(520, 0.12, 'triangle', 0.02, 880); },
  decrypt() { tone(900 + Math.random() * 1600, 0.03, 'square', 0.012); }
};

export const isMuted = () => sfxMuted;
export const setMuted = (v) => {
  sfxMuted = v;
  safeStore.set('mr-muted', v ? '1' : '0');
  muteListeners.forEach((fn) => fn(sfxMuted));
  if (!v) sfx.click();
};
export const onMuteChange = (fn) => muteListeners.add(fn);

export const isMusicOn = () => playing || (musicWanted && !unlocked);
export const setMusic = (v) => {
  musicWanted = v;
  safeStore.set('mr-music', v ? '1' : '0');
  if (v) { if (unlocked) startMusic(); else emitMusic(); } else stopMusic();
  if (!v) emitMusic();
};
export const onMusicChange = (fn) => musicListeners.add(fn);
export const onUnlock = (fn) => unlockListeners.add(fn);

document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  if (document.hidden) { if (playing) ctx.suspend(); } else if (unlocked) ctx.resume();
});

export const audio = () => {
  const c = ensure();
  return c ? { ctx: c, dest: master } : null;
};

export const duckMusic = (on) => {
  if (!ctx || !musicGain) return;
  const t = ctx.currentTime;
  musicGain.gain.cancelScheduledValues(t);
  musicGain.gain.setValueAtTime(Math.max(musicGain.gain.value, 0.0001), t);
  musicGain.gain.linearRampToValueAtTime(on ? 0.06 : (playing ? 0.5 : 0.0001), t + 0.8);
};
