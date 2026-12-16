const BPM = 84;
const BEAT = 60 / BPM;
const BAR = BEAT * 4;
const EIGHTH = BEAT / 2;

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

const PROG = [
  { root: 38, third: 41, fifth: 45 },
  { root: 38, third: 41, fifth: 45 },
  { root: 34, third: 38, fifth: 41 },
  { root: 34, third: 38, fifth: 41 },
  { root: 31, third: 34, fifth: 38 },
  { root: 31, third: 34, fifth: 38 },
  { root: 33, third: 37, fifth: 40 },
  { root: 33, third: 36, fifth: 40 }
];

const OSTINATO = [0, 0, 3, 0, 0, 3, 7, 3];
const ACCENT = [1, 0.5, 0.7, 0.5, 0.9, 0.5, 0.75, 0.55];

export const createMusic = (ctx, dest) => {
  const bus = ctx.createGain();
  bus.gain.value = 1;
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 7000;
  const dry = ctx.createGain();
  dry.gain.value = 0.82;
  const wet = ctx.createGain();
  wet.gain.value = 0.32;
  const len = Math.floor(ctx.sampleRate * 3.2);
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  const verb = ctx.createConvolver();
  verb.buffer = ir;
  bus.connect(lowpass);
  lowpass.connect(dry).connect(dest);
  lowpass.connect(verb).connect(wet).connect(dest);

  const noiseBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 1.5), ctx.sampleRate);
  const nd = noiseBuf.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

  const voice = (out, type, freq, t, dur, vol, opts = {}) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (opts.detune) o.detune.value = opts.detune;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    const c0 = opts.cut0 || 900;
    f.frequency.setValueAtTime(c0, t);
    if (opts.cut1) f.frequency.linearRampToValueAtTime(opts.cut1, t + dur);
    f.Q.value = opts.q || 0.7;
    const g = ctx.createGain();
    const a = opts.attack || 0.012;
    const rel = opts.release || 0.18;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + a);
    g.gain.setValueAtTime(vol, Math.max(t + a, t + dur - rel));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g).connect(out);
    o.start(t);
    o.stop(t + dur + 0.05);
    return o;
  };

  const timpani = (out, t, vol) => {
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(118, t);
    o.frequency.exponentialRampToValueAtTime(52, t + 0.35);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 1.5);
    const n = ctx.createBufferSource();
    n.buffer = noiseBuf;
    const nf = ctx.createBiquadFilter();
    nf.type = 'lowpass';
    nf.frequency.value = 520;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(vol * 0.55, t);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    n.connect(nf).connect(ng).connect(out);
    n.start(t);
    n.stop(t + 0.3);
  };

  const tick = (out, t, vol) => {
    const n = ctx.createBufferSource();
    n.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 6200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
    n.connect(f).connect(g).connect(out);
    n.start(t, Math.random());
    n.stop(t + 0.06);
  };

  const scheduleBar = (index, t, energy = 1) => {
    const chord = PROG[index % PROG.length];
    const phase = index % PROG.length;
    const swell = 0.55 + 0.45 * (phase / (PROG.length - 1));
    const out = ctx.createGain();
    out.gain.value = 1;
    out.connect(bus);

    for (let i = 0; i < 8; i++) {
      const when = t + i * EIGHTH;
      const note = chord.root + 12 + OSTINATO[i];
      const v = 0.085 * ACCENT[i] * (0.7 + 0.3 * swell) * (0.45 + 0.55 * energy);
      voice(out, 'sawtooth', midi(note), when, EIGHTH * 0.92, v, { cut0: 520 + 900 * swell, cut1: 260, q: 1.1, release: 0.1 });
      voice(out, 'triangle', midi(note - 12), when, EIGHTH * 0.95, v * 0.9, { cut0: 400, release: 0.1 });
    }

    const padDur = BAR * 2;
    if (index % 2 === 0) {
      [chord.root + 12, chord.fifth + 12, chord.root + 24].forEach((n, k) => {
        [-9, 9].forEach((d) => voice(out, 'sawtooth', midi(n), t, padDur + 0.5, 0.026 + 0.01 * swell - k * 0.003, { detune: d, cut0: 300, cut1: 900 + 700 * swell, attack: 1.1, release: 1.2, q: 0.5 }));
      });
      voice(out, 'sine', midi(chord.root - 12), t, padDur + 0.3, 0.14, { attack: 0.5, release: 0.8, cut0: 220 });
    }

    if (energy > 0.45) timpani(out, t, (0.32 * swell + 0.12) * energy);
    if (energy > 0.55 && phase % 2 === 1) timpani(out, t + BEAT * 2, 0.2 * energy);
    if (energy > 0.8 && phase === 7) {
      for (let i = 0; i < 4; i++) timpani(out, t + BEAT * 2 + i * EIGHTH * 1.0, 0.1 + i * 0.04);
    }

    if (phase >= 3 && energy > 0.5) {
      const hi = chord.third + 36;
      voice(out, 'sawtooth', midi(hi), t + BEAT * 0.5, BAR * 0.95, 0.012 + 0.008 * swell, { cut0: 1800, cut1: 3200, attack: 1.0, release: 0.9, detune: 6 });
      voice(out, 'sawtooth', midi(hi), t + BEAT * 0.5, BAR * 0.95, 0.01 + 0.007 * swell, { cut0: 1800, cut1: 3200, attack: 1.0, release: 0.9, detune: -6 });
    }

    if (energy > 0.55) for (let i = 0; i < 16; i++) if (i % 2 === 1 || phase > 3) tick(out, t + i * (EIGHTH / 2), 0.012 + 0.008 * swell);
    return out;
  };

  return { scheduleBar, bar: BAR, bus };
};
