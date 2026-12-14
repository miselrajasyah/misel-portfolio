import { h, svgIcon } from './util.js';
import { t, getLang } from '../i18n/i18n.js';
import { site } from '../data/site.js';
import { sfx, isMusicOn, setMusic, isMuted, setMuted, onAudioChange, setIntensity } from './sound.js';
import { drawCast, drawHero, drawGallery, CAST_EVENTS } from './cast.js';
import { missions } from '../data/missions.js';
import { awards, publications, copyrights } from '../data/archive.js';

/*
  Interactive profile motion-graphic (HTML5 Canvas, requestAnimationFrame = display refresh, 60 fps).
  Used whenever the local profile video file is missing, so a black empty player never appears.
  Story: maths classroom -> VR / AI coding -> global research -> impact -> next level of learning.
*/
const W = 1280;
const H = 720;
const DUR = 120;
const C = { obs: '#05070a', slate: '#0d131d', gr: '#121924', gr2: '#202b3c', ice: '#64a6bd', ice2: '#8ecae6', sil: '#dce7f2', amb: '#c89d54', mut: '#93a4b8' };
const BAT = new Path2D('M50 24 L54 11 L58 26 L63 31 L88 21 L99 41 L88 44 L95 63 L82 56 L80 77 L68 60 L60 68 L50 62 L40 68 L32 60 L20 77 L18 56 L5 63 L12 44 L1 41 L12 21 L37 31 L42 26 L46 11Z');

const SUBS = [
  [0.8, 8.4, { id: 'Misel Rajasyah Hadi Putra. Mahasiswa Pendidikan Matematika UNESA, pengembang EdTech, dan pembuat game.', en: 'Misel Rajasyah Hadi Putra. Mathematics Education student at UNESA, EdTech developer, and game builder.', ja: 'Misel Rajasyah Hadi Putra。UNESAで数学教育を学ぶ学生、EdTech開発者、ゲームビルダーです。' }],
  [9.6, 15.4, { id: 'Semua bermula di kelas matematika: fungsi kuadrat, pola, dan keyakinan bahwa setiap siswa bisa mengerti.', en: 'It starts in the maths classroom: quadratic functions, patterns, and the belief that every student can understand.', ja: 'すべては数学の教室から。二次関数、パターン、そして誰もが理解できるという信念です。' }],
  [15.8, 21.6, { id: 'Sejak 2022 saya mengajar lewat Alioth Academy dan Rubik Cheng, membimbing lebih dari tujuh puluh siswa.', en: 'Since 2022 I have taught through Alioth Academy and Rubik Cheng, coaching more than seventy students.', ja: '2022年からAlioth AcademyとRubik Chengで、70人以上の生徒を指導しています。' }],
  [22.8, 30.6, { id: 'Sebelum mengajar, saya berkompetisi sebagai speedcuber WCA dari 2017 sampai 2024. Latihan, sabar, dan mengenali pola.', en: 'Before teaching, I competed as a WCA speedcuber from 2017 to 2024. Practice, patience, and pattern recognition.', ja: '教える前は、2017年から2024年までWCAのスピードキューバーとして競技しました。練習、忍耐、パターン認識です。' }],
  [32.8, 40.0, { id: 'Lalu saya belajar membangun: website full-stack dan game Unity, termasuk Temple Zone, game VR etno-STEM.', en: 'Then I learned to build: full-stack websites and Unity games, including Temple Zone, an ethno-STEM VR game.', ja: '次に作ることを学びました。フルスタックのWebサイトとUnityゲーム、そしてエスノSTEMのVRゲームTemple Zoneです。' }],
  [40.4, 46.6, { id: 'Kini saya menambahkan kecerdasan buatan agar sistem belajar bisa menjawab kebutuhan setiap siswa.', en: 'Now I add artificial intelligence, so learning systems can respond to every student.', ja: '今は人工知能を加え、学習システムが一人ひとりに応えられるようにしています。' }],
  [47.8, 54.4, { id: 'Delapan misi sejauh ini: dari game VR dan website konferensi sampai modul gamifikasi sembilan ratus jam magang.', en: 'Eight missions so far: from VR games and conference websites to a gamified module built in nine hundred internship hours.', ja: 'ここまで8つのミッション。VRゲームや学会サイトから、900時間のインターンで作ったゲーミフィケーション教材までです。' }],
  [54.8, 61.6, { id: 'Setiap misi memakai pola yang sama: konteks, tindakan saya, proses, dan hasil yang terukur.', en: 'Each one follows the same pattern: the context, my action, the process, and a measurable result.', ja: 'どのミッションも同じ型です。背景、私の行動、プロセス、そして測定できる成果です。' }],
  [62.8, 68.8, { id: 'Riset saya berfokus pada problem posing, dan menghasilkan empat publikasi ilmiah.', en: 'My research focuses on problem posing, and has produced four scientific publications.', ja: '研究の中心はプロブレム・ポージングで、4本の学術論文になりました。' }],
  [69.2, 74.6, { id: 'Empat karya terdaftar sebagai hak cipta: INTEL-C, Floodguard, e-book diskalkulia, dan Aqualy.', en: 'Four works are registered copyrights: INTEL-C, Floodguard, a dyscalculia e-book, and Aqualy.', ja: '4作品が著作権登録されています。INTEL-C、Floodguard、計算障害の電子書籍、Aqualyです。' }],
  [75.8, 82.2, { id: 'Penghargaan dimulai tahun 2015, dengan olimpiade nasional matematika dan informatika.', en: 'Awards began in 2015, with national olympiads in mathematics and informatics.', ja: '受賞は2015年に始まり、数学と情報の全国オリンピアードから積み重ねました。' }],
  [82.6, 89.4, { id: 'Beberapa tahun terakhir: esai, hackathon, dan kompetisi STEM, dari Surabaya sampai Singapura.', en: 'In recent years: essays, hackathons, and STEM competitions, from Surabaya to Singapore.', ja: '近年はエッセイ、ハッカソン、STEMコンテストへ。スラバヤからシンガポールまで挑戦しました。' }],
  [90.8, 97.2, { id: 'Belajar tanpa batas: Taipei, Singapura, Jepang, dan Rusia.', en: 'Learning without borders: Taipei, Singapore, Japan, and Russia.', ja: '国境のない学び。台北、シンガポール、日本、ロシアです。' }],
  [97.6, 103.6, { id: 'Setiap program membawa pulang ide baru untuk mengajar matematika.', en: 'Each programme brought back new ideas for teaching mathematics.', ja: 'どのプログラムも、数学を教える新しいアイデアを持ち帰らせてくれました。' }],
  [104.6, 111.2, { id: 'Angka yang dapat diverifikasi: publikasi, hak cipta, penghargaan, dan siswa yang dibimbing.', en: 'Verifiable numbers: publications, copyrights, awards, and students coached.', ja: '検証できる数字です。論文、著作権、受賞、指導した生徒の数です。' }],
  [112.6, 119.6, { id: 'Selanjutnya: menyelesaikan skripsi, melamar S2, dan terus membangun level belajar berikutnya. Mari berkolaborasi.', en: 'Next: finish my thesis, apply to master\'s programmes, and keep building the next level of learning. Let\'s collaborate.', ja: '次は卒業論文を仕上げ、修士課程に出願し、次の学びのレベルをつくり続けます。一緒に協力しましょう。' }]
];

const rng = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (x) => 1 - Math.pow(1 - clamp(x), 3);
const seg = (t0, a, b) => clamp((t0 - a) / (b - a));

// skyline
const rb = rng(7);
const BUILD = Array.from({ length: 34 }, (_, i) => ({ x: i * 40 - 20, w: 28 + rb() * 34, h: 120 + rb() * 300, win: rb() }));
const RAIN = Array.from({ length: 150 }, () => ({ x: rb() * W * 1.2, y: rb() * H, l: 16 + rb() * 26, v: 700 + rb() * 700 }));
const CITIES = [
  { n: 'Surabaya', la: -7.25, lo: 112.75 }, { n: 'Taipei', la: 25.03, lo: 121.56 }, { n: 'Tokyo', la: 35.68, lo: 139.69 },
  { n: 'Incheon', la: 37.46, lo: 126.7 }, { n: 'Singapore', la: 1.35, lo: 103.82 }, { n: 'St. Petersburg', la: 59.93, lo: 30.34 }
];

const proj = (la, lo, rot, R, cx, cy) => {
  const phi = (la * Math.PI) / 180;
  const lam = ((lo - rot) * Math.PI) / 180;
  return { x: cx + R * Math.cos(phi) * Math.sin(lam), y: cy - R * Math.sin(phi) * 0.96 - R * 0.04 * Math.cos(phi) * Math.cos(lam), z: Math.cos(phi) * Math.cos(lam) };
};

const glow = (c, x, y, r, col, a = 0.5) => {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col.replace('A', String(a)));
  g.addColorStop(1, col.replace('A', '0'));
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
};

const text = (c, s, x, y, size, col = C.sil, align = 'left', font = 'Anton, Impact, sans-serif', a = 1) => {
  c.globalAlpha = a;
  c.font = `${size}px ${font}`;
  c.textAlign = align;
  c.fillStyle = col;
  c.fillText(s, x, y);
  c.globalAlpha = 1;
};
const typed = (s, p) => s.slice(0, Math.floor(s.length * clamp(p)));

const bg = (c, tt, top = '#0d131d', bot = '#05070a') => {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, top); g.addColorStop(1, bot);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
};

const rain = (c, tt, a = 0.18) => {
  c.lineWidth = 1.2;
  c.strokeStyle = `rgba(220,231,242,${a})`;
  c.beginPath();
  RAIN.forEach((d) => {
    const y = (d.y + tt * d.v) % (H + 60) - 30;
    const x = (d.x - tt * d.v * 0.18) % (W + 100);
    const xx = x < -20 ? x + W + 100 : x;
    c.moveTo(xx, y); c.lineTo(xx + d.l * 0.18, y - d.l);
  });
  c.stroke();
};

const skyline = (c, tt, shift = 0, col = '#020305', hs = 1) => {
  c.fillStyle = col;
  BUILD.forEach((b) => {
    const x = b.x - shift;
    const hh = b.h * hs;
    c.fillRect(x, H - hh, b.w, hh);
  });
  c.fillStyle = 'rgba(142,202,230,.35)';
  BUILD.forEach((b) => {
    if (b.win < 0.45) return;
    const x = b.x - shift;
    for (let k = 0; k < 4; k++) c.fillRect(x + 5 + (k % 2) * 10, H - b.h * hs + 18 + Math.floor(k / 2) * 26, 4, 6);
  });
};

const person = (c, x, y, s = 1) => {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#020305';
  c.beginPath();
  c.arc(0, -150, 15, 0, 6.283); c.fill();
  c.beginPath(); c.moveTo(-22, -132); c.lineTo(22, -132); c.lineTo(34, -8); c.lineTo(-34, -8); c.closePath(); c.fill();
  c.fillRect(-10, -8, 8, 40); c.fillRect(3, -8, 8, 40);
  c.fillStyle = C.ice2; c.fillRect(12, -100, 20, 4); // book edge
  c.restore();
};

/* ---------------- scenes ---------------- */
const sceneTitle = (c, tt) => {
  bg(c, tt);
  glow(c, 820, 200, 460, 'rgba(142,202,230,A)', 0.2);
  // moon (plain disc, no emblem)
  const k = ease(seg(tt, 0.8, 2.4));
  c.save(); c.translate(900, 150); c.scale(k, k);
  glow(c, 0, 0, 200, 'rgba(142,202,230,A)', 0.4);
  c.fillStyle = 'rgba(220,231,242,.9)'; c.beginPath(); c.arc(0, 0, 62, 0, 6.283); c.fill();
  c.fillStyle = 'rgba(100,166,189,.35)'; c.beginPath(); c.arc(-18, -10, 14, 0, 6.283); c.arc(20, 18, 9, 0, 6.283); c.fill();
  c.restore();
  skyline(c, tt, tt * 6, '#02040a', 1);
  skyline(c, tt, tt * 11 + 20, '#000', 0.74);
  c.fillStyle = '#000'; c.fillRect(880, 478, 280, 14); c.fillStyle = 'rgba(142,202,230,.25)'; c.fillRect(880, 478, 280, 2);
  const hk = ease(seg(tt, 0.3, 0.9));
  drawHero(c, 1010, 478 - (1 - hk) * 260, 2.5, { tt, alpha: hk });
  rain(c, tt);
  const p = ease(seg(tt, 1.2, 2.6));
  text(c, 'MISEL RAJASYAH', 70 - (1 - p) * 80, 330, 108, C.sil, 'left', 'Anton, Impact, sans-serif', p);
  text(c, 'HADI PUTRA', 70 - (1 - p) * 80, 424, 108, C.ice2, 'left', 'Anton, Impact, sans-serif', p);
  const q = seg(tt, 3.0, 5);
  text(c, typed('THE DARK KNIGHT OF EDTECH', q), 74, 486, 34, C.sil, 'left', '"Chakra Petch", sans-serif', q > 0 ? 1 : 0);
  c.fillStyle = C.ice; c.fillRect(74, 502, 560 * ease(seg(tt, 3.4, 5)), 3);
};

const cube = (c, cx, cy, size, ang, tilt) => {
  const cols = [C.ice2, C.sil, C.ice, C.amb, '#2a5668', '#94a3b8'];
  const v = [];
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) v.push([x, y, z]);
  const rot = ([x, y, z]) => {
    const ca = Math.cos(ang), sa = Math.sin(ang), ct = Math.cos(tilt), st = Math.sin(tilt);
    const x1 = x * ca + z * sa, z1 = -x * sa + z * ca;
    const y1 = y * ct - z1 * st, z2 = y * st + z1 * ct;
    return [cx + x1 * size, cy + y1 * size, z2];
  };
  const faces = [
    { n: [0, 0, 1], f: (a, b) => [a, b, 1], col: 0 }, { n: [0, 0, -1], f: (a, b) => [a, b, -1], col: 1 },
    { n: [1, 0, 0], f: (a, b) => [1, a, b], col: 2 }, { n: [-1, 0, 0], f: (a, b) => [-1, a, b], col: 3 },
    { n: [0, 1, 0], f: (a, b) => [a, 1, b], col: 4 }, { n: [0, -1, 0], f: (a, b) => [a, -1, b], col: 5 }
  ].map((f) => ({ ...f, depth: rot(f.n.map((q) => q * 1))[2] })).sort((a, b) => b.depth - a.depth);
  void v;
  faces.forEach((f) => {
    if (f.depth > 0.02) return; // back-facing (z toward viewer is negative after rotation)
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const a0 = -1 + (i * 2) / 3 + 0.05, a1 = -1 + ((i + 1) * 2) / 3 - 0.05;
      const b0 = -1 + (j * 2) / 3 + 0.05, b1 = -1 + ((j + 1) * 2) / 3 - 0.05;
      const pts = [f.f(a0, b0), f.f(a1, b0), f.f(a1, b1), f.f(a0, b1)].map(rot);
      c.beginPath(); pts.forEach((p, n) => (n ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath();
      c.fillStyle = cols[(f.col + i * 2 + j) % 6]; c.globalAlpha = 0.92; c.fill(); c.globalAlpha = 1;
      c.strokeStyle = '#05070a'; c.lineWidth = 2; c.stroke();
    }
  });
};

const sceneClass = (c, tt) => {
  bg(c, tt, '#101a28', '#070b11');
  // chalkboard
  c.fillStyle = '#0f1722'; c.fillRect(60, 80, 760, 500);
  c.strokeStyle = C.ice; c.lineWidth = 6; c.strokeRect(60, 80, 760, 500);
  c.fillStyle = 'rgba(220,231,242,.06)';
  for (let i = 0; i < 40; i++) c.fillRect(70 + ((i * 97) % 740), 90 + ((i * 53) % 480), 90, 2);
  text(c, typed('f(x) = ax² + bx + c', seg(tt, 0.4, 2.2)), 100, 150, 46, C.sil, 'left', '"Chakra Petch", sans-serif');
  text(c, typed('x = (−b ± √(b² − 4ac)) / 2a', seg(tt, 2.4, 5)), 100, 214, 40, C.ice2, 'left', '"Chakra Petch", sans-serif');
  // graph
  const gx = 120, gy = 250, gw = 640, gh = 300;
  c.strokeStyle = 'rgba(148,185,224,.35)'; c.lineWidth = 1;
  for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(gx + (gw / 8) * i, gy); c.lineTo(gx + (gw / 8) * i, gy + gh); c.stroke(); }
  for (let i = 0; i <= 5; i++) { c.beginPath(); c.moveTo(gx, gy + (gh / 5) * i); c.lineTo(gx + gw, gy + (gh / 5) * i); c.stroke(); }
  c.strokeStyle = C.sil; c.lineWidth = 2; c.beginPath(); c.moveTo(gx + gw / 2, gy); c.lineTo(gx + gw / 2, gy + gh); c.moveTo(gx, gy + gh - 60); c.lineTo(gx + gw, gy + gh - 60); c.stroke();
  const pr = ease(seg(tt, 3, 6.4));
  c.strokeStyle = C.ice2; c.lineWidth = 5; c.shadowColor = C.ice2; c.shadowBlur = 12; c.beginPath();
  for (let i = 0; i <= 100 * pr; i++) {
    const u = -1 + (i / 100) * 2;
    const x = gx + gw / 2 + u * (gw / 2.2), y = gy + gh - 60 - (1 - u * u * 1.0) * 200 + 200 - 200 + (u * u - 0) * 0 - (-u * u * 200 + 200) + 0;
    const yy = gy + 40 + u * u * 200;
    i ? c.lineTo(x, yy) : c.moveTo(x, yy); void y;
  }
  c.stroke(); c.shadowBlur = 0;
  if (pr > 0.5) { c.fillStyle = C.amb; c.beginPath(); c.arc(gx + gw / 2, gy + 40, 8, 0, 6.283); c.fill(); text(c, 'vertex', gx + gw / 2 + 16, gy + 36, 20, C.amb, 'left', '"Chakra Petch", sans-serif'); }
  // rubik cube
  const k = ease(seg(tt, 1.5, 3));
  glow(c, 1020, 340, 260, 'rgba(100,166,189,A)', 0.2 * k);
  c.save(); c.globalAlpha = k; cube(c, 1020, 340, 105, tt * 0.9, -0.5); c.restore();
  text(c, '3 × 3 × 3', 1020, 520, 34, C.ice2, 'center', '"Bebas Neue", Anton, sans-serif', k);
  const q2 = ease(seg(tt, 7, 8.5));
  text(c, 'ALIOTH ACADEMY · RUBIK CHENG', 60, 545, 30, C.ice2, 'left', '"Chakra Petch", sans-serif', q2);
  text(c, '70+ STUDENTS · 2022 — NOW', 60, 578, 22, C.mut, 'left', '"Chakra Petch", sans-serif', ease(seg(tt, 8, 9.5)));
  rain(c, tt, 0.07);
};

const CODE = ['using UnityEngine;', 'public class QuadraticQuest : MonoBehaviour {', '  void Start() { SpawnProblem(level); }', '  float Solve(float a, float b, float c) =>', '    (-b + Mathf.Sqrt(b*b - 4*a*c)) / (2*a);', '}', 'def pose(problem):', '    return model.generate(problem, n=3)', 'for step in learner.steps():', '    feedback(step)'];

const sceneCode = (c, tt) => {
  bg(c, tt, '#0a1018', '#05070a');
  // grid
  c.strokeStyle = 'rgba(100,166,189,.08)'; c.lineWidth = 1;
  for (let x = 0; x < W; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  for (let y = 0; y < H; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  // code panel
  c.fillStyle = 'rgba(18,25,36,.9)'; c.fillRect(50, 110, 470, 420);
  c.strokeStyle = C.ice; c.lineWidth = 2; c.strokeRect(50, 110, 470, 420);
  CODE.forEach((ln, i) => {
    const p = seg(tt, 0.4 + i * 0.55, 1 + i * 0.55);
    text(c, typed(ln, p), 70, 160 + i * 34, 19, i % 3 === 0 ? C.ice2 : C.sil, 'left', 'ui-monospace, Menlo, monospace');
  });
  if (Math.floor(tt * 2) % 2 === 0) { c.fillStyle = C.ice2; c.fillRect(70 + 7 * 11, 160 + 9 * 34 - 16, 10, 20); }
  // VR headset
  const cx = 740, cy = 330, pulse = 1 + Math.sin(tt * 2.4) * 0.03;
  c.save(); c.translate(cx, cy); c.scale(pulse, pulse);
  glow(c, 0, 0, 250, 'rgba(142,202,230,A)', 0.2);
  c.strokeStyle = C.sil; c.lineWidth = 5;
  c.beginPath(); c.roundRect(-130, -70, 260, 140, 36); c.stroke();
  c.strokeStyle = C.ice; c.lineWidth = 3; c.beginPath(); c.arc(-52, 0, 40, 0, 6.283); c.arc(52, 0, 40, 0, 6.283); c.stroke();
  c.beginPath(); c.moveTo(-130, -20); c.quadraticCurveTo(-190, -10, -200, 40); c.moveTo(130, -20); c.quadraticCurveTo(190, -10, 200, 40); c.stroke();
  c.fillStyle = 'rgba(142,202,230,.25)'; c.beginPath(); c.arc(-52, 0, 34, 0, 6.283); c.arc(52, 0, 34, 0, 6.283); c.fill();
  c.restore();
  text(c, 'VR', cx, cy + 150, 40, C.ice2, 'center', '"Bebas Neue", Anton, sans-serif');
  // neural net
  const layers = [4, 6, 6, 3];
  const nx = 940;
  const pts = layers.map((n, li) => Array.from({ length: n }, (_, i) => ({ x: nx + li * 100, y: 360 + (i - (n - 1) / 2) * 52 })));
  c.lineWidth = 1;
  for (let li = 0; li < pts.length - 1; li++) pts[li].forEach((a, ai) => pts[li + 1].forEach((b, bi) => {
    c.strokeStyle = 'rgba(100,166,189,.22)'; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
    const ph = (tt * 0.9 + li * 0.3 + (ai * 7 + bi * 3) * 0.07) % 1;
    if ((ai + bi) % 3 === 0) { c.fillStyle = C.ice2; c.beginPath(); c.arc(a.x + (b.x - a.x) * ph, a.y + (b.y - a.y) * ph, 2.6, 0, 6.283); c.fill(); }
  }));
  pts.flat().forEach((p, i) => { c.fillStyle = C.gr2; c.strokeStyle = C.sil; c.lineWidth = 2; c.beginPath(); c.arc(p.x, p.y, 10 + Math.sin(tt * 3 + i) * 1.2, 0, 6.283); c.fill(); c.stroke(); });
  text(c, 'AI', nx + 150, 140, 40, C.ice2, 'center', '"Bebas Neue", Anton, sans-serif');
  rain(c, tt, 0.05);
};

const sceneGlobe = (c, tt) => {
  bg(c, tt, '#0a1018', '#05070a');
  const cx = 820, cy = 370, R = 270;
  const rot = 60 + tt * 9;
  glow(c, cx, cy, R * 1.5, 'rgba(100,166,189,A)', 0.2);
  c.fillStyle = '#0b131d'; c.beginPath(); c.arc(cx, cy, R, 0, 6.283); c.fill();
  c.strokeStyle = C.ice; c.lineWidth = 2; c.stroke();
  c.save(); c.beginPath(); c.arc(cx, cy, R, 0, 6.283); c.clip();
  c.strokeStyle = 'rgba(142,202,230,.28)'; c.lineWidth = 1;
  for (let la = -60; la <= 60; la += 30) { c.beginPath(); for (let lo = -180; lo <= 180; lo += 6) { const p = proj(la, lo + rot, rot, R, cx, cy); if (p.z < 0) { c.moveTo(p.x, p.y); continue; } c.lineTo(p.x, p.y); } c.stroke(); }
  for (let lo = -180; lo < 180; lo += 30) { c.beginPath(); let pen = false; for (let la = -80; la <= 80; la += 5) { const p = proj(la, lo + rot, rot, R, cx, cy); if (p.z < 0) { pen = false; continue; } pen ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); pen = true; } c.stroke(); }
  // arcs from Surabaya
  const s0 = CITIES[0];
  CITIES.slice(1).forEach((d, i) => {
    const pr = ease(seg(tt, 1 + i * 1.1, 3 + i * 1.1));
    c.strokeStyle = C.ice2; c.lineWidth = 2.4; c.shadowColor = C.ice2; c.shadowBlur = 10; c.beginPath();
    let pen = false;
    for (let k = 0; k <= 40 * pr; k++) {
      const u = k / 40;
      const la = s0.la + (d.la - s0.la) * u, lo = s0.lo + (d.lo - s0.lo) * u;
      const lift = 1 + Math.sin(u * Math.PI) * 0.22;
      const p = proj(la, lo, rot, R * lift, cx, cy);
      if (p.z < -0.02) { pen = false; continue; }
      pen ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); pen = true;
    }
    c.stroke(); c.shadowBlur = 0;
  });
  c.restore();
  CITIES.forEach((d, i) => {
    const p = proj(d.la, d.lo, rot, R, cx, cy);
    if (p.z < 0.05) return;
    const on = i === 0 || tt > 1 + (i - 1) * 1.1 + 1.6;
    if (!on) return;
    c.fillStyle = i === 0 ? C.amb : C.sil; c.beginPath(); c.arc(p.x, p.y, i === 0 ? 7 : 5, 0, 6.283); c.fill();
    c.strokeStyle = C.ice2; c.lineWidth = 1.5; c.beginPath(); c.arc(p.x, p.y, 12 + Math.sin(tt * 4 + i) * 2, 0, 6.283); c.stroke();
    text(c, d.n, p.x + 16, p.y - 10, 20, C.sil, 'left', '"Chakra Petch", sans-serif');
  });
  text(c, 'GLOBAL', 70, 270, 100, C.sil, 'left', 'Anton, Impact, sans-serif', ease(seg(tt, 0.2, 1.4)));
  text(c, 'RESEARCH', 70, 372, 100, C.ice2, 'left', 'Anton, Impact, sans-serif', ease(seg(tt, 0.5, 1.7)));
  ['gPBL · Taipei Tech', 'NUS · AUS 2025', 'UI · CS Advanced Camp', 'Summer University · Ural', 'IBLU · Microsoft partner'].forEach((s, i) => text(c, s, 74, 410 + i * 32, 22, C.mut, 'left', '"Chakra Petch", sans-serif', ease(seg(tt, 2 + i * 0.7, 3 + i * 0.7))));
  rain(c, tt, 0.05);
};

const sceneStats = (c, tt) => {
  bg(c, tt);
  glow(c, 640, 360, 600, 'rgba(100,166,189,A)', 0.14);
  c.save(); c.translate(0, -70);
  const items = [
    { v: site.stats.find((s) => s.key === 'pub').value, l: t('stat.pub') },
    { v: site.stats.find((s) => s.key === 'hki').value, l: t('stat.hki') },
    { v: site.stats.find((s) => s.key === 'awards').value, l: t('stat.awards') },
    { v: site.stats.find((s) => s.key === 'students').value, l: t('stat.students'), suf: '+' }
  ];
  items.forEach((it, i) => {
    const x = 160 + i * 320;
    const p = ease(seg(tt, 0.3 + i * 0.45, 1.8 + i * 0.45));
    c.save(); c.globalAlpha = p; c.translate(0, (1 - p) * 40);
    c.strokeStyle = C.ice; c.lineWidth = 2; c.strokeRect(x - 130, 240, 260, 230);
    c.fillStyle = C.ice; c.fillRect(x - 130, 240, 260, 6);
    text(c, String(Math.round(it.v * p)) + (it.suf || ''), x, 380, 130, C.sil, 'center', '"Bebas Neue", Anton, sans-serif');
    // wrap label
    const words = it.l.split(' '); let line = ''; let yy = 425;
    words.forEach((wd) => { const test = line + wd + ' '; c.font = '20px "Chakra Petch", sans-serif'; if (c.measureText(test).width > 230 && line) { text(c, line.trim(), x, yy, 20, C.mut, 'center', '"Chakra Petch", sans-serif'); line = wd + ' '; yy += 24; } else line = test; });
    text(c, line.trim(), x, yy, 20, C.mut, 'center', '"Chakra Petch", sans-serif');
    c.restore();
  });
  text(c, 'VERIFIED', W / 2, 160, 70, C.ice2, 'center', 'Anton, Impact, sans-serif', ease(seg(tt, 0, 1)));
  c.restore();
  rain(c, tt, 0.06);
};

const sceneEnd = (c, tt) => {
  bg(c, tt);
  glow(c, 640, 250, 520, 'rgba(142,202,230,A)', 0.3 * ease(seg(tt, 0, 1.6)));
  skyline(c, tt, tt * 5, '#02040a', 0.8);
  const k = ease(seg(tt, 0.2, 1.6));
  c.save(); c.translate(640, 250); c.scale(k, k);
  c.shadowColor = C.ice2; c.shadowBlur = 24; c.strokeStyle = C.ice2; c.lineWidth = 6; c.fillStyle = C.gr;
  c.beginPath(); for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i - Math.PI / 2; i ? c.lineTo(Math.cos(a) * 110, Math.sin(a) * 110) : c.moveTo(Math.cos(a) * 110, Math.sin(a) * 110); } c.closePath(); c.fill(); c.stroke();
  c.shadowBlur = 0; c.translate(-52, -48); c.scale(1.04, 1.04); c.fillStyle = C.sil; c.fill(BAT); c.restore();
  text(c, 'LEVEL UP LEARNING', 640, 420, 80, C.sil, 'center', 'Anton, Impact, sans-serif', ease(seg(tt, 1, 2.2)));
  text(c, site.email, 640, 470, 26, C.ice2, 'center', '"Chakra Petch", sans-serif', ease(seg(tt, 1.8, 3)));
  ['plan.now', 'plan.next', 'plan.then', 'plan.backup'].forEach((k, i) => { const p = ease(seg(tt, 3 + i * 0.7, 4 + i * 0.7)); c.save(); c.globalAlpha = p; c.strokeStyle = C.ice; c.lineWidth = 2; c.strokeRect(250 + i * 200, 530, 180, 40); text(c, String(t(k)).toUpperCase(), 340 + i * 200, 558, 20, C.sil, 'center', '"Chakra Petch", sans-serif'); c.restore(); });
  text(c, site.portfolio.replace('https://', ''), 640, 505, 22, C.mut, 'center', '"Chakra Petch", sans-serif', ease(seg(tt, 2.2, 3.4)));
  rain(c, tt, 0.14);
};


const wrap = (c, str, x, y, maxW, lh, maxLines, size, col, font = '"Chakra Petch", sans-serif', a = 1) => {
  c.globalAlpha = a; c.font = `${size}px ${font}`; c.fillStyle = col; c.textAlign = 'left';
  const words = String(str || '').split(' '); let line = ''; let n = 0;
  for (let i = 0; i < words.length; i++) {
    const test = line + words[i] + ' ';
    if (c.measureText(test).width > maxW && line) {
      n += 1;
      if (n >= maxLines) { c.fillText(line.trim() + '…', x, y); c.globalAlpha = 1; return; }
      c.fillText(line.trim(), x, y); y += lh; line = words[i] + ' ';
    } else line = test;
  }
  c.fillText(line.trim(), x, y); c.globalAlpha = 1;
};
const loc = (o) => { const l = getLang(); return o ? (typeof o === 'string' ? o : (o[l] || o.en || o.id || '')) : ''; };

const sceneCube = (c, tt) => {
  bg(c, tt, '#0b121c', '#05070a');
  glow(c, 640, 330, 520, 'rgba(100,166,189,A)', 0.18);
  const k = ease(seg(tt, 0.2, 1.4));
  c.save(); c.globalAlpha = k; cube(c, 360, 300, 125, tt * 1.4, -0.55 + Math.sin(tt * 0.7) * 0.15); c.restore();
  // stopwatch
  const run = (tt * 1.37) % 14;
  const txt = run.toFixed(2).padStart(5, '0');
  c.strokeStyle = C.ice; c.lineWidth = 3; c.beginPath(); c.arc(900, 300, 150, 0, 6.283); c.stroke();
  c.strokeStyle = 'rgba(142,202,230,.35)'; c.lineWidth = 1;
  for (let i = 0; i < 60; i++) { const a = (i / 60) * 6.283; const r1 = i % 5 === 0 ? 132 : 140; c.beginPath(); c.moveTo(900 + Math.cos(a) * r1, 300 + Math.sin(a) * r1); c.lineTo(900 + Math.cos(a) * 148, 300 + Math.sin(a) * 148); c.stroke(); }
  const ha = (run / 14) * 6.283 - Math.PI / 2;
  c.strokeStyle = C.amb; c.lineWidth = 4; c.beginPath(); c.moveTo(900, 300); c.lineTo(900 + Math.cos(ha) * 118, 300 + Math.sin(ha) * 118); c.stroke();
  text(c, txt, 900, 322, 64, C.sil, 'center', '"Bebas Neue", Anton, sans-serif');
  text(c, 'SPEEDCUBER', 640, 130, 74, C.sil, 'center', 'Anton, Impact, sans-serif', ease(seg(tt, 0.4, 1.6)));
  text(c, 'WCA · 2017 — 2024', 640, 172, 28, C.ice2, 'center', '"Chakra Petch", sans-serif', ease(seg(tt, 1, 2)));
  const items = [['ALIOTH ACADEMY', '2022 — NOW'], ['RUBIK CHENG', loc(missions[5] && missions[5].tag) || 'TEACHING'], ['70+', 'STUDENTS']];
  items.forEach((it, i) => {
    const p = ease(seg(tt, 3 + i * 0.9, 4.2 + i * 0.9)); const x = 160 + i * 340;
    c.save(); c.globalAlpha = p; c.translate(0, (1 - p) * 30);
    c.strokeStyle = C.ice; c.lineWidth = 2; c.strokeRect(x, 430, 300, 90); c.fillStyle = C.ice; c.fillRect(x, 430, 300, 5);
    text(c, it[0], x + 150, 478, 34, C.sil, 'center', '"Bebas Neue", Anton, sans-serif');
    text(c, String(it[1]).slice(0, 34), x + 150, 506, 17, C.mut, 'center', '"Chakra Petch", sans-serif');
    c.restore();
  });
  rain(c, tt, 0.06);
};

const sceneMissions = (c, tt) => {
  bg(c, tt, '#0a1018', '#05070a');
  text(c, '8 MISSIONS', 70, 110, 70, C.sil, 'left', 'Anton, Impact, sans-serif', ease(seg(tt, 0, 1)));
  c.fillStyle = C.ice; c.fillRect(74, 126, 300 * ease(seg(tt, 0.3, 1.6)), 3);
  missions.slice(0, 8).forEach((m, i) => {
    const p = ease(seg(tt, 0.8 + i * 1.3, 1.9 + i * 1.3));
    const x = 60 + (i % 4) * 300, y = 150 + Math.floor(i / 4) * 215;
    c.save(); c.globalAlpha = p; c.translate(0, (1 - p) * 40);
    c.fillStyle = 'rgba(18,25,36,.92)'; c.fillRect(x, y, 280, 195);
    c.strokeStyle = 'rgba(148,185,224,.4)'; c.lineWidth = 1.5; c.strokeRect(x, y, 280, 195);
    c.fillStyle = C.ice; c.fillRect(x, y, 280, 5);
    text(c, String(m.num).padStart(2, '0'), x + 18, y + 64, 58, C.ice2, 'left', '"Bebas Neue", Anton, sans-serif');
    wrap(c, loc(m.title), x + 18, y + 98, 244, 23, 3, 20, C.sil);
    wrap(c, loc(m.period), x + 18, y + 178, 244, 20, 1, 16, C.amb);
    c.restore();
  });
  rain(c, tt, 0.05);
};

const sceneResearch = (c, tt) => {
  bg(c, tt, '#0b121c', '#05070a');
  const col = (x, head, big, items, t0) => {
    text(c, big, x, 140, 120, C.ice2, 'left', '"Bebas Neue", Anton, sans-serif', ease(seg(tt, t0, t0 + 1)));
    text(c, head, x + 100, 138, 34, C.sil, 'left', 'Anton, Impact, sans-serif', ease(seg(tt, t0, t0 + 1)));
    items.slice(0, 4).forEach((it, i) => {
      const p = ease(seg(tt, t0 + 1 + i * 1.2, t0 + 2 + i * 1.2)); const y = 170 + i * 105;
      c.save(); c.globalAlpha = p; c.translate((1 - p) * -30, 0);
      c.fillStyle = 'rgba(18,25,36,.92)'; c.fillRect(x, y, 540, 92); c.fillStyle = C.ice; c.fillRect(x, y, 5, 92);
      wrap(c, loc(it && it.title ? it.title : it), x + 24, y + 30, 495, 24, 3, 19, C.sil);
      c.restore();
    });
  };
  col(60, 'PUBLICATIONS', '4', publications, 0.2);
  col(680, 'COPYRIGHTS', '4', copyrights.map((x) => x.title), 4.2);
  rain(c, tt, 0.05);
};

const sceneAwards = (c, tt) => {
  bg(c, tt, '#0a1018', '#05070a');
  glow(c, 260, 360, 380, 'rgba(100,166,189,A)', 0.14);
  text(c, 'AWARDS', 70, 250, 110, C.sil, 'left', 'Anton, Impact, sans-serif', ease(seg(tt, 0, 1)));
  text(c, '2015 — 2026', 74, 306, 42, C.ice2, 'left', '"Bebas Neue", Anton, sans-serif', ease(seg(tt, 0.4, 1.4)));
  const list = awards.slice();
  const rowH = 70; const y0 = 580 - tt * 62;
  c.save(); c.beginPath(); c.rect(520, 60, 720, 480); c.clip();
  list.forEach((a, i) => {
    const y = y0 + i * rowH;
    if (y < 40 || y > 600) return;
    const mid = 1 - Math.min(1, Math.abs(y - 300) / 270);
    c.globalAlpha = 0.25 + 0.75 * mid;
    c.fillStyle = 'rgba(18,25,36,.9)'; c.fillRect(520, y - 34, 720, 58);
    c.fillStyle = C.ice; c.fillRect(520, y - 34, 4, 58);
    text(c, String(a.year), 540, y + 5, 36, C.ice2, 'left', '"Bebas Neue", Anton, sans-serif');
    c.font = '20px "Chakra Petch", sans-serif'; c.fillStyle = C.sil; c.textAlign = 'left';
    const nm = String(loc(a.name)); c.fillText(nm.length > 52 ? nm.slice(0, 51) + '…' : nm, 620, y - 2);
    c.fillStyle = C.mut; c.font = '15px "Chakra Petch", sans-serif';
    const rs = String(loc(a.result) || ''); c.fillText(rs.length > 62 ? rs.slice(0, 61) + '…' : rs, 620, y + 18);
    c.globalAlpha = 1;
  });
  c.restore();
  const fade = c.createLinearGradient(0, 60, 0, 540); fade.addColorStop(0, 'rgba(5,7,10,1)'); fade.addColorStop(0.18, 'rgba(5,7,10,0)'); fade.addColorStop(0.82, 'rgba(5,7,10,0)'); fade.addColorStop(1, 'rgba(5,7,10,1)');
  c.fillStyle = fade; c.fillRect(520, 60, 720, 480);
  rain(c, tt, 0.05);
};

const SCENES = [[0, 9, sceneTitle], [9, 22, sceneClass], [22, 32, sceneCube], [32, 47, sceneCode], [47, 62, sceneMissions], [62, 75, sceneResearch], [75, 90, sceneAwards], [90, 104, sceneGlobe], [104, 112, sceneStats], [112, DUR, sceneEnd]];

const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export const createProfileMotion = ({ autoplay = true, title = '' } = {}) => {
  const scale = Math.min(window.devicePixelRatio || 1, 1.5);
  const cv = h('canvas', { width: Math.round(W * scale), height: Math.round(H * scale), role: 'img', 'aria-label': title || t('motion.aria') });
  const ctx = cv.getContext('2d');
  const sub = h('p', { class: 'motion-sub', 'aria-live': 'off' }, h('span'));
  const seek = h('input', { class: 'motion-seek', type: 'range', min: '0', max: String(DUR * 100), value: '0', 'aria-label': t('motion.seek') });
  const time = h('span', { class: 'motion-time', text: `0:00 / ${fmt(DUR)}` });
  const playBtn = h('button', { class: 'motion-btn', type: 'button', 'aria-label': t('motion.play') }, svgIcon('i-play', 'ico play'), svgIcon('i-pause', 'ico pause'));
  const replay = h('button', { class: 'motion-btn', type: 'button', 'aria-label': t('motion.replay') }, svgIcon('i-reset'));
  const soundBtn = h('button', { class: 'motion-btn', type: 'button', 'aria-label': t('motion.sound') }, svgIcon('i-sound', 'ico on'), svgIcon('i-mute', 'ico off'));
  let voOn = true;
  try { voOn = localStorage.getItem('mr-vo') !== '0'; } catch (e) { /* storage unavailable */ }
  const voBtn = h('button', { class: 'motion-btn motion-cc', type: 'button', 'aria-label': t('motion.vo'), 'aria-pressed': String(voOn), text: 'VO' });
  let ccOn = true;
  try { ccOn = localStorage.getItem('mr-cc') !== '0'; } catch (e) { /* storage unavailable */ }
  const ccBtn = h('button', { class: 'motion-btn motion-cc', type: 'button', 'aria-label': t('motion.cc'), 'aria-pressed': String(ccOn), text: 'CC' });
  const prog = h('div', { class: 'motion-prog', 'aria-hidden': 'true' }, h('i'));
  const root = h('div', { class: 'motion', role: 'group', 'aria-label': title || t('motion.aria') },
    cv, h('span', { class: 'motion-tag', text: t('motion.tag') }), sub, prog,
    h('div', { class: 'motion-ctl' }, playBtn, replay, seek, time, soundBtn, voBtn, ccBtn));
  const syncCC = () => { root.classList.toggle('is-nosub', !ccOn); ccBtn.setAttribute('aria-pressed', String(ccOn)); };
  const syncSnd = () => { root.classList.toggle('is-muted', !isMusicOn()); soundBtn.setAttribute('aria-pressed', String(isMusicOn())); };
  ccBtn.addEventListener('click', () => { ccOn = !ccOn; try { localStorage.setItem('mr-cc', ccOn ? '1' : '0'); } catch (e) { /* ignore */ } syncCC(); });
  soundBtn.addEventListener('click', () => { const on = !isMusicOn(); setMusic(on); if (isMuted() === on) setMuted(!on); syncSnd(); });
  const LANGS = { id: 'id-ID', en: 'en-US', ja: 'ja-JP' };
  const tts = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  const hush = () => { try { if (tts) tts.cancel(); } catch (e) { /* ignore */ } };
  const speak = (txt) => {
    if (!tts || !voOn || !txt) return;
    try {
      tts.cancel();
      const u = new SpeechSynthesisUtterance(txt);
      const lg = LANGS[getLang()] || 'en-US';
      u.lang = lg; u.rate = 1.04; u.pitch = 0.95; u.volume = 1;
      const v = tts.getVoices().find((x) => x.lang.toLowerCase().replace('_', '-').startsWith(lg.slice(0, 2).toLowerCase()));
      if (v) u.voice = v;
      tts.speak(u);
    } catch (e) { /* speech unavailable */ }
  };
  let lastSub = -2;
  voBtn.addEventListener('click', () => { voOn = !voOn; try { localStorage.setItem('mr-vo', voOn ? '1' : '0'); } catch (e) { /* ignore */ } voBtn.setAttribute('aria-pressed', String(voOn)); if (!voOn) hush(); else { lastSub = -2; } });
  onAudioChange(syncSnd);
  syncCC(); syncSnd();

  let tt = 0;
  let lastScene = -1;
  let lastT = 0;
  let playing = false;
  let last = 0;
  let raf = 0;
  const draw = () => {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, W, H);
    let a = SCENES[SCENES.length - 1];
    for (const sc of SCENES) { if (tt >= sc[0] && tt < sc[1]) { a = sc; break; } }
    const si = SCENES.indexOf(a);
    if (playing && si !== lastScene && lastScene !== -1) { try { sfx.whoosh(); } catch (e) { /* audio not ready */ } }
    lastScene = si;
    const local = tt - a[0];
    ctx.save();
    a[2](ctx, local);
    // fades
    const fadeIn = 1 - clamp(local / 0.5);
    const fadeOut = clamp((local - (a[1] - a[0] - 0.5)) / 0.5);
    const f = Math.max(fadeIn, fadeOut);
    if (f > 0) { ctx.fillStyle = `rgba(2,3,5,${f})`; ctx.fillRect(0, 0, W, H); }
    ctx.restore();
    ctx.save();
    if ((si >= 1 && si <= 7) || si === 8 || si === 9) {
      const af = Math.min(seg(local, 0, 0.6), 1 - seg(local, a[1] - a[0] - 0.5, a[1] - a[0]));
      ctx.globalAlpha = af;
      if (si === 9) drawHero(ctx, 1060, 610, 2.4, { tt });
      else if (si === 8) { ctx.fillStyle = 'rgba(0,0,0,0)'; }
      else drawCast(ctx, tt, getLang());
    }
    if (si === 8) drawGallery(ctx, local, getLang());
    ctx.restore();
    if (playing) {
      for (const ev of CAST_EVENTS) {
        if (ev[0] > lastT && ev[0] <= tt) {
          try { const [nm, arg] = ev[1].split(':'); if (sfx[nm]) sfx[nm](arg); } catch (e) { /* audio not ready */ }
        }
      }
    }
    lastT = tt;
    // vignette + scan
    const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, H * 0.95);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    // subtitle
    const lang = getLang();
    const si2 = SUBS.findIndex((x) => tt >= x[0] && tt <= x[1]);
    const s = si2 >= 0 ? SUBS[si2] : null;
    if (playing && si2 !== lastSub) { lastSub = si2; if (s) speak(s[2][lang] || s[2].en); }
    try { setIntensity(0.25 + 0.75 * (tt / DUR)); } catch (e) { /* audio not ready */ }
    sub.firstChild.textContent = s ? (s[2][lang] || s[2].en) : '';
    const pct = (tt / DUR) * 100;
    root.style.setProperty('--pct', `${pct}%`);
    seek.style.setProperty('--pct', `${pct}%`);
    seek.value = String(Math.round(tt * 100));
    time.textContent = `${fmt(tt)} / ${fmt(DUR)}`;
  };
  const loop = (now) => {
    if (!playing) return;
    if (!root.isConnected) { pause(); return; }
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    tt += dt;
    if (tt >= DUR) { tt = 0; lastT = 0; lastSub = -2; hush(); }
    draw();
    raf = requestAnimationFrame(loop);
  };
  const play = () => { if (playing) return; playing = true; try { if (!isMusicOn()) setMusic(true); } catch (e) { /* audio blocked */ } last = performance.now(); root.classList.add('is-playing'); playBtn.setAttribute('aria-label', t('motion.pause')); raf = requestAnimationFrame(loop); };
  const pause = () => { playing = false; hush(); lastSub = -2; cancelAnimationFrame(raf); root.classList.remove('is-playing'); playBtn.setAttribute('aria-label', t('motion.play')); };
  playBtn.addEventListener('click', () => (playing ? pause() : play()));
  replay.addEventListener('click', () => { tt = 0; lastT = 0; lastSub = -2; hush(); draw(); play(); });
  seek.addEventListener('input', () => { tt = Number(seek.value) / 100; lastT = tt; lastSub = -2; hush(); draw(); });
  root.addEventListener('keydown', (e) => { if (e.key === ' ' && e.target === root) { e.preventDefault(); playing ? pause() : play(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });
  const stop = () => { pause(); };
  root.stop = stop;
  root.play = play;
  root.pause = pause;
  draw();
  // keep playing only while attached and visible
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (!en.isIntersecting && playing) pause(); }), { threshold: 0.05 });
  queueMicrotask(() => { if (root.isConnected) io.observe(root); });
  if (autoplay && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(() => play());
  return root;
};
