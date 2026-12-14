# Portfolio Misel Rajasyah Hadi Putra

Website portofolio statis bertema Dark Knight comic noir. HTML5 semantik, CSS modular, JavaScript ES module tanpa build step. Tiga bahasa: Indonesia, English, 日本語.

## Menjalankan lokal

```bash
python3 -m http.server 8080
```

Buka http://localhost:8080. Jangan buka index.html lewat file:// karena ES module butuh server.

## Deploy

**Vercel**: `vercel --prod` dari folder ini (atau impor repo, framework preset "Other", tanpa build command).

**Firebase Hosting**:
```bash
cp .firebaserc.example .firebaserc   # isi project ID
firebase deploy --only hosting,firestore:rules,storage
```

## Struktur

```
index.html
css/        base, layout, comic, components, overlays, responsive
js/main.js  titik masuk
js/config.js        firebaseConfig dan email admin
js/i18n/            ui.js (teks antarmuka ID/EN/JA), i18n.js
js/data/            missions, archive, media, site, image-sizes
js/modules/         render, viewer, guide, vault, cms, store, sound, fx, intro, contact, util
assets/img/full|thumb   gambar WebP hasil konversi seluruh PDF dan foto
assets/files/       CV ATS, CV desain, dossier 31 halaman (PDF)
```

## Mengedit konten

Tanpa Firebase: ubah file di `js/data/` (setiap teks berbentuk `L('indonesia', 'english', '日本語')`) dan teks antarmuka di `js/i18n/ui.js`. Caption galeri ada di `js/data/media.js`. Keterangan foto kegiatan disimpulkan dari isi kolase, silakan periksa dan koreksi.

Dengan Firebase (CMS langsung): lihat bagian berikut.

## Mengaktifkan Firebase (Firestore, Auth, Storage)

1. Buat project di console.firebase.google.com, tambahkan Web App, salin config ke `js/config.js`.
2. Aktifkan Authentication (Email/Password), buat satu akun dengan email yang sama dengan `adminEmail` dan verifikasi emailnya.
3. Aktifkan Firestore dan Storage, lalu deploy aturan: `firebase deploy --only firestore:rules,storage`. Aturan memberi akses baca publik dan tulis hanya untuk admin. Koleksi `messages` bisa diisi pengunjung tetapi hanya admin yang bisa membacanya.
4. Buka situs dan ketik `vault`, atau klik lambang di kiri-atas lima kali, atau buka `#vault`. Masuk dengan akun admin.

Koleksi: `missions`, `awards`, `copyrights`, `photos`, `videos`, `messages`. Dokumen dengan `docId` yang sama dengan entri bawaan (misalnya `m01`, `aw-skilio-2025`) menggantikan entri bawaan. Tanpa Firebase, situs tetap tampil penuh dari data lokal dan formulir kontak membuka aplikasi email.

## Video

Tautan Instagram, YouTube, Vimeo, dan berkas mp4 diubah otomatis menjadi pratinjau langsung. Tambahkan video lewat `js/data/media.js` (`videos`) atau Vault. Catatan: embed Instagram bisa diblokir pada jaringan atau peramban tertentu, tombol "Buka di sumber" selalu tersedia.

## Privasi

Alamat, tanggal lahir, email, dan nomor identitas pada sertifikat sudah disensor pada gambar. Halaman lampiran HKI yang memuat alamat rekan penulis tidak disertakan. Periksa kembali sebelum publikasi.

## Aksesibilitas

Skip link, landmark, fokus terlihat, navigasi keyboard penuh (tab, panah, Esc), focus trap pada dialog, `prefers-reduced-motion` mematikan intro dan efek gerak, target sentuh minimal 44px. Audit otomatis axe: 0 pelanggaran pada tab arsip.

## Sumber aset

Font (Anton, Bangers, Bebas Neue, Chakra Petch, Space Grotesk) di-host lokal dari paket Fontsource (lisensi OFL). Noto Sans JP dimuat dari Google Fonts untuk aksara Jepang.


## Pembaruan overhaul (Dark Knight edition)
- Palet: Obsidian/Midnight Slate/Tactical Graphite + Ice-Steel/Arc-Reactor Silver, Amber hanya aksen mikro. Tidak ada merah/kuning terang.
- Logo `MR` diganti lambang kelelawar geometris (heksagon). Navbar atas diganti **Utility Belt** radial (kiri-bawah) + altimeter gulir (kanan) + toggle ID/EN/JA + tombol musik/SFX di dalam belt.
- Musik: `js/modules/sound.js` (Web Audio, tanpa mp3), menyala setelah klik/sentuh pertama.
- Scroll-driven graphic novel: `js/modules/scrolly.js` (bingkai tinta, kabut parallax, reveal bertahap); armada animasi di `js/modules/fleet.js`; transisi sayap + hujan di `fx.js`.
- Misi: 8 misi (Shadow Monarch's Quadratic Dungeon dihapus). Misi tanpa media (mis. 04) menampilkan panel `[ CLASSIFIED ARCHIVE — 900 HOURS VERIFIED ]` (`js/modules/hud.js`).
- Video profil: isi `profileVideo` di `js/config.js` (mis. `assets/video/misel-profile.mp4`). Bila kosong/hilang/gagal diputar, otomatis memutar motion graphic Canvas 60fps (`motion.js`) dengan subtitle 3 bahasa.
- Sertifikat/HKI/CV selalu `object-fit: contain` (tidak terpotong). Teks `null` tidak pernah dirender.
- Publikasi: 4 judul terverifikasi + catatan "tersedia di LinkedIn dan atas permintaan" (tambah 5 judul sisanya di `js/data/archive.js`).
- Sertifikat AudiThink BAK 15 PKN STAN (Juara 3 esai) ditambahkan; nomor NPM penanda tangan disamarkan.
- Jalankan: `python3 -m http.server 8000` lalu buka http://localhost:8000
- Video profil Instagram dihapus; video profil kini selalu animasi Canvas (atau mp4 lokal bila `profileVideo` diisi).
- Gambar dari PDF: margin putih halaman dipangkas dan sudut dibulatkan; kertas sertifikat sengaja tetap putih agar teks terbaca.
- Menu belt menampilkan nama menu secara permanen saat terbuka; kartu bereaksi terhadap kursor (tilt 3D, sorotan, ripple).
