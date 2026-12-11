# Pamit Day 2 dan akhir Chapter 1 — 11 Desember 2026

## Alur

1. Penjual ikan menampilkan ikon bekal pada dialog pemberian. Setelah dialog,
   gambar bekal bergerak dari penjual menuju Malin, masuk inventory sekali,
   notifikasi berikon tampil, dan aturan +5 Rendah Hati diberikan sekali.
2. Caping di tas dapat dikembalikan kepada nelayan. Dialog menampilkan ikon,
   gambar bergerak menuju nelayan, caping keluar dari inventory, tercatat di
   `returnedItems`, dan mendapat +5 Peduli/+5 Jujur. Dialog pamit menyusul.
   Tanpa caping, Malin tetap dapat berpamitan kepada nelayan sekali.
3. Setelah menerima bekal, Kapten di x7130 menawarkan dialog keberangkatan.
   Setelah dialog selesai, layar memudar menuju `DepartureScene`.
4. Malin berjalan ke titian, naik kapal, menoleh ke kampung, kemudian kapal
   bergerak menjauh bersama Malin. Kontrol gameplay disembunyikan selama adegan.
5. Adegan selesai menetapkan `chapter1Completed`, lalu mengirim salinan progres
   ke React. Ringkasan menampilkan empat nilai kebajikan, total/maksimal 65,
   bintang (1: selesai, 2: ≥60%, 3: ≥90%), dan isi tas termasuk jumlah koin.
6. Tombol Lanjut membuka judul/narasi Chapter 2 — Perjalanan Merantau.
   Gameplay Chapter 2 belum dibuat, sesuai lingkup yang dipilih pengguna.
   Ringkasan bisa dibuka kembali dari pembuka Chapter 2.

Progres akhir/ringkasan tetap berada di memori sesi. Progres gameplay sekarang
dapat disimpan manual lewat menu jeda dan dimuat kembali lintas refresh.
Skor pada titik mulai dev tidak meniru poin dari misi sebelumnya yang dilewati.

## Aset dan implementasi

- Aset bekal/caping sudah tersedia; kini semua item cerita ikut startup preload
  dan preload Phaser agar siap saat animasi penyerahan.
- `Chapter1Story.js`: dialog, penyerahan gambar, pamit nelayan, dan kapten Day 2.
- `DepartureScene.js`: adegan memakai ulang kapal, dermaga, rumah, laut, awan,
  serta animasi Malin berbuntalan yang sudah tersedia. Tidak menghasilkan aset baru.
- `ChapterTransition.jsx`: ringkasan/bintang/inventory dan pembuka Chapter 2.
- `PhaserGame.jsx`: registrasi scene, ikon dialog, event selesai, serta jeda
  scene keberangkatan saat perangkat sentuh berorientasi portrait.

## Verifikasi

- `npm run lint` dan `npm run build` lulus. Peringatan bundle besar masih ada.
- Chrome headless 1280×720: mulai `?bagian=pamit`, interaksi penjual memberi
  bekal dan ikon termuat; pengembalian caping menghapus item, mencatat
  pengembalian, menandai pamit, dan memberikan poin sesuai aturan.
- Melanjutkan dengan dialog kapten, cinematic, ringkasan, dan tombol pembuka
  Chapter 2 berhasil. Selendang/bekal tetap ada di salinan progres akhir.
- Chrome headless 800×360: ringkasan berada di dalam viewport dan tidak ada
  overflow horizontal. Kartu memiliki fallback scroll pada layar pendek.
- Ringkasan aktual diuji dengan total 39/65 dan 65/65: masing-masing
  menampilkan dua dan tiga bintang. Uji alur 15/65 menampilkan satu bintang.
- Uji memindahkan Malin antar-NPC untuk mempercepat verifikasi; bukan bukti
  seluruh perjalanan dari awal Chapter 1 atau pengujian perangkat fisik.

## Pintasan development

- `?bagian=pamit`: dekat pedagang, sudah memiliki selendang dan caping.
- `?bagian=naik-kapal`: dekat kapten, sudah memiliki selendang dan bekal.

## Perbaikan cinematic berhenti saat sprite gagal dimuat

- Reproduksi kegagalan request `malin-opening-spritesheet.png` menghasilkan
  `Cannot read properties of undefined (reading 'duration')` saat animasi mulai.
  `create()` terhenti sebelum caption, titian, dan tween kapal dipasang.
- Sheet keberangkatan kini ikut startup preload dan mekanisme coba lagi loading.
- Scene memeriksa seluruh frame sebelum membuat/memutar animasi. Jika sheet
  keberangkatan tidak tersedia, Malin memakai animasi gameplay untuk berjalan
  dan idle di kapal; pose lambaian/buntalan tidak tersedia dalam cadangan ini.
  Jika kedua sheet gagal, UI menampilkan pesan gagal muat agar tidak diam membeku.
- Lint/build lulus. Uji browser normal memeriksa Malin naik ke container kapal,
  kapal dan air bergerak sementara dermaga/rumah tetap, lalu ringkasan muncul.
- Uji browser dengan sheet keberangkatan sengaja dihilangkan juga lulus:
  tekstur Malin menggunakan `malin`, kapal tetap bergerak, dan ringkasan muncul.

## Revisi gerak keberangkatan

- Kamera tetap selama boarding dan pelayaran. Rumah dan dermaga berada dalam
  satu container daratan yang tidak digerakkan; tween dermaga ke kiri dihapus.
- Kapal bergerak menjauh selama 6,5 detik. Container visual kapal bergoyang
  ringan terhadap lintasannya, sehingga Malin dan dek tetap bergerak bersama.
- Malin memainkan animasi berpamitan penuh sebelum kapal berangkat; tekstur
  laut mengalir pelan tanpa menggeser daratan.
- Usulan aset berikut belum dibuat: panorama pesisir kampung untuk latar jauh,
  buih jejak kapal transparan, serta pose Ibu melambaikan tangan di dermaga.
  Buat pesisir terpisah dari langit/air agar bisa digunakan dalam beberapa shot.
- Verifikasi revisi: lint/build lulus. Chrome headless 1280×720 memeriksa
  posisi rumah/dermaga tetap, posisi kapal berubah, tekstur air bergerak,
  Malin berada dalam container kapal, dan ringkasan muncul setelah selesai.
