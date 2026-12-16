export const DURATION = 120;
const W = 1280;
const H = 720;
const ICE = '#8ecae6';
const ICE2 = '#64a6bd';
const DEEP = '#2f6a80';
const SILVER = '#dce7f2';
const AMBER = '#c89d54';
const INK = '#05070a';

const S = (a, b, id, en, ja) => ({ a, b, id, en, ja });
export const SUBS = [
  S(0.6, 5.6, 'Gotham membutuhkan pembangun, bukan penonton.', 'Gotham needs builders, not spectators.', 'ゴッサムに必要なのは、傍観者ではなく作り手です。'),
  S(5.8, 10.6, 'Begitulah Misel Rajasyah Hadi Putra memulai misinya, di sebuah kelas matematika.', 'So Misel Rajasyah Hadi Putra began his mission, in a maths classroom.', 'こうしてMisel Rajasyah Hadi Putraは、数学の教室から使命を始めました。'),
  S(11.5, 17.5, 'The Riddler menantang: sanggupkah seorang pelajar memecahkan semua teka-teki?', 'The Riddler asks: can one student solve every riddle?', 'リドラーが問います。ひとりの生徒に、すべての謎が解けるのかと。'),
  S(17.8, 24.5, 'Olimpiade matematika, IPS, informatika, dan fisika, hingga medali emas nasional 2021, semuanya terpecahkan.', 'Olympiads in maths, social studies, informatics and physics, up to the 2021 national gold medal, all solved.', '算数、社会、情報学、物理のオリンピアード、そして2021年の全国金メダルまで、すべて解きました。'),
  S(25.5, 31.5, 'The Joker menebar kekacauan: kubus yang diacak, dan pertanyaan, mengapa begitu serius soal matematika?', 'The Joker spreads chaos: a scrambled cube, and the question, why so serious about maths?', 'ジョーカーは混沌をまきます。バラバラのキューブと、なぜ数学にそんなに真剣なのかという問いを。'),
  S(31.8, 38, 'Jawabannya disiplin: 7,69 detik, WCA World Championship 2023, dan Alioth Academy dengan 70+ siswa.', 'The answer is discipline: 7.69 seconds, the WCA World Championship 2023, and Alioth Academy with 70+ students.', '答えは鍛錬です。7.69秒、2023年WCA世界選手権、そして70人以上が学ぶAlioth Academy。'),
  S(39.5, 45.5, 'The Scarecrow menyebar ketakutan pada angka. Padahal setiap pikiran punya cara berhitungnya sendiri.', 'The Scarecrow spreads fear of numbers. Yet every mind has its own way of doing maths.', 'スケアクロウは数字への恐怖をまきます。でも、どの頭脳にもそれぞれの数学があります。'),
  S(45.8, 52, 'Dengan e-book Beyond Dyscalculia, website Math Minds, dan 40 siswa Cambridge 9709, rasa takut itu padam.', 'With the Beyond Dyscalculia e-book, the Math Minds website and 40 Cambridge 9709 students, the fear faded.', '電子書籍「Beyond Dyscalculia」、診断サイトMath Minds、ケンブリッジ9709の生徒40人とともに、恐怖は消えていきました。'),
  S(53.5, 59.5, 'The Penguin membawa hujan dan banjir. Jawabannya FloodGuard, sistem air hujan terpadu untuk Surabaya.', 'The Penguin brings rain and flood. The answer is FloodGuard, an integrated rainwater system for Surabaya.', 'ペンギンは雨と洪水をもたらします。答えはFloodGuard、スラバヤのための統合雨水システムです。'),
  S(59.8, 66, 'Riset lima orang itu melahirkan empat hak cipta terdaftar dan sembilan publikasi ilmiah.', 'That five-person research produced four registered copyrights and nine scientific publications.', 'この5人の研究から、登録著作権4件と学術論文9本が生まれました。'),
  S(67.5, 73, 'Two-Face memaksa memilih: mahasiswa atau pendiri usaha? Koin itu mendarat di tepinya.', 'Two-Face forces a choice: student or founder? The coin lands on its edge.', 'トゥーフェイスは迫ります。学生か、起業家か。コインは縁で立ちました。'),
  S(73.3, 78, 'IPK 3,80, memimpin riset, 900 jam magang EdTech, dan Alioth Academy, semuanya seimbang.', 'A 3.80 GPA, leading research, a 900-hour EdTech internship and Alioth Academy, all in balance.', 'GPA 3.80、研究のリーダー、900時間のEdTechインターン、Alioth Academy。すべてを両立させました。'),
  S(79.5, 85.5, 'Bane menantang di panggung besar: hackathon dan kompetisi internasional.', 'Bane challenges on the big stage: hackathons and international competitions.', 'ベインは大舞台で挑みます。ハッカソンと国際コンペです。'),
  S(85.8, 92.5, 'Silver Award NUS SKILIO, Top 3 Build with AI, Top 3 Backend Architecture, dan Juara 1 DIMAS-TI.', 'The NUS SKILIO Silver Award, Top 3 at Build with AI, Top 3 Backend Architecture, and 1st at DIMAS-TI.', 'NUS SKILIOで銀賞、Build with AIでトップ3、Backend Architectureでトップ3、DIMAS-TIで第1位。'),
  S(93.5, 99.5, 'The Bat membawa perjalanan ini ke Tokyo, Taipei, Singapura, Depok, dan Rusia.', 'The Bat carried this journey to Tokyo, Taipei, Singapore, Depok and Russia.', 'ザ・バットは、この旅を東京、台北、シンガポール、デポック、ロシアへと運びました。'),
  S(99.8, 105.5, 'Satu tim empat negara membangun prototipe otonom dengan Arduino dan Raspberry Pi.', 'A four-country team built an autonomous prototype with Arduino and Raspberry Pi.', '4か国のチームが、ArduinoとRaspberry Piで自律型プロトタイプを作りました。'),
  S(106.5, 112, 'Kini langkah berikutnya: MSc Computer Science, target utama Fasilkom UI, jangkauan NUS.', 'Now the next step: an MSc in Computer Science, Fasilkom UI as the main target, NUS as the reach.', '次の一歩は情報科学修士課程です。第一志望はFasilkom UI、挑戦校はNUSです。'),
  S(112.4, 119.5, 'The Dark Knight of EdTech. Tindakan berbicara lebih lantang daripada kata-kata.', 'The Dark Knight of EdTech. Actions speak louder than words.', 'The Dark Knight of EdTech。行動は言葉よりも雄弁である。')
];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const mono = (px, w = 600) => `${w} ${px}px 'Chakra Petch', 'Noto Sans JP', monospace`;
const disp = (px) => `400 ${px}px 'Anton', 'Noto Sans JP', Impact, sans-serif`;
const num = (px) => `400 ${px}px 'Bebas Neue', 'Anton', Impact, sans-serif`;
const label = (c, s, x, y, col = SILVER, px = 24, w = 700, align = 'left') => { c.font = mono(px, w); c.fillStyle = col; c.textAlign = align; c.fillText(s, x, y); c.textAlign = 'left'; };
const BAT = new Path2D('M100 12l6 10 6-4 1 13c8 3 12 10 12 19 15-9 37-14 75-10-12 8-18 18-22 32-6-7-14-9-22-6-5-6-13-7-19-2-6-5-12-3-15 6l-8 30-7-18-6-8-6 8-7 18-8-30c-3-9-9-11-15-6-6-5-14-4-19 2-8-3-16-1-22 6-4-14-10-24-22-32 38-4 60 1 75 10 0-9 4-16 12-19l1-13 6 4z');
const drawBat = (c, x, y, s, fill = INK, glow = ICE) => { c.save(); c.translate(x, y); c.scale(s, s); c.translate(-100, -50); c.shadowColor = glow; c.shadowBlur = glow ? 20 : 0; c.fillStyle = fill; c.fill(BAT); c.restore(); };

const poly = (c, pts, fill, stroke) => { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); } };
const rim = (c) => { c.strokeStyle = 'rgba(142,202,230,.9)'; c.lineWidth = 2.4; };

const batman = (c, x, y, s, t, face = 1, pose = 0) => {
  c.save(); c.translate(x, y); c.scale(s * face, s);
  const w = Math.sin(t * 2.4) * 10;
  c.beginPath(); c.moveTo(-28, -300); c.bezierCurveTo(-96, -290 + w, -140, -170, -150 + w * 1.4, -8); c.lineTo(-112 + w, -22); c.lineTo(-84, -4 + w * 0.3); c.lineTo(-52, -24); c.lineTo(-22, -6); c.lineTo(10, -170); c.closePath();
  c.fillStyle = '#101a27'; c.fill(); rim(c); c.stroke();
  poly(c, [-26, -170, 26, -170, 24, -4, 6, -4, 0, -120, -6, -4, -24, -4], '#0f1824', null); rim(c); c.stroke();
  poly(c, [-36, -304, 36, -304, 42, -252, 28, -168, -28, -168, -42, -252], '#142030', null); rim(c); c.stroke();
  c.fillStyle = '#0a0e14'; c.beginPath(); c.ellipse(0, -330, 25, 29, 0, 0, Math.PI * 2); c.fill(); rim(c); c.stroke();
  poly(c, [-22, -346, -20, -386, -8, -352], '#0a0e14', null); poly(c, [22, -346, 20, -386, 8, -352], '#0a0e14', null);
  c.fillStyle = SILVER; poly(c, [-18, -336, -5, -332, -7, -327, -19, -330], SILVER); poly(c, [18, -336, 5, -332, 7, -327, 19, -330], SILVER);
  c.fillStyle = '#9aa7b8'; c.beginPath(); c.moveTo(-14, -316); c.quadraticCurveTo(0, -300, 14, -316); c.lineTo(10, -306); c.quadraticCurveTo(0, -298, -10, -306); c.fill();
  c.save(); c.translate(0, -262); c.scale(0.15, 0.15); c.translate(-100, -50); c.strokeStyle = ICE; c.lineWidth = 14; c.stroke(BAT); c.restore();
  if (pose === 1) { poly(c, [26, -280, 90, -300, 96, -288, 30, -262], '#0a0e14', null); rim(c); c.stroke(); }
  c.restore();
};

const joker = (c, x, y, s, t, face = 1) => {
  c.save(); c.translate(x, y); c.scale(s * face, s);
  poly(c, [-44, -300, 44, -300, 70, -150, 56, -6, 20, -6, 8, -140, -8, -140, -20, -6, -56, -6, -70, -150], '#13202b', DEEP); rim(c); c.stroke();
  poly(c, [-14, -300, 14, -300, 0, -240], SILVER, null); poly(c, [-8, -296, 8, -296, 0, -280], ICE, null);
  poly(c, [-56, -252, -76, -170, -92 + Math.sin(t * 5) * 8, -130, -78, -124, -58, -170], '#13202b', null);
  poly(c, [56, -252, 90, -230, 120, -250 + Math.sin(t * 5) * 8, 112, -262, 90, -246, 64, -270], '#13202b', null);
  c.save(); c.translate(118, -256); c.rotate(-0.3 + Math.sin(t * 4) * 0.1); c.fillStyle = SILVER; c.fillRect(-16, -22, 32, 44); c.fillStyle = INK; c.font = disp(26); c.textAlign = 'center'; c.fillText('J', 0, 10); c.restore();
  c.fillStyle = SILVER; c.beginPath(); c.ellipse(0, -334, 26, 31, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = DEEP; c.beginPath(); c.moveTo(-28, -340); [[-32, -376], [-18, -352], [-12, -386], [-2, -354], [8, -388], [16, -352], [30, -372], [28, -340]].forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); c.fill();
  c.fillStyle = INK; c.beginPath(); c.ellipse(-10, -338, 6, 8, 0, 0, Math.PI * 2); c.ellipse(10, -338, 6, 8, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-24, -326); c.quadraticCurveTo(0, -300 + Math.sin(t * 6) * 3, 24, -326); c.stroke();
  c.strokeStyle = '#f8fbff'; c.lineWidth = 2; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 6, -318 + Math.abs(i)); c.lineTo(i * 6, -312 + Math.abs(i) * 1.4); c.stroke(); }
  poly(c, [-10, -300, 0, -292, 10, -300, 0, -306], ICE, null);
  c.restore();
};

const riddler = (c, x, y, s, t, face = 1) => {
  c.save(); c.translate(x, y); c.scale(s * face, s);
  poly(c, [-40, -300, 40, -300, 52, -150, 38, -6, 8, -6, 0, -130, -8, -6, -38, -6, -52, -150], '#17303c', DEEP); rim(c); c.stroke();
  c.fillStyle = AMBER; c.font = disp(100); c.textAlign = 'center'; c.fillText('?', 0, -190);
  poly(c, [-40, -260, -74, -190, -68, -180, -36, -230], '#17303c', null); poly(c, [40, -260, 80, -280, 86, -268, 46, -236], '#17303c', null);
  c.fillStyle = SILVER; c.beginPath(); c.ellipse(0, -330, 24, 29, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = INK; c.fillRect(-26, -344, 52, 16); c.fillStyle = SILVER; c.beginPath(); c.ellipse(-10, -336, 5, 4, 0, 0, Math.PI * 2); c.ellipse(10, -336, 5, 4, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#17303c'; c.beginPath(); c.ellipse(0, -352, 28, 9, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.moveTo(-20, -352); c.quadraticCurveTo(0, -396, 20, -352); c.fill();
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-10, -314); c.quadraticCurveTo(0, -306, 10, -314); c.stroke();
  c.restore();
};

const scarecrow = (c, x, y, s, t, face = 1) => {
  c.save(); c.translate(x, y); c.scale(s * face, s);
  poly(c, [-26, -290, 26, -290, 34, -140, 22, -6, 6, -6, 0, -110, -6, -6, -22, -6, -34, -140], '#241f1a', null); rim(c); c.stroke();
  c.strokeStyle = AMBER; c.lineWidth = 2; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(-70 - i * 3, -270 + i * 7); c.lineTo(-100 - i * 4 + Math.sin(t * 3 + i) * 4, -250 + i * 9); c.stroke(); c.beginPath(); c.moveTo(70 + i * 3, -270 + i * 7); c.lineTo(100 + i * 4 + Math.sin(t * 3 + i) * 4, -250 + i * 9); c.stroke(); }
  poly(c, [-30, -270, -74, -272, -76, -262, -30, -250], '#241f1a', null); poly(c, [30, -270, 74, -272, 76, -262, 30, -250], '#241f1a', null);
  c.fillStyle = '#b9a98a'; c.beginPath(); c.ellipse(0, -326, 24, 28, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#241f1a'; c.beginPath(); c.moveTo(-34, -338); c.quadraticCurveTo(-6, -420, 4, -400); c.quadraticCurveTo(14, -392, 34, -338); c.lineTo(34, -348); c.quadraticCurveTo(0, -362, -34, -348); c.fill();
  c.fillStyle = INK; c.beginPath(); c.arc(-9, -326, 5, 0, Math.PI * 2); c.arc(9, -326, 5, 0, Math.PI * 2); c.fill();
  c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(-14, -308); for (let i = 0; i < 6; i++) c.lineTo(-14 + i * 5.6, i % 2 ? -306 : -312); c.stroke();
  c.restore();
};

const penguin = (c, x, y, s, t, face = 1) => {
  c.save(); c.translate(x, y); c.scale(s * face, s);
  c.fillStyle = '#0d141d'; c.beginPath(); c.ellipse(0, -130, 78, 120, 0, 0, Math.PI * 2); c.fill(); rim(c); c.stroke();
  c.fillStyle = SILVER; c.beginPath(); c.ellipse(0, -120, 44, 84, 0, 0, Math.PI * 2); c.fill();
  poly(c, [-24, -8, -56, -4, -52, 6, -20, 6], '#0d141d', null); poly(c, [24, -8, 56, -4, 52, 6, 20, 6], '#0d141d', null);
  c.fillStyle = '#0d141d'; c.beginPath(); c.ellipse(0, -262, 34, 32, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = INK; c.fillRect(-26, -314, 52, 40); c.fillRect(-38, -278, 76, 8);
  c.fillStyle = SILVER; c.beginPath(); c.moveTo(8, -262); c.lineTo(46, -252); c.lineTo(8, -244); c.fill();
  c.strokeStyle = AMBER; c.lineWidth = 3; c.beginPath(); c.arc(-10, -264, 10, 0, Math.PI * 2); c.stroke(); c.fillStyle = SILVER; c.beginPath(); c.arc(-10, -264, 3, 0, Math.PI * 2); c.fill();
  c.save(); c.translate(70, -180); c.rotate(-0.4 + Math.sin(t * 2) * 0.04);
  c.strokeStyle = SILVER; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 60); c.lineTo(0, -120); c.stroke();
  c.fillStyle = DEEP; c.beginPath(); c.moveTo(-130, -110); c.quadraticCurveTo(0, -240, 130, -110); for (let i = 0; i < 5; i++) c.quadraticCurveTo(130 - (i + 0.5) * 52, -90, 130 - (i + 1) * 52, -110); c.closePath(); c.fill(); rim(c); c.stroke();
  c.restore();
  c.restore();
};

const twoface = (c, x, y, s, t, face = 1) => {
  c.save(); c.translate(x, y); c.scale(s * face, s);
  poly(c, [-44, -300, 44, -300, 60, -150, 46, -6, 10, -6, 0, -130, -10, -6, -46, -6, -60, -150], '#101820', null);
  poly(c, [0, -300, 44, -300, 60, -150, 46, -6, 10, -6, 0, -130], '#2c3a4b', null); rim(c); c.stroke();
  c.strokeStyle = 'rgba(220,231,242,.35)'; c.lineWidth = 2; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(-40 + i * 4, -290 + i * 12); c.lineTo(-44 + i * 4, -190 + i * 10); c.stroke(); }
  c.fillStyle = '#2a3646'; c.beginPath(); c.ellipse(0, -334, 26, 31, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = SILVER; c.beginPath(); c.ellipse(0, -334, 26, 31, 0, -Math.PI / 2, Math.PI / 2); c.fill();
  c.fillStyle = INK; c.beginPath(); c.moveTo(0, -365); c.lineTo(-8, -350); c.lineTo(2, -338); c.lineTo(-6, -320); c.lineTo(0, -303); c.lineTo(-26, -303); c.lineTo(-26, -365); c.fill();
  c.fillStyle = SILVER; c.beginPath(); c.arc(-12, -338, 4, 0, Math.PI * 2); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(12, -338, 4, 0, Math.PI * 2); c.fill();
  c.fillStyle = AMBER; c.beginPath(); c.ellipse(70, -220 + Math.sin(t * 3) * 6, 13, 13, 0, 0, Math.PI * 2); c.fill();
  poly(c, [48, -260, 70, -230, 64, -222, 40, -244], '#2c3a4b', null);
  c.restore();
};

const bane = (c, x, y, s, t, face = 1) => {
  c.save(); c.translate(x, y); c.scale(s * face, s);
  poly(c, [-92, -290, 92, -290, 110, -190, 70, -150, 52, -6, 8, -6, 0, -110, -8, -6, -52, -6, -70, -150, -110, -190], '#0b1118', null); rim(c); c.stroke();
  poly(c, [-92, -280, -140, -210, -124, -160, -86, -200], '#0b1118', null); poly(c, [92, -280, 140, -210, 124, -160, 86, -200], '#0b1118', null);
  c.fillStyle = '#0b1118'; c.beginPath(); c.ellipse(0, -318, 28, 30, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = SILVER; c.fillRect(-12, -312, 24, 24); c.strokeStyle = INK; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-12, -308 + i * 6); c.lineTo(12, -308 + i * 6); c.stroke(); }
  c.fillStyle = SILVER; c.fillRect(-14, -330, 8, 5); c.fillRect(6, -330, 8, 5);
  c.strokeStyle = ICE2; c.lineWidth = 4; c.beginPath(); c.moveTo(-12, -300); c.quadraticCurveTo(-60, -280, -84, -250); c.moveTo(12, -300); c.quadraticCurveTo(60, -280, 84, -250); c.stroke();
  c.restore();
};

const balloon = (c, text, x, y, align = 'left', k = 1) => {
  if (k <= 0) return;
  c.save(); c.globalAlpha = k; c.font = mono(24, 700);
  const w = c.measureText(text).width + 40; const h2 = 56; const bx = align === 'left' ? x : x - w;
  c.fillStyle = SILVER; c.strokeStyle = INK; c.lineWidth = 4;
  c.beginPath(); c.roundRect(bx, y, w, h2, 16); c.fill(); c.stroke();
  const tx = align === 'left' ? bx + 30 : bx + w - 30;
  c.beginPath(); c.moveTo(tx - 12, y + h2 - 2); c.lineTo(tx + (align === 'left' ? -8 : 8), y + h2 + 30); c.lineTo(tx + 14, y + h2 - 2); c.closePath(); c.fillStyle = SILVER; c.fill(); c.stroke();
  c.fillStyle = INK; c.fillText(text, bx + 20, y + 37);
  c.restore();
};

const skyline = (c, tint = '#000') => {
  c.fillStyle = tint; c.beginPath(); c.moveTo(0, H);
  const sk = [0, 580, 60, 580, 60, 500, 120, 500, 120, 560, 190, 560, 190, 450, 230, 430, 270, 450, 270, 540, 360, 540, 360, 480, 440, 480, 440, 560, 520, 560, 520, 520, 700, 520, 700, 470, 760, 470, 760, 550, 850, 550, 850, 430, 890, 410, 930, 430, 930, 530, 1010, 530, 1010, 490, 1100, 490, 1100, 560, 1180, 560, 1180, 510, 1280, 510];
  for (let i = 0; i < sk.length; i += 2) c.lineTo(sk[i], sk[i + 1]);
  c.lineTo(W, H); c.closePath(); c.fill();
};
const rain = (c, t, n = 90, a = 0.35) => { c.strokeStyle = `rgba(180,210,232,${a})`; c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i < n; i++) { const x = (i * 97 + t * 220) % (W + 80) - 40; const y = (i * 61 + t * 520) % H; c.moveTo(x, y); c.lineTo(x - 4, y + 18); } c.stroke(); };
const batarang = (c, x, y, rot) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(0.22, 0.22); c.translate(-100, -50); c.fillStyle = SILVER; c.shadowColor = ICE; c.shadowBlur = 10; c.fill(BAT); c.restore(); };
const ground = (c, y = 640) => { c.fillStyle = '#04060a'; c.fillRect(0, y, W, H - y); c.strokeStyle = 'rgba(142,202,230,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); };

const sceneIntro = (c, t) => {
  const g = c.createRadialGradient(1000, 130, 10, 1000, 160, 420); g.addColorStop(0, 'rgba(220,231,242,.7)'); g.addColorStop(0.4, 'rgba(142,202,230,.2)'); g.addColorStop(1, 'rgba(5,7,10,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(220,231,242,.1)'; c.beginPath(); c.moveTo(1000, 170); c.lineTo(1040, 170); c.lineTo(1100, 640); c.lineTo(840, 640); c.closePath(); c.fill();
  drawBat(c, 1020, 120, 0.9 * ease(clamp(t / 2)), '#05070a', ICE);
  if (t > 2.7 && t < 3.2) { c.fillStyle = `rgba(220,231,242,${0.5 * (1 - (t - 2.7) / 0.5)})`; c.fillRect(0, 0, W, H); }
  skyline(c); rain(c, t);
  c.fillStyle = '#05070a'; c.fillRect(150, 560, 360, 140);
  batman(c, 330, 560, 1.15, t, 1);
  const k = clamp((t - 4) / 1.2);
  c.globalAlpha = k; c.textAlign = 'center'; c.fillStyle = SILVER; c.font = disp(84); c.fillText('THE DARK KNIGHT', 760, 330); c.fillStyle = ICE; c.fillText('OF EDTECH', 760, 410);
  c.globalAlpha = clamp((t - 6) / 1); label(c, 'MISEL RAJASYAH HADI PUTRA', 760, 460, AMBER, 26, 700, 'center'); c.globalAlpha = 1; c.textAlign = 'left';
};

const CARDS = [['2015', 'OSN-K MATH'], ['2018', 'OSN SOCIAL STUDIES'], ['2020', 'HACK THE WORLD'], ['2021', 'KSN INFORMATICS'], ['2021', 'PHYSICS NATIONAL GOLD']];
const sceneRiddler = (c, t) => {
  c.fillStyle = 'rgba(100,166,189,.06)'; for (let i = 0; i < 18; i++) { c.font = disp(90 + (i % 3) * 30); c.fillStyle = `rgba(200,157,84,${0.05 + (i % 4) * 0.02})`; c.fillText('?', (i * 143) % W, ((i * 89 + t * 30) % 700) + 40); }
  ground(c);
  riddler(c, 1090, 640, 1.2, t, -1);
  batman(c, 190, 640, 1.2, t, 1, t > 2 ? 1 : 0);
  CARDS.forEach(([y, s], i) => {
    const x = 330 + (i % 3) * 190; const yy = 200 + Math.floor(i / 3) * 170;
    const solveAt = 3 + i * 2.2; const k = ease(clamp((t - 1 - i * 0.3) / 0.6));
    const flip = ease(clamp((t - solveAt) / 0.5));
    c.save(); c.translate(x + 80, yy + 55); c.scale(Math.abs(Math.cos(flip * Math.PI)), 1); c.globalAlpha = k;
    const solved = flip > 0.5;
    c.fillStyle = solved ? 'rgba(142,202,230,.25)' : 'rgba(5,7,10,.8)'; c.strokeStyle = solved ? ICE : AMBER; c.lineWidth = 3; c.fillRect(-80, -55, 160, 110); c.strokeRect(-80, -55, 160, 110);
    if (solved) { label(c, 'SOLVED', 0, 4, ICE, 26, 700, 'center'); label(c, y, 0, 34, SILVER, 18, 600, 'center'); } else { label(c, '?', 0, 22, AMBER, 60, 700, 'center'); }
    c.restore(); c.globalAlpha = 1;
    label(c, s, x + 80, yy + 130, SILVER, 13, 600, 'center');
    const th = clamp((t - (solveAt - 0.8)) / 0.8);
    if (th > 0 && th < 1) batarang(c, 300 + (x + 80 - 300) * th, 480 + (yy + 55 - 480) * th - Math.sin(th * Math.PI) * 60, th * 18);
  });
  balloon(c, 'RIDDLE ME THIS: CAN ONE STUDENT SOLVE THEM ALL?', 640, 70, 'right', ease(clamp((t - 0.5) / 0.6)) * (t < 6 ? 1 : 0));
  balloon(c, 'SOLVED.', 190, 90, 'left', ease(clamp((t - 11) / 0.5)));
};

const sceneJoker = (c, t) => {
  ground(c);
  for (let i = 0; i < 12; i++) { c.save(); c.translate(660 + Math.sin(t * 0.8 + i) * 520, 100 + ((i * 70 + t * 60) % 520)); c.rotate(t * 2 + i); c.fillStyle = 'rgba(220,231,242,.8)'; c.fillRect(-12, -17, 24, 34); c.fillStyle = INK; c.font = disp(18); c.textAlign = 'center'; c.fillText(['J', 'A', '?'][i % 3], 0, 7); c.restore(); }
  joker(c, 1060, 640, 1.2, t, -1);
  batman(c, 200, 640, 1.2, t, 1, 1);
  const solved = t > 8; const sw = solved ? 7.69 : Math.min(7.69, t * 0.96);
  for (let f = 0; f < 9; f++) { const cx = 520 + (f % 3) * 70; const cy = 200 + Math.floor(f / 3) * 70; const ci = solved ? 0 : (f * 5 + Math.floor(t * 6)) % 5; c.fillStyle = [ICE, SILVER, AMBER, ICE2, DEEP][ci]; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(cx, cy, 64, 64); c.strokeRect(cx, cy, 64, 64); }
  c.font = num(120); c.fillStyle = solved ? ICE : SILVER; c.shadowColor = ICE; c.shadowBlur = solved ? 22 : 0; c.fillText(sw.toFixed(2), 480, 500); c.shadowBlur = 0;
  label(c, solved ? 'PERSONAL BEST  7.69 S' : 'SOLVING...', 484, 536, AMBER, 22);
  label(c, 'WCA WORLD CHAMPIONSHIP 2023  |  INCHEON', 404, 112, SILVER, 20, 700);
  label(c, 'ALIOTH ACADEMY  |  70+ STUDENTS  |  SINCE 2022', 404, 142, ICE2, 18, 600);
  balloon(c, 'WHY SO SERIOUS ABOUT MATH?', 980, 70, 'right', ease(clamp((t - 0.8) / 0.6)) * (t < 6.5 ? 1 : 0));
  balloon(c, 'BECAUSE IT BUILDS THE CITY.', 150, 90, 'left', ease(clamp((t - 8.5) / 0.6)));
};

const sceneScarecrow = (c, t) => {
  ground(c);
  for (let i = 0; i < 30; i++) { const a = clamp(1 - t / 9); c.fillStyle = `rgba(120,170,150,${0.12 * a + 0.03})`; c.beginPath(); c.arc((i * 131 + t * 40) % W, 300 + ((i * 53) % 340) + Math.sin(t + i) * 20, 60 + (i % 4) * 20, 0, Math.PI * 2); c.fill(); }
  scarecrow(c, 1080, 640, 1.2, t, -1);
  batman(c, 190, 640, 1.2, t, 1);
  const order = clamp((t - 4) / 4);
  ['3', '7', '12', '5', '9', '1', '8', '4'].forEach((d, i) => {
    const sx = 360 + ((i * 97) % 520) + Math.sin(t * 2 + i) * 30; const sy = 220 + ((i * 61) % 260) + Math.cos(t * 2 + i) * 24;
    const tx = 380 + i * 80; const ty = 330;
    const x = sx + (tx - sx) * ease(order); const y = sy + (ty - sy) * ease(order);
    c.font = num(70); c.fillStyle = order > 0.95 ? ICE : `rgba(200,157,84,${0.8 - order * 0.3})`; c.save(); c.translate(x, y); c.rotate((1 - ease(order)) * Math.sin(i + t)); c.fillText(d, 0, 0); c.restore();
  });
  const k = clamp((t - 6) / 1);
  c.globalAlpha = k; label(c, 'BEYOND DYSCALCULIA  |  EVERY MIND HAS ITS MATH', 380, 410, SILVER, 22); label(c, 'MATH MINDS DIAGNOSTIC WEBSITE', 380, 440, ICE, 20); c.globalAlpha = 1;
  for (let i = 0; i < 40; i++) { const x = 400 + (i % 10) * 34; const y = 470 + Math.floor(i / 10) * 28; const on = t * 4 > i + 20; c.fillStyle = on ? ICE : 'rgba(148,185,224,.2)'; c.beginPath(); c.arc(x, y, 9, 0, Math.PI * 2); c.fill(); }
  label(c, '40 STUDENTS  |  CAMBRIDGE 9709', 760, 520, AMBER, 20);
  balloon(c, 'FEAR EVERY NUMBER!', 960, 70, 'right', ease(clamp((t - 0.6) / 0.6)) * (t < 5 ? 1 : 0));
  balloon(c, 'EVERY MIND HAS ITS MATH.', 150, 90, 'left', ease(clamp((t - 7) / 0.6)));
};

const scenePenguin = (c, t) => {
  rain(c, t * 1.6, 160, 0.45);
  const level = t < 4 ? 40 + ease(t / 4) * 140 : 180 - ease(clamp((t - 6) / 5)) * 150;
  ground(c, 650);
  c.fillStyle = 'rgba(100,166,189,.42)'; c.beginPath(); c.moveTo(0, 650); for (let x = 0; x <= W; x += 10) c.lineTo(x, 650 - level + Math.sin(x / 26 + t * 3) * 5); c.lineTo(W, 650); c.closePath(); c.fill();
  penguin(c, 1030, 650 - level * 0.3, 1.15, t, -1);
  batman(c, 160, 650, 1.2, t, 1);
  if (t > 5) {
    c.strokeStyle = ICE; c.lineWidth = 6; c.setLineDash([14, 10]); c.lineDashOffset = -t * 60; c.beginPath(); c.moveTo(300, 690); c.lineTo(900, 690); c.stroke(); c.setLineDash([]); c.lineDashOffset = 0;
    for (let i = 0; i < 5; i++) { c.fillStyle = (Math.floor(t * 3) + i) % 2 ? ICE : AMBER; c.beginPath(); c.arc(340 + i * 140, 660, 7, 0, Math.PI * 2); c.fill(); }
  }
  label(c, 'FLOODGUARD', 320, 120, ICE, 44, 700); label(c, 'INTEGRATED RAINWATER MANAGEMENT  |  SURABAYA', 320, 154, SILVER, 18, 600);
  ['INTEL-C', 'FLOODGUARD', 'DYSCALCULIA', 'AQUALY'].forEach((s, i) => {
    const k = ease(clamp((t - 7.5 - i * 1.2) / 0.6)); if (k <= 0) return;
    c.save(); c.translate(380 + i * 190, 270); c.rotate(-0.08 + i * 0.05); c.scale(1.4 - 0.4 * k, 1.4 - 0.4 * k); c.globalAlpha = k;
    c.strokeStyle = AMBER; c.lineWidth = 4; c.strokeRect(-80, -34, 160, 68); label(c, 'HKI', 0, -8, AMBER, 14, 700, 'center'); label(c, s, 0, 20, SILVER, 18, 700, 'center'); c.restore();
  });
  const pubs = Math.round(9 * ease(clamp((t - 8) / 4)));
  c.font = num(130); c.fillStyle = ICE; c.fillText(String(pubs), 500, 430); label(c, 'PUBLICATIONS', 590, 420, SILVER, 22); label(c, '4 COPYRIGHTS  |  5-MEMBER LPPM TEAM', 500, 462, AMBER, 18);
  balloon(c, 'DROWN IN THE FLOOD!', 900, 60, 'right', ease(clamp((t - 0.6) / 0.6)) * (t < 5 ? 1 : 0));
};

const sceneTwoFace = (c, t) => {
  ground(c);
  twoface(c, 1080, 640, 1.2, t, -1);
  batman(c, 190, 640, 1.2, t, 1);
  const flipT = clamp((t - 1) / 3.2); const y = 360 - Math.sin(flipT * Math.PI) * 230; const sx = Math.abs(Math.cos(flipT * Math.PI * 7));
  const edge = t > 4.4;
  c.save(); c.translate(640, edge ? 400 : y);
  if (edge) { c.fillStyle = AMBER; c.fillRect(-6, -60, 12, 120); } else {
    c.scale(Math.max(0.06, sx), 1); c.fillStyle = AMBER; c.strokeStyle = SILVER; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 60, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = INK; c.font = mono(20, 700); c.textAlign = 'center'; c.fillText(Math.cos(flipT * Math.PI * 7) > 0 ? 'STUDENT' : 'FOUNDER', 0, 7);
  }
  c.restore(); c.textAlign = 'left';
  if (edge) label(c, 'BALANCE', 640, 500, ICE, 34, 700, 'center');
  [['3.80', 'GPA / 4.00'], ['5', 'LED A 5-MEMBER LPPM TEAM'], ['900', 'HOURS EDTECH INTERNSHIP'], ['70+', 'ALIOTH ACADEMY STUDENTS']].forEach(([n, l], i) => {
    const k = ease(clamp((t - 5.5 - i * 0.9) / 0.6)); c.globalAlpha = k;
    const x = 330 + (i % 2) * 330; const yy = 140 + Math.floor(i / 2) * 110;
    c.fillStyle = 'rgba(142,202,230,.12)'; c.fillRect(x - 10, yy - 54, 310, 90); c.fillStyle = ICE; c.fillRect(x - 10, yy - 54, 4, 90);
    c.font = num(70); c.fillStyle = ICE; c.fillText(n, x + 8, yy + 8); label(c, l, x + 110, yy - 6, SILVER, 14, 700);
    c.globalAlpha = 1;
  });
  balloon(c, 'CHOOSE. STUDENT OR FOUNDER?', 980, 70, 'right', ease(clamp((t - 0.5) / 0.6)) * (t < 4.4 ? 1 : 0));
  balloon(c, 'BOTH.', 190, 90, 'left', ease(clamp((t - 6.2) / 0.5)));
};

const AWD = ['SILVER AWARD  NUS SKILIO', 'TOP 3  BUILD WITH AI SURABAYA', 'TOP 3  BACKEND ARCHITECTURE  BINUS', '1ST PLACE  DIMAS-TI 2024', 'GOLD AWARD  INTERGALACTIC 2026', 'GOLD AWARD  FISME 2026'];
const sceneBane = (c, t) => {
  ground(c);
  const hp = 1 - ease(clamp((t - 1.5) / 11));
  bane(c, 1070 + Math.sin(t * 30) * (Math.floor(t * 0.7) % 2 && t % 2 < 0.2 ? 6 : 0), 640, 1.3, t, -1);
  batman(c, 200, 640, 1.2, t, 1, 1);
  c.fillStyle = 'rgba(5,7,10,.8)'; c.fillRect(760, 60, 440, 34); c.strokeStyle = ICE; c.lineWidth = 2; c.strokeRect(760, 60, 440, 34); c.fillStyle = ICE2; c.fillRect(764, 64, 432 * hp, 26);
  label(c, 'BANE  |  BIG STAGE', 760, 52, SILVER, 16, 700);
  AWD.forEach((s, i) => {
    const at = 2 + i * 1.8; const k = ease(clamp((t - at) / 0.6)); if (k <= 0) return;
    const x = 360 + (i % 2) * 300; const y = 190 + Math.floor(i / 2) * 110;
    c.globalAlpha = k; c.fillStyle = 'rgba(142,202,230,.14)'; c.fillRect(x, y - 36, 290, 74); c.fillStyle = i % 2 ? AMBER : ICE; c.fillRect(x, y - 36, 5, 74);
    label(c, s.split('  ')[0], x + 18, y - 8, i % 2 ? AMBER : ICE, 16, 700); label(c, s.split('  ').slice(1).join(' '), x + 18, y + 22, SILVER, 17, 700); c.globalAlpha = 1;
    const sh = clamp((t - at + 0.3) / 0.3); if (sh > 0 && sh < 1) { c.fillStyle = `rgba(220,231,242,${1 - sh})`; c.beginPath(); c.arc(960, 400, 30 + sh * 80, 0, Math.PI * 2); c.fill(); }
  });
  c.font = num(100); c.fillStyle = ICE; c.fillText(String(Math.round(20 * ease(clamp(t / 10)))), 360, 540); label(c, 'AWARDS  2015 TO 2026', 470, 530, SILVER, 22); label(c, 'TEMPLE ZONE VR  |  UNITY  |  C#  |  PYTHON', 360, 580, AMBER, 18);
  balloon(c, 'NO ONE BREAKS ME ON THIS STAGE.', 980, 110, 'right', ease(clamp((t - 0.5) / 0.6)) * (t < 5 ? 1 : 0));
};

const CITIES = [
  { n: 'Surabaya', lat: -7.2, lon: 112.7, y: 'HOME' }, { n: 'Tokyo', lat: 35.7, lon: 139.7, y: '2023' }, { n: 'Taipei', lat: 25.0, lon: 121.5, y: '2025' },
  { n: 'Singapore', lat: 1.3, lon: 103.8, y: '2025' }, { n: 'Depok', lat: -6.4, lon: 106.8, y: '2025' }, { n: 'Yekaterinburg', lat: 56.8, lon: 60.6, y: '2026' }
];
const proj = (lat, lon, rot, R) => { const la = (lat * Math.PI) / 180; const lo = ((lon - rot) * Math.PI) / 180; return { x: 700 + Math.cos(la) * Math.sin(lo) * R, y: 340 - Math.sin(la) * R, z: Math.cos(la) * Math.cos(lo) }; };
const sceneGlobe = (c, t) => {
  const R = 215; const rot = 70 + t * 8;
  const sg = c.createRadialGradient(700, 340, 20, 700, 340, R + 60); sg.addColorStop(0, 'rgba(100,166,189,.16)'); sg.addColorStop(1, 'rgba(100,166,189,0)'); c.fillStyle = sg; c.fillRect(400, 70, 600, 540);
  c.strokeStyle = 'rgba(142,202,230,.55)'; c.lineWidth = 1.6; c.beginPath(); c.arc(700, 340, R, 0, Math.PI * 2); c.stroke();
  for (let k = 0; k < 8; k++) { const a = ((k / 8) * Math.PI + (rot * Math.PI) / 180) % Math.PI; c.beginPath(); c.ellipse(700, 340, Math.abs(Math.cos(a)) * R, R, 0, 0, Math.PI * 2); c.stroke(); }
  [-60, -30, 0, 30, 60].forEach((lat) => { const y = 340 - Math.sin((lat * Math.PI) / 180) * R; const rx = Math.cos((lat * Math.PI) / 180) * R; c.beginPath(); c.ellipse(700, y, rx, rx * 0.12, 0, 0, Math.PI * 2); c.stroke(); });
  const hub = proj(CITIES[0].lat, CITIES[0].lon, rot, R);
  CITIES.forEach((city, i) => {
    const p = proj(city.lat, city.lon, rot, R); const start = 1.2 + (i - 1) * 2.4;
    if (i > 0 && hub.z > -0.05 && p.z > -0.05) {
      const f = clamp((t - start) / 1.8);
      if (f > 0) { const mx = (hub.x + p.x) / 2; const my = Math.min(hub.y, p.y) - 70; c.strokeStyle = AMBER; c.lineWidth = 2.2; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(hub.x, hub.y); const steps = Math.floor(30 * f); for (let s = 1; s <= steps; s++) { const u = s / 30; c.lineTo((1 - u) * (1 - u) * hub.x + 2 * (1 - u) * u * mx + u * u * p.x, (1 - u) * (1 - u) * hub.y + 2 * (1 - u) * u * my + u * u * p.y); } c.stroke(); c.setLineDash([]); }
    }
    if (p.z < -0.05) return;
    c.fillStyle = ICE; c.shadowColor = ICE; c.shadowBlur = 14; c.beginPath(); c.arc(p.x, p.y, 7 + 2 * Math.sin(t * 4 + i), 0, Math.PI * 2); c.fill(); c.shadowBlur = 0; label(c, city.n, p.x + 14, p.y - 10, SILVER, 20);
  });
  CITIES.slice(1).forEach((city, i) => { const k = clamp((t - (1.2 + i * 2.4)) / 0.8); c.globalAlpha = k; label(c, city.y, 90, 190 + i * 70, ICE, 40, 700); label(c, city.n.toUpperCase(), 190, 188 + i * 70, SILVER, 22); c.globalAlpha = 1; });
  const bx = -150 + ease(clamp(t / 12)) * 1500; const by = 150 + Math.sin(t * 1.4) * 40;
  c.save(); c.translate(bx, by); c.fillStyle = SILVER; c.shadowColor = ICE; c.shadowBlur = 16; c.beginPath(); c.moveTo(70, 0); c.lineTo(20, -10); c.lineTo(-10, -46); c.lineTo(-24, -8); c.lineTo(-70, -34); c.lineTo(-46, 0); c.lineTo(-70, 34); c.lineTo(-24, 8); c.lineTo(-10, 46); c.lineTo(20, 10); c.closePath(); c.fill(); c.shadowBlur = 0; c.fillStyle = ICE; c.fillRect(-60, -3, 40, 6); c.restore();
  label(c, 'THE BAT', 60, 110, AMBER, 22, 700); label(c, 'MITSUI+UTOKYO  |  TAIPEI TECH  |  NUS AUN  |  UI CS CAMP  |  URAL FEDERAL', 640, 610, AMBER, 16, 600, 'center');
};

const sceneFinale = (c, t) => {
  const g = c.createRadialGradient(640, 130, 10, 640, 200, 520); g.addColorStop(0, 'rgba(220,231,242,.55)'); g.addColorStop(0.4, 'rgba(142,202,230,.16)'); g.addColorStop(1, 'rgba(5,7,10,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(220,231,242,.07)'; c.beginPath(); c.moveTo(610, 170); c.lineTo(670, 170); c.lineTo(960, 700); c.lineTo(320, 700); c.closePath(); c.fill();
  drawBat(c, 640, 130, 1.0 * ease(clamp(t / 1.5)), '#05070a', ICE);
  skyline(c); rain(c, t, 60, 0.25);
  const ch = [[riddler, 90], [joker, 220], [scarecrow, 360], [penguin, 900], [twoface, 1040], [bane, 1180]];
  ch.forEach(([fn, x], i) => { c.save(); c.globalAlpha = 0.55; c.translate(x, 700); c.rotate((i % 2 ? 1 : -1) * 0.04); c.translate(-x, -700); fn(c, x, 700, 0.62, 0, i < 3 ? 1 : -1); c.restore(); });
  batman(c, 640, 700, 1.05, t, 1);
  const k = clamp((t - 1.2) / 1);
  c.globalAlpha = k; c.textAlign = 'center'; c.fillStyle = SILVER; c.font = disp(66); c.fillText('MISEL RAJASYAH HADI PUTRA', 640, 280);
  c.globalAlpha = clamp((t - 2.4) / 1); label(c, 'THE DARK KNIGHT OF EDTECH', 640, 324, ICE, 28, 700, 'center');
  c.globalAlpha = clamp((t - 4) / 1); label(c, 'NEXT: MSc COMPUTER SCIENCE  |  FASILKOM UI  |  NUS', 640, 366, AMBER, 22, 600, 'center');
  c.globalAlpha = clamp((t - 7) / 1); label(c, 'ACTIONS SPEAK LOUDER THAN WORDS', 640, 410, SILVER, 20, 600, 'center');
  c.globalAlpha = 1; c.textAlign = 'left';
};

const SCENES = [
  { a: 0, b: 11.7, fn: sceneIntro, e: 0.4 }, { a: 11, b: 25.7, fn: sceneRiddler, e: 0.6 }, { a: 25, b: 39.7, fn: sceneJoker, e: 0.85 },
  { a: 39, b: 53.7, fn: sceneScarecrow, e: 0.55 }, { a: 53, b: 67.7, fn: scenePenguin, e: 0.7 }, { a: 67, b: 79.7, fn: sceneTwoFace, e: 0.6 },
  { a: 79, b: 93.7, fn: sceneBane, e: 1 }, { a: 93, b: 106.7, fn: sceneGlobe, e: 0.7 }, { a: 106, b: 120, fn: sceneFinale, e: 0.9 }
];

export const drawFrame = (c, time) => {
  c.clearRect(0, 0, W, H);
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d131d'); g.addColorStop(1, '#05070a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  SCENES.forEach((s) => {
    if (time < s.a || time > s.b) return;
    c.save(); c.globalAlpha = Math.min(clamp((time - s.a) / 0.7), clamp((s.b - time) / 0.7)); s.fn(c, time - s.a); c.restore();
  });
  const v = c.createRadialGradient(640, 360, 280, 640, 360, 780); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.65)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(0,0,0,.9)'; c.fillRect(0, 0, W, 34); c.fillRect(0, H - 34, W, 34);
  c.strokeStyle = 'rgba(142,202,230,.55)'; c.lineWidth = 3; c.strokeRect(14, 46, W - 28, H - 92);
  c.font = mono(15, 600); c.fillStyle = 'rgba(220,231,242,.8)';
  c.fillText(`REC ${String(Math.floor(time / 60)).padStart(2, '0')}:${String(Math.floor(time % 60)).padStart(2, '0')}`, 30, 24); c.fillText('WAYNETECH DOSSIER', W - 210, 24);
};

export const energyAt = (time) => { const s = SCENES.find((x) => time >= x.a && time < x.a + (x.b - x.a - 0.7)) || SCENES[SCENES.length - 1]; return s.e; };

export const CUES = [];
const add = (t, n) => CUES.push([t, n]);
[11, 25, 39, 53, 67, 79, 93, 106].forEach((x) => add(x - 0.2, 'whoosh'));
add(0.3, 'hit'); add(3.0, 'thunder'); add(106.3, 'hit'); add(112.3, 'hit');
for (let i = 0; i < 5; i++) { const ts = 11 + 3 + i * 2.2; add(ts - 0.8, 'batarang'); add(ts + 0.1, 'solve'); }
add(25.6, 'riser'); add(26.2, 'laugh'); add(27.3, 'laugh');
for (let k = 0; k < 14; k++) add(25 + 1 + k * 0.6, 'card');
for (let k = 0; k < 10; k++) add(25 + 1 + k * 0.8, 'tick');
add(33.2, 'solve');
add(40, 'thunder'); add(43, 'riser');
add(54, 'rain');
[53 + 7.5, 53 + 8.7, 53 + 9.9, 53 + 11.1].forEach((x) => add(x, 'stamp'));
add(67 + 1, 'coin'); add(67 + 4.4, 'solve');
for (let i = 0; i < 6; i++) add(79 + 2 + i * 1.8, 'punch');
for (let i = 0; i < 5; i++) add(93 + 1.4 + i * 2.4, 'ping');
CUES.sort((a, b) => a[0] - b[0]);
