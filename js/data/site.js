const L = (id, en, ja) => ({ id, en, ja });

export const site = {
  name: 'Misel Rajasyah Hadi Putra',
  email: 'miselrajasyah@gmail.com',
  phone: '+62 813-2720-1062',
  phoneWa: '6281327201062',
  linkedin: 'https://www.linkedin.com/in/misel-rajasyah-hadi-putra',
  portfolio: 'https://s.id/misel_portfolio',
  instagram: 'https://www.instagram.com/miselrajasyah/',
  stats: [
    { key: 'gpa', value: 3.8, decimals: 2, suffix: '' },
    { key: 'pub', value: 9, decimals: 0, suffix: '' },
    { key: 'hki', value: 4, decimals: 0, suffix: '' },
    { key: 'awards', value: 20, decimals: 0, suffix: '' },
    { key: 'students', value: 70, decimals: 0, suffix: '+' }
  ]
};

export const pillars = [
  {
    id: 'edtech',
    title: L('EdTech dan Pengembangan Game', 'EdTech and Game Development', 'EdTechとゲーム開発'),
    items: [
      L('Asesmen berbasis game (TEMPLE ZONE)', 'Game-based assessment (TEMPLE ZONE)', 'ゲームベース評価(TEMPLE ZONE)'),
      L('Game dan modul matematika tergamifikasi', 'Games and gamified maths modules', 'ゲームとゲーミフィケーション数学教材'),
      L('Platform e-learning dan website diagnostik', 'E-learning platform and diagnostic website', 'e-ラーニング基盤と診断ウェブサイト')
    ],
    evidence: [1, 3, 4]
  },
  {
    id: 'web',
    title: L('Rekayasa Web Full-Stack', 'Full-Stack Web Engineering', 'フルスタックWebエンジニアリング'),
    items: [
      L('Sistem registrasi, abstrak, dan jadwal', 'Registration, abstract and schedule systems', '登録、アブストラクト、スケジュールのシステム'),
      L('CMS dan SEO', 'CMS and SEO', 'CMSとSEO'),
      L('Desain responsif untuk pengguna internasional', 'Responsive design for international users', '国際的な利用者に向けたレスポンシブ設計')
    ],
    evidence: [2]
  },
  {
    id: 'research',
    title: L('Riset STEM dan Pedagogi', 'STEM Research and Pedagogy', 'STEM研究と教育学'),
    items: [
      L('Memimpin tim riset 5 orang', 'Led a 5-member research team', '5人の研究チームを率いた'),
      L('Artikel jurnal dan paket pembelajaran', 'Journal article and learning package', '学術論文と学習パッケージ'),
      L('Computational thinking dan Problem Posing', 'Computational thinking and Problem Posing', '計算論的思考とProblem Posing')
    ],
    evidence: [1, 5]
  },
  {
    id: 'teach',
    title: L('Mengajar, Kewirausahaan, dan Eksposur Global', 'Teaching, Entrepreneurship and Global Exposure', '教育、起業、グローバル経験'),
    items: [
      L('Cambridge 9709, kelas 11', 'Cambridge 9709, Grade 11', 'ケンブリッジ9709、11年生'),
      L('Melatih 70+ siswa speedcubing', 'Coached 70+ speedcubing students', 'スピードキューブの生徒70人以上を指導'),
      L('Program di Jepang, Taiwan, Singapura, Rusia', 'Programmes in Japan, Taiwan, Singapore, Russia', '日本、台湾、シンガポール、ロシアでのプログラム')
    ],
    evidence: [3, 6, 8]
  }
];

export const assessment = [
  { t: L('Pemecahan masalah analitis', 'Analytical problem solving', '分析的な問題解決'), d: L('Top 3 Capture The Flag, Best Backend Architecture, 100+ algoritma speedcubing', 'Top 3 Capture The Flag, Best Backend Architecture, 100+ speedcubing algorithms', 'Capture The Flag第3位、Best Backend Architecture、100以上のスピードキューブ用アルゴリズム') },
  { t: L('Kerja tim', 'Teamwork', 'チームワーク'), d: L('Best Teamwork di SSG x Hackfest 2024 dan Build with AI Surabaya 2026', 'Best Teamwork at SSG x Hackfest 2024 and Build with AI Surabaya 2026', 'SSG x Hackfest 2024とBuild with AI Surabaya 2026でBest Teamwork') },
  { t: L('Kepemimpinan', 'Leadership', 'リーダーシップ'), d: L('Memimpin tim riset LPPM beranggota 5 orang selama 5 bulan', 'Led a 5-member LPPM research team for 5 months', '5人のLPPM研究チームを5か月間率いた') },
  { t: L('Komunikasi', 'Communication', 'コミュニケーション'), d: L('Best Presenter InCIReSMa 2025 dan mengajar 40 siswa kelas 11', 'Best Presenter at InCIReSMa 2025 and taught 40 Grade 11 students', 'InCIReSMa 2025のBest Presenterと、11年生40人への指導') },
  { t: L('Inisiatif dan kewirausahaan', 'Initiative and entrepreneurship', '主体性と起業'), d: L('Mendirikan Alioth Academy dan Rubik Cheng pada 2022', 'Founded Alioth Academy and Rubik Cheng in 2022', '2022年にAlioth AcademyとRubik Chengを創業') },
  { t: L('Adaptasi lintas budaya', 'Cross-cultural adaptability', '異文化への適応力'), d: L('Program di Jepang, Taiwan, Singapura, Indonesia, dan Rusia', 'Programmes in Japan, Taiwan, Singapore, Indonesia and Russia', '日本、台湾、シンガポール、インドネシア、ロシアでのプログラム') }
];

export const toolkit = ['Python', 'Unity', 'C#', 'Arduino', 'Raspberry Pi', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'Full-Stack Web', 'Data Analysis', 'Project Management'];

export const readiness = ['academic', 'english', 'technical', 'research', 'international', 'leadership'];
