import { profileVideo } from '../config.js';
const L = (id, en, ja) => ({ id, en, ja });

export const gallery = [
  { img: 'kg-01', g: 'class', cap: L('Prototipe INTEL-C: rumah cerdas dengan kontrol lingkungan, skala 1:50', 'INTEL-C prototype: smart home with environmental control, scale 1:50', 'INTEL-Cのプロトタイプ:環境制御付きスマートホーム(縮尺1:50)') },
  { img: 'kg-02', g: 'class', cap: L('Design a Smart City: kolase proyek kelas 11 Science 2 dan Social 1', 'Design a Smart City: project collage, Grade 11 Science 2 and Social 1', 'Design a Smart City:11年生Science 2とSocial 1のプロジェクト集') },
  { img: 'kg-03', g: 'class', cap: L('Dokumentasi kelas 11 Social 1 saat magang mengajar', 'Grade 11 Social 1 classroom documentation during the teaching internship', '教育実習中の11年生Social 1の授業記録') },
  { img: 'kg-05', g: 'class', cap: L('TEMPLE ZONE: uji coba VR, proposal riset, dan Gold Award FISME 2026', 'TEMPLE ZONE: VR trials, research proposal and the FISME 2026 Gold Award', 'TEMPLE ZONE:VR試行、研究計画書、FISME 2026金賞') },
  { img: 'kg-06', g: 'class', cap: L('Pertemuan daring tim riset', 'Online research team meeting', 'オンラインでの研究チーム会議') },
  { img: 'kg-07', g: 'class', cap: L('The Mighty: poster dan cuplikan game VR', 'The Mighty: poster and VR game scene', 'The Mighty:ポスターとVRゲームの場面') },
  { img: 'kg-04', g: 'campus', cap: L('Kolase Mathematical Analysis and Geometry Day', 'Mathematical Analysis and Geometry Day collage', 'Mathematical Analysis and Geometry Dayのコラージュ') },
  { img: 'kg-08', g: 'campus', cap: L('Banwas PEMIRA 2023, pengawasan pemilihan raya mahasiswa', 'Banwas PEMIRA 2023, student election oversight', 'PEMIRA 2023 Banwas(学生選挙の監督)') },
  { img: 'kg-09', g: 'campus', cap: L('Relawan MCR dan LRP 2023', 'MCR and LRP 2023 volunteer', 'MCR・LRP 2023のボランティア') },
  { img: 'kg-10', g: 'campus', cap: L('UNIOM 2023, Upgrading Unit of Matrika', 'UNIOM 2023, Upgrading Unit of Matrika', 'UNIOM 2023(Upgrading Unit of Matrika)') },
  { img: 'kg-11', g: 'campus', cap: L('Origamipa 2023', 'Origamipa 2023', 'Origamipa 2023') },
  { img: 'kg-12', g: 'cube', cap: L('Arena WCA World Championship 2023, Incheon', 'WCA World Championship 2023 arena, Incheon', 'WCA世界選手権2023の会場(仁川)') },
  { img: 'kg-13', g: 'cube', cap: L('WCA World Championship 2023 bersama delegasi Indonesia', 'WCA World Championship 2023 with the Indonesian delegation', 'インドネシア代表団とWCA世界選手権2023') },
  { img: 'kg-14', g: 'cube', cap: L('Bendera negara peserta WCA World Championship 2023', 'Flags of the WCA World Championship 2023 nations', 'WCA世界選手権2023の参加国の旗') },
  { img: 'kg-15', g: 'cube', cap: L('Tim Indonesia di WCA World Championship 2023', 'Team Indonesia at the WCA World Championship 2023', 'WCA世界選手権2023のインドネシア代表') },
  { img: 'kg-16', g: 'cube', cap: L('Indonesian Championship 2022, Jakarta', 'Indonesian Championship 2022, Jakarta', 'Indonesian Championship 2022(ジャカルタ)') },
  { img: 'kg-17', g: 'cube', cap: L('Sesi penghargaan bersama sesama cuber', 'Award moment with fellow cubers', '仲間のキューバーと表彰の場面') },
  { img: 'kg-18', g: 'cube', cap: L('Auditorium kompetisi speedcubing', 'Speedcubing competition auditorium', 'スピードキューブ大会の会場') },
  { img: 'kg-19', g: 'cube', cap: L('My Rubik\'s Cube Journey, 2017 sampai 2024', 'My Rubik\'s Cube Journey, 2017 to 2024', 'My Rubik\'s Cube Journey(2017〜2024年)') },
  { img: 'kg-20', g: 'cube', cap: L('Logo Alioth Academy', 'Alioth Academy logo', 'Alioth Academyのロゴ') },
  { img: 'kg-21', g: 'cube', cap: L('Logo Rubik Cheng', 'Rubik Cheng logo', 'Rubik Chengのロゴ') },
  { img: 'kg-22', g: 'cube', cap: L('Dinding tanda tangan: Who is your cubing idol?', 'Signature wall: Who is your cubing idol?', 'サインウォール:Who is your cubing idol?') },
  { img: 'kg-23', g: 'cube', cap: L('One Month Recap: mentoring dan kompetisi', 'One Month Recap: mentoring and competition', 'One Month Recap:メンタリングと競技') },
  { img: 'kg-24', g: 'global', cap: L('HackFest Fasilkom UI bersama Team 9', 'HackFest at Fasilkom UI with Team 9', 'Team 9でのFasilkom UI HackFest') },
  { img: 'kg-25', g: 'global', cap: L('Forum Summer Academy 2026 di St. Petersburg', 'Summer Academy 2026 forum in St. Petersburg', 'サンクトペテルブルクのSummer Academy 2026フォーラム') },
  { img: 'kg-26', g: 'global', cap: L('Desember 2022 di Jepang', 'December 2022 in Japan', '2022年12月の日本') },
  { img: 'kg-27', g: 'global', cap: L('Salju dan kota di Jepang', 'Snow and city scenes in Japan', '日本の雪景色と街') },
  { img: 'kg-28', g: 'global', cap: L('gPBL STEM Automation di Taipei Tech', 'gPBL STEM Automation at Taipei Tech', '台北科技大学のgPBL STEMオートメーション') },
  { img: 'kg-29', g: 'global', cap: L('Hack The World BINUS: Team 9, Top 3 dan Top 5', 'Hack The World BINUS: Team 9, Top 3 and Top 5', 'Hack The World BINUS:Team 9、第3位と第5位') },
  { img: 'kg-30', g: 'global', cap: L('NUS, Asian Undergraduate Symposium 2025', 'NUS, Asian Undergraduate Symposium 2025', 'NUS、Asian Undergraduate Symposium 2025') },
  { img: 'kg-31', g: 'global', cap: L('Summer University di Rusia', 'Summer University in Russia', 'ロシアのSummer University') },
  { img: 'kg-32', g: 'global', cap: L('UI AI Center of Excellence, CS Advanced Camp', 'UI AI Center of Excellence, CS Advanced Camp', 'UI AI Center of Excellence(CS Advanced Camp)') },
  { img: 'me-batman', g: 'me', cap: L('Potret bergaya noir', 'Noir-style portrait', 'ノワール調のポートレート') },
  { img: 'me-skilio', g: 'me', cap: L('Silver Award SKILIO 2025 di depan gedung Matematika UNESA', 'SKILIO 2025 Silver Award in front of the UNESA Mathematics building', 'UNESA数学棟の前でSKILIO 2025銀賞') },
  { img: 'me-basket', g: 'me', cap: L('Basket bersama teman kampus', 'Basketball with campus friends', 'キャンパスの友人とバスケットボール') },
  { img: 'me-car', g: 'me', cap: L('Foto malam hari bernuansa film analog', 'Night photo with an analog film look', 'フィルム風の夜の写真') },
  { img: 'me-piano', g: 'me', cap: L('Bermain piano', 'Playing the piano', 'ピアノを弾く') }
];

export const videos = [
  {
    id: 'profile',
    local: profileVideo || '',
    motion: true,
    url: '',
    title: L('Video profil Misel', 'Misel profile video', 'Miselのプロフィール動画'),
    poster: 'photo-portrait'
  }
];

export const dossierPages = 31;
export const cvSets = {
  ats: { pages: ['cv-ats-1', 'cv-ats-2'], file: 'assets/files/CV_ATS_Misel_Rajasyah_Hadi_Putra.pdf' },
  design: { pages: ['cv-non-1', 'cv-non-2', 'cv-non-3'], file: 'assets/files/CV_Misel_Rajasyah_Hadi_Putra_Design.pdf' }
};
