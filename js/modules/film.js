import { h, svgIcon, reducedMotion, safeStore } from './util.js';
import { t, L, getLang } from '../i18n/i18n.js';
import { audio, duckMusic } from './sound.js';
import { createMusic } from './music.js';

import { DURATION, SUBS, drawFrame, energyAt, CUES } from './film-scenes.js';

const W = 1280;
const H = 720;
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export { DURATION };

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const LANGCODE = { id: 'id-ID', en: 'en-US', ja: 'ja-JP' };

const makeCueFx = (ctx, bus) => {
  const osc = (type, f0, f1, dur, vol, delay = 0) => { const o = ctx.createOscillator(); const g = ctx.createGain(); const t0 = ctx.currentTime + delay; o.type = type; o.frequency.setValueAtTime(f0, t0); if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t0 + dur); g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); o.connect(g).connect(bus); o.start(t0); o.stop(t0 + dur + 0.02); };
  const noise = (dur, vol, f0, f1, type = 'bandpass') => { const len = Math.floor(ctx.sampleRate * dur); const b = ctx.createBuffer(1, len, ctx.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len); const s = ctx.createBufferSource(); s.buffer = b; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(f0, ctx.currentTime); f.frequency.exponentialRampToValueAtTime(f1, ctx.currentTime + dur); const g = ctx.createGain(); g.gain.value = vol; s.connect(f).connect(g).connect(bus); s.start(); };
  return {
    whoosh: () => noise(0.9, 0.18, 300, 3400),
    hit: () => { osc('sine', 120, 42, 1.4, 0.7); noise(0.4, 0.2, 800, 120); },
    thunder: () => { noise(2.4, 0.5, 220, 50, 'lowpass'); osc('sine', 60, 30, 2, 0.3); },
    key: () => osc('square', 1500 + Math.random() * 900, null, 0.03, 0.05),
    tick: () => osc('square', 2200, null, 0.02, 0.05),
    card: () => noise(0.12, 0.1, 5200, 1800),
    batarang: () => { noise(0.5, 0.16, 2400, 600); osc('triangle', 900, 300, 0.4, 0.05); },
    solve: () => { osc('sine', 1320, 1320, 1.1, 0.16); osc('sine', 1980, 1980, 0.8, 0.07, 0.05); },
    ping: () => { osc('sine', 1320, 1320, 1.1, 0.16); osc('sine', 1980, 1980, 0.8, 0.07); },
    stamp: () => { osc('triangle', 160, 70, 0.22, 0.5); noise(0.12, 0.12, 1200, 300); },
    laugh: () => { for (let i = 0; i < 6; i++) { osc('sawtooth', 520 - i * 38, 380 - i * 30, 0.16, 0.07, i * 0.17); osc('square', 1040 - i * 70, 760 - i * 50, 0.12, 0.025, i * 0.17); } },
    riser: () => { osc('sawtooth', 880, 1760, 5, 0.03); osc('sawtooth', 932, 1864, 5, 0.03); noise(5, 0.05, 400, 5000); },
    coin: () => { for (let i = 0; i < 7; i++) osc('sine', 2400, 2400, 0.5, 0.07, i * 0.45); osc('triangle', 1600, 700, 0.4, 0.1, 3.3); },
    punch: () => { osc('sine', 140, 40, 0.35, 0.8); noise(0.18, 0.28, 1800, 200); },
    rain: () => noise(5, 0.14, 5200, 3600, 'highpass')
  };
};

let active = null;

export const createFilm = ({ autoplay = false } = {}) => {
  const self = {};
  const canvas = h('canvas', { width: W, height: H, role: 'img', 'aria-label': t('film.canvasLabel'), tabindex: '0' });
  const ctx2d = canvas.getContext('2d');
  const sub = h('p', { class: 'film-sub', 'aria-live': 'off' });
  const seek = h('input', { class: 'film-seek', type: 'range', min: '0', max: String(DURATION), step: '0.05', value: '0' });
  const time = h('span', { class: 'film-time' });
  const btn = (cls, onclick) => h('button', { class: `film-btn ${cls}`, type: 'button', onclick });
  const playBtn = btn('film-play', () => toggle());
  const ccBtn = btn('film-cc', () => { cc = !cc; safeStore.set('mr-film-cc', cc ? '1' : '0'); labels(); });
  const voiceBtn = btn('film-voice', () => { voice = !voice; safeStore.set('mr-film-voice', voice ? '1' : '0'); if (!voice) stopSpeech(); labels(); });
  const soundBtn = btn('film-sound', () => { muted = !muted; safeStore.set('mr-film-muted', muted ? '1' : '0'); applyVolume(); labels(); });
  const fsBtn = btn('film-fs', () => toggleFs());
  const big = h('button', { class: 'film-big', type: 'button', onclick: () => { play(); } }, svgIcon('i-play'));
  const stage = h('div', { class: 'film-stage' }, canvas, sub, big);
  const root = h('div', { class: 'film', role: 'group', 'aria-label': t('film.title') }, stage,
    h('div', { class: 'film-ctl' }, playBtn, seek, time, ccBtn, voiceBtn, soundBtn, fsBtn));

  let now = 0;
  let poster = true;
  let playing = false;
  let last = 0;
  let raf = 0;
  let visible = true;
  let cc = safeStore.get('mr-film-cc') !== '0';
  let voice = safeStore.get('mr-film-voice') === '1' && 'speechSynthesis' in window;
  let muted = safeStore.get('mr-film-muted') === '1';
  let aud = null;
  let cueIdx = 0;
  let spokenKey = -1;
  let ducked = false;

  const stopSpeech = () => { if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch { void 0; } } };
  const speak = (s) => {
    if (!voice || muted || !('speechSynthesis' in window)) return;
    const code = LANGCODE[getLang()] || 'en-US';
    const voices = window.speechSynthesis.getVoices();
    const v = voices.find((x) => x.lang.toLowerCase().startsWith(code.slice(0, 2)));
    if (!v && voices.length) return;
    const u = new SpeechSynthesisUtterance(L(s));
    u.lang = code; u.rate = 0.96; u.pitch = 0.8; u.volume = 1;
    if (v) u.voice = v;
    try { window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); } catch { void 0; }
  };
  const applyVolume = () => { if (aud) aud.bus.gain.setTargetAtTime(muted ? 0 : 0.9, aud.ctx.currentTime, 0.05); if (muted) stopSpeech(); };

  const startAudio = () => {
    const a = audio();
    if (!a) return;
    if (aud && aud.ctx !== a.ctx) aud = null;
    if (!aud) {
      const bus = a.ctx.createGain();
      bus.gain.value = muted ? 0 : 0.9;
      bus.connect(a.dest);
      aud = { ctx: a.ctx, bus, music: createMusic(a.ctx, bus), cue: makeCueFx(a.ctx, bus), bars: [], timer: 0, next: 0, offset: 0 };
    }
    aud.offset = aud.ctx.currentTime - now;
    aud.next = Math.ceil(now / aud.music.bar - 0.001);
    cueIdx = CUES.findIndex((c) => c[0] >= now);
    if (cueIdx < 0) cueIdx = CUES.length;
    const pump = () => {
      if (!aud) return;
      while (aud.offset + aud.next * aud.music.bar < aud.ctx.currentTime + 1.4 && aud.next * aud.music.bar < DURATION) {
        const tt = aud.next * aud.music.bar;
        aud.bars.push({ node: aud.music.scheduleBar(aud.next, aud.offset + tt, energyAt(tt)), end: aud.offset + tt + aud.music.bar + 3 });
        aud.next += 1;
      }
      aud.bars = aud.bars.filter((b) => { if (b.end < aud.ctx.currentTime) { try { b.node.disconnect(); } catch { void 0; } return false; } return true; });
    };
    pump();
    aud.timer = setInterval(pump, 250);
    applyVolume();
    duckMusic(true); ducked = true;
  };
  const stopAudio = () => {
    stopSpeech();
    if (aud) {
      clearInterval(aud.timer);
      const bars = aud.bars.splice(0);
      const old = aud;
      old.bus.gain.setTargetAtTime(0, old.ctx.currentTime, 0.05);
      setTimeout(() => { bars.forEach((b) => { try { b.node.disconnect(); } catch { void 0; } }); try { old.bus.disconnect(); } catch { void 0; } }, 400);
      aud = null;
    }
    if (ducked) { duckMusic(false); ducked = false; }
  };

  const currentSub = () => (poster ? null : SUBS.find((x) => now >= x.a && now <= x.b));
  const labels = () => {
    const ended = now >= DURATION - 0.05;
    const pl = playing ? t('film.pause') : (ended ? t('film.replay') : t('film.play'));
    playBtn.replaceChildren(svgIcon(playing ? 'i-pause' : (ended ? 'i-replay' : 'i-play')), h('span', { class: 'film-lab', text: pl }));
    playBtn.setAttribute('aria-label', pl);
    big.hidden = playing;
    big.setAttribute('aria-label', t('film.play'));
    ccBtn.replaceChildren(svgIcon('i-cc'), h('span', { class: 'film-lab', text: t('film.cc') }));
    ccBtn.setAttribute('aria-pressed', cc ? 'true' : 'false'); ccBtn.setAttribute('aria-label', `${t('film.cc')}: ${cc ? t('film.ccHide') : t('film.ccShow')}`); ccBtn.title = ccBtn.getAttribute('aria-label');
    voiceBtn.replaceChildren(svgIcon('i-voice'), h('span', { class: 'film-lab', text: t('film.voice') }));
    voiceBtn.setAttribute('aria-pressed', voice ? 'true' : 'false'); voiceBtn.setAttribute('aria-label', `${t('film.voice')}: ${voice ? t('film.voiceOff') : t('film.voiceOn')}`); voiceBtn.title = voiceBtn.getAttribute('aria-label');
    voiceBtn.disabled = !('speechSynthesis' in window);
    soundBtn.replaceChildren(svgIcon(muted ? 'i-mute' : 'i-sound'), h('span', { class: 'film-lab', text: t('film.sound') }));
    soundBtn.setAttribute('aria-pressed', muted ? 'false' : 'true'); soundBtn.setAttribute('aria-label', `${t('film.sound')}: ${muted ? t('film.soundOn') : t('film.soundOff')}`); soundBtn.title = soundBtn.getAttribute('aria-label');
    fsBtn.replaceChildren(svgIcon('i-expand'), h('span', { class: 'film-lab', text: t('film.fullscreen') }));
    fsBtn.setAttribute('aria-label', t('film.fullscreen')); fsBtn.title = t('film.fullscreen');
    seek.setAttribute('aria-label', t('film.progress'));
    seek.setAttribute('aria-valuetext', `${fmt(now)} / ${fmt(DURATION)}`);
    canvas.setAttribute('aria-label', t('film.canvasLabel'));
    root.setAttribute('aria-label', t('film.title'));
    sub.hidden = !cc;
  };
  const paint = () => {
    drawFrame(ctx2d, poster ? 111 : now);
    seek.value = String(now);
    seek.style.setProperty('--v', `${((now / DURATION) * 100).toFixed(2)}%`);
    time.textContent = `${fmt(now)} / ${fmt(DURATION)}`;
    const s = currentSub();
    const text = s ? L(s) : '';
    if (sub.textContent !== text) sub.textContent = text;
    if (playing && s) { const key = SUBS.indexOf(s); if (key !== spokenKey) { spokenKey = key; speak(s); } }
    if (aud && playing) {
      while (cueIdx < CUES.length && CUES[cueIdx][0] <= now) { const [ct, name] = CUES[cueIdx]; cueIdx += 1; if (now - ct < 0.4 && aud.cue[name]) aud.cue[name](); }
    }
  };
  const loop = (ts) => {
    raf = 0;
    if (!root.isConnected) { playing = false; stopAudio(); return; }
    if (playing && visible && !document.hidden) {
      now += Math.min(0.1, (ts - last) / 1000);
      if (now >= DURATION) { now = DURATION; playing = false; stopAudio(); labels(); }
      paint();
    }
    last = ts;
    if (playing) raf = requestAnimationFrame(loop);
  };
  function play() {
    if (active && active !== self && active.isPlaying()) active.pause();
    active = self;
    if (now >= DURATION - 0.05) now = 0;
    poster = false;
    playing = true;
    spokenKey = -1;
    last = performance.now();
    startAudio();
    labels();
    paint();
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function pause() { playing = false; stopAudio(); labels(); }
  function toggle() { if (playing) pause(); else play(); }
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  function toggleFs() {
    if (fsEl()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    const req = root.requestFullscreen || root.webkitRequestFullscreen;
    if (req) { const p = req.call(root); if (p && p.catch) p.catch(() => root.classList.toggle('is-pseudo-fs')); } else root.classList.toggle('is-pseudo-fs');
  }
  const onFs = () => root.classList.toggle('is-fs', fsEl() === root);
  document.addEventListener('fullscreenchange', onFs);
  document.addEventListener('webkitfullscreenchange', onFs);

  canvas.addEventListener('click', toggle);
  canvas.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } });
  seek.addEventListener('input', () => { now = Number(seek.value); poster = false; spokenKey = -1; stopSpeech(); if (playing) { stopAudio(); startAudio(); } paint(); labels(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });
  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (!visible && playing && !fsEl()) pause(); });
  requestAnimationFrame(() => { if (root.isConnected) io.observe(root); });
  const onLang = () => { if (!root.isConnected) { document.removeEventListener('langchange', onLang); io.disconnect(); return; } labels(); paint(); };
  document.addEventListener('langchange', onLang);
  if ('speechSynthesis' in window) window.speechSynthesis.getVoices();

  paint();
  labels();
  if (autoplay && !reducedMotion()) play();
  return Object.assign(self, { el: root, play, pause, fullscreen: toggleFs, isPlaying: () => playing, seekTo: (s) => { now = clamp(s, 0, DURATION); poster = false; paint(); labels(); } });
};
