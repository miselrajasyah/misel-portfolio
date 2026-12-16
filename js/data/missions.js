const L = (id, en, ja) => ({ id, en, ja });

export const missions = [
  {
    id: 'm01',
    num: 1,
    cats: ['game', 'res'],
    title: L('TEMPLE ZONE: Game VR Ethno-STEM', 'TEMPLE ZONE: Ethno-STEM VR Game', 'TEMPLE ZONE:Ethno-STEM VRゲーム'),
    tag: L('Research Assistant', 'Research Assistant', 'リサーチアシスタント'),
    period: L('Sep 2025 sampai Agu 2026', 'Sep 2025 to Aug 2026', '2025年9月〜2026年8月'),
    k: L(
      'Proyek UNESA di bawah Indonesian Collaborative Research for Equity: asesmen berbasis game Ethno-STEM untuk memperkuat computational thinking siswa SMP.',
      'A UNESA project under Indonesian Collaborative Research for Equity: an Ethno-STEM game-based assessment to strengthen junior high students\' computational thinking.',
      'Indonesian Collaborative Research for Equityの下で進めるUNESAのプロジェクト。中学生の計算論的思考を伸ばす、Ethno-STEMのゲームベース評価です。'
    ),
    r: L(
      'Research Assistant dalam tim 8 orang, berkontribusi pada game dan materi pembelajaran pendukungnya.',
      'Research Assistant in an 8-member team, contributing to the game and its supporting learning materials.',
      '8人チームのリサーチアシスタントとして、ゲームと関連する学習教材を担当しました。'
    ),
    p: L(
      'Berjalan 12 bulan: riset, desain game VR di Unity, uji coba VR bersama siswa SMP, dan penulisan luaran.',
      'Ran for 12 months: research, VR game design in Unity, VR trials with junior high students, and output writing.',
      '12か月間にわたり、研究、UnityでのVRゲーム設計、中学生とのVR試行、成果物の執筆を進めました。'
    ),
    h: L(
      '1 paket pembelajaran dan 1 artikel ilmiah. Video TEMPLE ZONE VR meraih Gold Award pada FISME 2026 3-Minute STEM Video Competition.',
      '1 learning package and 1 scientific article. The TEMPLE ZONE VR video won the Gold Award at the FISME 2026 3-Minute STEM Video Competition.',
      '学習パッケージ1点と学術論文1本。TEMPLE ZONE VRの動画はFISME 2026 3-Minute STEM Video Competitionで金賞を受賞しました。'
    ),
    numbers: [
      { v: '8', l: L('anggota tim', 'team members', 'チームメンバー') },
      { v: '12', l: L('bulan proyek', 'project months', 'プロジェクト月数') },
      { v: '1', l: L('paket pembelajaran', 'learning package', '学習パッケージ') },
      { v: 'Gold', l: L('video FISME 2026', 'FISME 2026 video award', 'FISME 2026 動画賞') }
    ],
    tech: ['VR', 'Unity', 'Ethno-STEM', 'Game-based assessment', 'Computational thinking'],
    note: L('Proyek tim. Saya anggota tim riset.', 'Team project. I was a research team member.', 'チームプロジェクトで、私は研究チームのメンバーでした。'),
    images: ['kg-05', 'kg-06', 'kg-07']
  },
  {
    id: 'm02',
    num: 2,
    cats: ['web'],
    title: L('Website Resmi InCIReSMa ke-2 dan Best Presenter', '2nd InCIReSMa Official Website and Best Presenter', '第2回InCIReSMa公式サイトとBest Presenter'),
    tag: L('Sole Developer dan Presenter', 'Sole Developer and Presenter', '単独開発者・発表者'),
    period: L('Mar sampai Jul 2025 (konferensi 19 Jul 2025)', 'Mar to Jul 2025 (conference 19 Jul 2025)', '2025年3月〜7月(会議は2025年7月19日)'),
    k: L(
      'Konferensi internasional UNESA (InCIReSMa ke-2, Fakultas Matematika dan Ilmu Pengetahuan Alam) membutuhkan platform digital untuk komunikasi dan operasional acara.',
      'The 2nd InCIReSMa international conference (Faculty of Mathematics and Natural Sciences, UNESA) needed a digital platform for communication and event operations.',
      'UNESAの第2回InCIReSMa国際会議(数学・自然科学部)には、連絡とイベント運営のためのデジタルプラットフォームが必要でした。'
    ),
    r: L(
      'Sole developer yang merancang dan membangun seluruh website resmi, sekaligus presenter makalah validitas modul FloodGuard.',
      'Sole developer who designed and built the entire official website, and presenter of the FloodGuard module validity paper.',
      '公式ウェブサイトの設計と構築をすべて1人で担当し、FloodGuard教材の妥当性に関する論文の発表者も務めました。'
    ),
    p: L(
      'Dalam 4 bulan saya membangun 3 sistem inti (registrasi, abstrak, jadwal), CMS agar panitia bisa memperbarui konten sendiri, SEO, dan tata letak responsif. Di konferensi, saya mempresentasikan makalah tentang validitas isi modul matematika terintegrasi STEM berbasis FloodGuard.',
      'Over 4 months I built 3 core systems (registration, abstracts, schedule), a CMS so organisers could update content themselves, SEO and a responsive layout. At the conference I presented the paper on the content validity of a STEM-integrated maths module built around FloodGuard.',
      '4か月で3つの中核システム(登録、アブストラクト、スケジュール)、運営側が自分で更新できるCMS、SEO、レスポンシブなレイアウトを構築しました。会議ではFloodGuardを軸にしたSTEM統合数学教材の内容妥当性の論文を発表しました。'
    ),
    h: L(
      'Website melayani 150 peserta dari 10 negara. Meraih penghargaan Best Presenter (STEM Education) dan sertifikat Presenter.',
      'The site served 150 participants from 10 countries. Awarded Best Presenter (STEM Education) and received a Presenter certificate.',
      'サイトは10か国150人の参加者に利用されました。Best Presenter(STEM Education)を受賞し、発表者証明書も受け取りました。'
    ),
    numbers: [
      { v: '150', l: L('peserta', 'participants', '参加者') },
      { v: '10', l: L('negara', 'countries', '参加国') },
      { v: '3', l: L('sistem inti', 'core systems', '中核システム') },
      { v: '4', l: L('bulan', 'months', 'か月') }
    ],
    tech: ['Full-stack web', 'CMS', 'SEO', 'Responsive design', 'Academic presentation'],
    note: L('Developer tunggal.', 'Sole developer.', '単独開発者です。'),
    images: ['kul-incresma-best-2025', 'kul-incresma-presenter-2025']
  },
  {
    id: 'm03',
    num: 3,
    cats: ['ped'],
    title: L('Math Minds dan Unit STEAM Design a Smart City', 'Math Minds and the STEAM Unit Design a Smart City', 'Math MindsとSTEAM単元「Design a Smart City」'),
    tag: L('Mathematics Teacher Intern', 'Mathematics Teacher Intern', '数学教育実習生'),
    period: L('Feb sampai Jun 2026', 'Feb to Jun 2026', '2026年2月〜6月'),
    k: L(
      'Magang mengajar di SMA Nation Star Academy, sekolah Cambridge International AS dan A Level: Circular Measure dan Trigonometry untuk silabus Cambridge 9709.',
      'Teaching internship at SMA Nation Star Academy, a Cambridge International AS and A Level school: Circular Measure and Trigonometry for the Cambridge 9709 syllabus.',
      'ケンブリッジ国際AS・Aレベル校のSMA Nation Star Academyでの教育実習。ケンブリッジ9709の「Circular Measure」と「Trigonometry」を担当しました。'
    ),
    r: L(
      'Mathematics Teacher Intern untuk 40 siswa kelas 11 (19 di Social 1, 21 di Science 2) selama 5 bulan.',
      'Mathematics Teacher Intern for 40 Grade 11 students (19 in Social 1, 21 in Science 2) over 5 months.',
      '11年生40人(Social 1が19人、Science 2が21人)を5か月間担当した数学教育実習生です。'
    ),
    p: L(
      'Merancang "Math Minds", website diagnostik, lembar kerja yang didiferensiasi dengan Multiple Intelligences, dan memimpin unit STEAM berbasis proyek "Design a Smart City". Saya juga memeriksa rumus pada buku Cognitive Load Theory milik sekolah.',
      'Designed "Math Minds", a diagnostic website, worksheets differentiated by Multiple Intelligences, and led the project-based STEAM unit "Design a Smart City". I also cross-checked formulas in the school\'s Cognitive Load Theory book.',
      '診断ウェブサイト「Math Minds」と多重知能(Multiple Intelligences)で個別化したワークシートを設計し、プロジェクト型STEAM単元「Design a Smart City」を率いました。学校の認知負荷理論の書籍の数式確認も行いました。'
    ),
    h: L(
      '5 proyek kelompok siswa terlaksana, dan saya tercantum sebagai credited contributor pada buku Cognitive Load Theory.',
      '5 student group projects completed, and I was credited as a contributor to the Cognitive Load Theory book.',
      '生徒のグループプロジェクト5件が実現し、認知負荷理論の書籍に貢献者として明記されました。'
    ),
    numbers: [
      { v: '40', l: L('siswa kelas 11', 'Grade 11 students', '11年生') },
      { v: '5', l: L('proyek kelompok', 'group projects', 'グループ課題') },
      { v: '1', l: L('website diagnostik', 'diagnostic website', '診断サイト') },
      { v: '5', l: L('bulan', 'months', 'か月') }
    ],
    tech: ['Cambridge 9709', 'STEAM', 'Project-based learning', 'Diagnostic assessment', 'Cognitive Load Theory'],
    note: L('Foto kelas dari praktik mengajar saya.', 'Classroom photos from my own teaching practice.', '自分の教育実習で撮影した教室の写真です。'),
    images: ['kg-02', 'kg-03']
  },
  {
    id: 'm04',
    num: 4,
    cats: ['ped', 'game'],
    title: L('Modul Gamifikasi PT VINIX7 AURUM', 'PT VINIX7 AURUM Gamified Module', 'PT VINIX7 AURUMのゲーミフィケーション教材'),
    tag: L('Education Development Intern, MSIB Batch 3', 'Education Development Intern, MSIB Batch 3', '教育開発インターン(MSIBバッチ3)'),
    period: L('Agu sampai Des 2025', 'Aug to Dec 2025', '2025年8月〜12月'),
    k: L(
      'Magang bersertifikat Education Development dan Online Learning di PT VINIX SEVEN AURUM, Yogyakarta, sebagai peserta MSIB Batch 3 (Kampus Merdeka).',
      'Certified internship in education development and online learning at PT VINIX SEVEN AURUM, Yogyakarta, as an MSIB Batch 3 (Kampus Merdeka) participant.',
      'ジョグジャカルタのPT VINIX SEVEN AURUMでの、教育開発とオンライン学習の認定インターンです。MSIBバッチ3(Kampus Merdeka)の参加者として参加しました。'
    ),
    r: L(
      'Peserta magang pada Divisi Pengembangan Pendidikan dan Pembelajaran Daring, bekerja bersama tim lintas fungsi perusahaan.',
      'Intern in the Education Development and Online Learning division, working with cross-functional company teams.',
      '教育開発・オンライン学習部門のインターンとして、社内の部門横断チームと協働しました。'
    ),
    p: L(
      'Total 900 jam membangun modul pembelajaran dan menguji platform e-learning, termasuk review UI/UX materi matematika. Di sela proyek, saya mengikuti enam pelatihan soft skill (skripsi, personal branding, kecerdasan emosional, dan bahasa Inggris untuk karier) serta kursus English for Business Professionals and AI selama 1 bulan.',
      'A total of 900 hours building a learning module and testing the e-learning platform, including UI/UX review of the maths material. Alongside the project I joined six soft skill trainings (thesis writing, personal branding, emotional intelligence, English for careers) and a 1-month English for Business Professionals and AI course.',
      '合計900時間をかけて学習モジュールを構築し、e-ラーニングプラットフォームをテストしました。数学教材のUI/UXレビューも含みます。プロジェクトと並行して、卒論、パーソナルブランディング、感情知性、キャリアのための英語など6つのソフトスキル研修と、1か月のEnglish for Business Professionals and AIコースも受講しました。'
    ),
    h: L(
      '1 modul pembelajaran lengkap berisi 1 materi matematika tergamifikasi, sertifikat magang (28 Des 2025), dan 7 sertifikat pelatihan.',
      '1 complete learning module containing 1 gamified mathematics material, the internship certificate (28 Dec 2025) and 7 training certificates.',
      'ゲーミフィケーションを取り入れた数学教材1点を含む学習モジュール1式、インターン修了証(2025年12月28日)、研修修了証7枚を得ました。'
    ),
    numbers: [
      { v: '900', l: L('jam', 'hours', '時間') },
      { v: '1', l: L('modul lengkap', 'complete module', '完成モジュール') },
      { v: '7', l: L('sertifikat pelatihan', 'training certificates', '研修修了証') },
      { v: '5', l: L('bulan', 'months', 'か月') }
    ],
    tech: ['E-learning', 'Gamification', 'UI/UX review', 'Platform testing', 'MSIB Batch 3'],
    note: L('Berkas proyek bersifat milik perusahaan dan dibuka hanya atas izin perusahaan. Sertifikat dapat dilihat di bawah.', 'Project files belong to the company and are opened only with its permission. Certificates are shown below.', 'プロジェクト資料は会社の所有物で、会社の許可がある場合のみ公開します。修了証は下に掲載しています。'),
    classified: true,
    images: ['vinix-internship', 'vinix-independent-study', 'vinix-softskill-1', 'vinix-softskill-2', 'vinix-softskill-3', 'vinix-softskill-4', 'vinix-softskill-5', 'vinix-softskill-6', 'vinix-english-ai']
  },
  {
    id: 'm05',
    num: 5,
    cats: ['res'],
    title: L('Riset Berdana LPPM di UNESA', 'LPPM-Funded Research at UNESA', 'UNESAのLPPM助成研究'),
    tag: L('Research Leader', 'Research Leader', '研究リーダー'),
    period: L('Jul sampai Nov 2025', 'Jul to Nov 2025', '2025年7月〜11月'),
    k: L(
      'Proyek riset STEM Education berdana fakultas (LPPM) yang berfokus pada pengembangan pendidikan matematika.',
      'A faculty-funded (LPPM) research project in STEM Education, focused on mathematics education development.',
      '数学教育の開発に焦点を当てた、学部助成(LPPM)のSTEM教育研究プロジェクトです。'
    ),
    r: L(
      'Research leader yang memimpin tim 5 orang: mengelola jadwal, pengumpulan data, analisis, dan pelaporan.',
      'Research leader who led a 5-member team, managing the timeline, data collection, analysis and reporting.',
      '5人のチームを率いる研究リーダーとして、スケジュール、データ収集、分析、報告を管理しました。'
    ),
    p: L(
      'Berjalan 5 bulan. Materi diuji di 1 kelas berisi sekitar 30 siswa, lalu data dianalisis dan dilaporkan.',
      'Ran for 5 months. The materials were tested in 1 class of about 30 students, then the data was analysed and reported.',
      '5か月間実施しました。教材は約30人のクラス1つで試行し、データを分析して報告しました。'
    ),
    h: L(
      '1 artikel ilmiah dan 1 paket pembelajaran lengkap yang terdaftar sebagai Hak Cipta.',
      '1 scientific article and 1 complete learning package registered as a copyright.',
      '学術論文1本と、著作権として登録された学習パッケージ1式を成果としました。'
    ),
    numbers: [
      { v: '5', l: L('anggota tim', 'team members', 'チームメンバー') },
      { v: '5', l: L('bulan', 'months', 'か月') },
      { v: '30', l: L('siswa uji coba', 'students in trial', '試行の生徒') },
      { v: '1', l: L('hak cipta', 'copyright', '著作権') }
    ],
    tech: ['Project management', 'Data analysis', 'STEM Education', 'FloodGuard'],
    note: L('Proyek tim. Saya ketuanya.', 'Team project. I was the leader.', 'チームプロジェクトで、私がリーダーでした。'),
    images: ['doc-hki-floodguard']
  },
  {
    id: 'm06',
    num: 6,
    cats: ['glob'],
    title: L('Alioth Academy dan Rubik Cheng', 'Alioth Academy and Rubik Cheng', 'Alioth AcademyとRubik Cheng'),
    tag: L('Founder, Owner, Instructor', 'Founder, Owner, Instructor', '創業者・オーナー・講師'),
    period: L('Jun 2022 sampai sekarang', 'Jun 2022 to present', '2022年6月〜現在'),
    k: L(
      'Sejak 2022 saya menjalankan sekolah speedcubing (Alioth Academy) dan toko puzzle hibrida (Rubik Cheng) di Surabaya.',
      'Since 2022 I have run a speedcubing school (Alioth Academy) and a hybrid puzzle shop (Rubik Cheng) in Surabaya.',
      '2022年から、スラバヤでスピードキューブのスクール(Alioth Academy)とハイブリッド型パズルショップ(Rubik Cheng)を運営しています。'
    ),
    r: L(
      'Founder, owner, dan instruktur: mengajar, mengelola operasional, dan menjalankan pemasaran digital.',
      'Founder, owner and instructor: teaching, managing operations and running digital marketing.',
      '創業者、オーナー、講師として、指導、運営管理、デジタルマーケティングを担当しています。'
    ),
    p: L(
      'Kelas privat dan tatap muka 6 hari seminggu dengan kurikulum dari dasar sampai teknik kompetitif, ditambah mentoring dan acara kompetisi.',
      'Private and on-site classes 6 days a week, with a curriculum from basics to competitive technique, plus mentoring and competition events.',
      '基礎から競技テクニックまでのカリキュラムで、個人レッスンと対面レッスンを週6日行い、メンタリングや競技イベントも実施しています。'
    ),
    h: L(
      'Melatih 70+ siswa dari dalam dan luar negeri. Akun Instagram Rubik Cheng memiliki 2.233 pengikut.',
      'Coached 70+ domestic and international students. The Rubik Cheng Instagram shop has 2,233 followers.',
      '国内外の生徒70人以上を指導しました。Rubik ChengのInstagramショップのフォロワーは2,233人です。'
    ),
    numbers: [
      { v: '70+', l: L('siswa terlatih', 'students coached', '指導した生徒') },
      { v: '4+', l: L('tahun berjalan', 'years running', '運営年数') },
      { v: '6', l: L('hari mengajar per minggu', 'teaching days per week', '週の指導日数') },
      { v: '2,233', l: L('pengikut toko', 'shop followers', 'ショップのフォロワー') }
    ],
    tech: ['Curriculum design', 'Digital marketing', 'Algorithms', 'Operations'],
    note: L('Sumber: CV, LinkedIn, dan profil Instagram.', 'Source: CV, LinkedIn and Instagram profile.', '出典:CV、LinkedIn、Instagramプロフィール。'),
    images: ['kg-19', 'kg-20', 'kg-21', 'kg-22', 'kg-23']
  },
  {
    id: 'm07',
    num: 7,
    cats: ['glob'],
    title: L('Competitive Speedcuber di WCA', 'Competitive Speedcuber at WCA', 'WCAの競技スピードキューバー'),
    tag: L('Individual Competitor', 'Individual Competitor', '個人競技者'),
    period: L('Jan 2017 sampai Agu 2024', 'Jan 2017 to Aug 2024', '2017年1月〜2024年8月'),
    k: L(
      'Kompetitor World Cube Association selama lebih dari 7 tahun pada kategori 3x3 dan 2x2.',
      'World Cube Association competitor for over 7 years in the 3x3 and 2x2 categories.',
      '3x3と2x2の種目で7年以上、World Cube Association(WCA)の競技者として活動しました。'
    ),
    r: L(
      'Kompetitor individu: berlatih setiap hari dan mengikuti kejuaraan nasional dan internasional.',
      'Individual competitor: trained daily and entered national and international championships.',
      '個人競技者として、毎日練習し、国内外の選手権に出場しました。'
    ),
    p: L(
      'Menguasai 100+ algoritma (misalnya metode CFOP), membangun pengenalan pola dan ketenangan di bawah tekanan lewat latihan yang konsisten.',
      'Mastered 100+ algorithms (for example the CFOP method) and built pattern recognition and calm under pressure through steady practice.',
      'CFOP法をはじめ100以上のアルゴリズムを習得し、地道な練習でパターン認識と重圧下での落ち着きを身につけました。'
    ),
    h: L(
      'Rekor pribadi 7,69 detik. Berkompetisi di Indonesian Championship 2022 (Jakarta) dan WCA World Championship 2023 (Incheon, Korea Selatan).',
      'Personal best of 7.69 seconds. Competed at the Indonesian Championship 2022 (Jakarta) and the WCA World Championship 2023 (Incheon, Korea).',
      '自己ベストは7.69秒。Indonesian Championship 2022(ジャカルタ)とWCA World Championship 2023(韓国・仁川)に出場しました。'
    ),
    numbers: [
      { v: '7.69s', l: L('rekor pribadi', 'personal best', '自己ベスト') },
      { v: '7+', l: L('tahun berkompetisi', 'years competing', '競技年数') },
      { v: '100+', l: L('algoritma', 'algorithms', 'アルゴリズム') },
      { v: '2023', l: L('WCA World Championship', 'WCA World Championship', 'WCA世界選手権') }
    ],
    tech: ['CFOP method', 'Pattern recognition', 'Deliberate practice'],
    note: L('Keterampilan yang berkembang menjadi Alioth Academy.', 'The skill that grew into Alioth Academy.', 'Alioth Academyへと発展したスキルです。'),
    images: ['kg-12', 'kg-13', 'kg-14', 'kg-15', 'kg-16', 'kg-17', 'kg-18']
  },
  {
    id: 'm08',
    num: 8,
    cats: ['glob'],
    title: L('Program Global: Jepang, Taiwan, Singapura, Indonesia, Rusia', 'Global Programmes: Japan, Taiwan, Singapore, Indonesia, Russia', 'グローバルプログラム:日本、台湾、シンガポール、インドネシア、ロシア'),
    tag: L('Delegasi dan Peserta Terpilih', 'Delegate and Selected Participant', '代表・選抜参加者'),
    period: L('2023 sampai 2026', '2023 to 2026', '2023年〜2026年'),
    k: L(
      'Eksposur akademik dan rekayasa lintas negara melalui lima program: (1) Mitsui & Co. UTokyo Winter Program, Tokyo, Jan 2023. (2) International gPBL STEM Automation Workshop, National Taipei University of Technology, Jan 2025. (3) NUS-AUN Asian Undergraduate Symposium, Singapura, Jul 2025. (4) UI Computer Science Advanced Camp dan HackFest, Depok, Des 2025. (5) Summer University di Ural Federal University dan SPbU, Rusia, Jul 2026.',
      'Cross-country academic and engineering exposure through five programmes: (1) Mitsui & Co. UTokyo Winter Program, Tokyo, Jan 2023. (2) International gPBL STEM Automation Workshop, National Taipei University of Technology, Jan 2025. (3) NUS-AUN Asian Undergraduate Symposium, Singapore, Jul 2025. (4) UI Computer Science Advanced Camp and HackFest, Depok, Dec 2025. (5) Summer University at Ural Federal University and SPbU, Russia, Jul 2026.',
      '5つのプログラムを通じた国境を越える学びと工学の経験です。(1)三井物産・東京大学ウィンタープログラム(東京、2023年1月)。(2)国立台北科技大学の国際gPBL STEMオートメーションワークショップ(2025年1月)。(3)NUS-AUN Asian Undergraduate Symposium(シンガポール、2025年7月)。(4)インドネシア大学のComputer Science Advanced CampとHackFest(デポック、2025年12月)。(5)ウラル連邦大学とサンクトペテルブルク大学のSummer University(ロシア、2026年7月)。'
    ),
    r: L(
      'Delegasi dan peserta terpilih pada setiap program.',
      'Delegate and selected participant in every programme.',
      '各プログラムで代表または選抜された参加者として参加しました。'
    ),
    p: L(
      'Mitsui: 1 dari 13 finalis dari sekitar 500 pendaftar, kunjungan kampus dan industri di Tokyo. Taipei Tech: 50 jam akademik (24 jam praktik lab), tim 4 negara membangun prototipe otonom dengan Arduino, Raspberry Pi, dan Python. NUS-AUN: kerja tim, hackathon, dan kompetisi seed grant, serta Silver Award SKILIO. UI: kamp AI dan Software Engineering serta hackathon bersama Team 9. Rusia: kursus Information Technologies and AI (Computer Science Track) dan proyek HackAtom.',
      'Mitsui: 1 of 13 finalists from about 500 applicants, with campus and industrial tours in Tokyo. Taipei Tech: 50 academic hours (24 of hands-on lab work), a 4-country team built an autonomous prototype with Arduino, Raspberry Pi and Python. NUS-AUN: teamwork, hackathon and seed grant competition, plus the SKILIO Silver Award. UI: AI and Software Engineering camp and a hackathon with Team 9. Russia: course in Information Technologies and AI (Computer Science Track) and the HackAtom project.',
      '三井:約500人の応募者から13人のファイナリストの1人に選ばれ、東京でキャンパスと産業の見学を行いました。台北科技大学:50時間(うち実習24時間)で、4か国混成チームがArduino、Raspberry Pi、Pythonで自律型プロトタイプを製作しました。NUS-AUN:チームワーク、ハッカソン、シード助成金コンペに加え、SKILIO銀賞を受賞しました。UI:AIとソフトウェア工学のキャンプと、Team 9でのハッカソン。ロシア:情報技術とAI(コンピュータサイエンストラック)のコースとHackAtomプロジェクト。'
    ),
    h: L(
      '5 program internasional terselesaikan, termasuk 1 prototipe tim 4 negara, 1 Silver Award dari NUS School of Computing, dan penyelesaian kursus serta proyek HackAtom di Rusia.',
      '5 international programmes completed, including 1 four-country team prototype, 1 Silver Award from NUS School of Computing, and completion of the course and HackAtom project in Russia.',
      '5つの国際プログラムを修了。4か国混成チームのプロトタイプ1点、NUS School of Computingの銀賞1つ、ロシアでのコースとHackAtomプロジェクトの修了が含まれます。'
    ),
    numbers: [
      { v: '13', l: L('finalis dari ~500 pendaftar', 'finalists from ~500 applicants', '約500人中13人のファイナリスト') },
      { v: '4', l: L('negara dalam satu tim', 'countries in one team', '1チームの国数') },
      { v: '50', l: L('jam akademik', 'academic hours', '学習時間') },
      { v: '5', l: L('program internasional', 'international programmes', '国際プログラム') }
    ],
    tech: ['Arduino', 'Raspberry Pi', 'Python', 'Hackathon', 'AI and Software Engineering'],
    note: L('Data pribadi pada sertifikat telah disensor.', 'Personal details on certificates are removed.', '証明書の個人情報は削除してあります。'),
    images: ['kg-26', 'kg-27', 'kg-28', 'kv-taipei-2025', 'kg-30', 'kv-aus-2025', 'kv-skilio-cert', 'photo-skilio-desk', 'kv-ui-camp-2025', 'kg-24', 'kg-32', 'kg-25', 'kg-31', 'kv-summer-2026', 'kv-hackatom-2026', 'kg-29']
  }
];
