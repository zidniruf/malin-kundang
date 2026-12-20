# Chapter 2 — Perjalanan Merantau

Alur kapal diperbarui 14 Desember 2026: kamera mengikuti Malin di dalam
ruang muatan sejak pembuka sampai pekerjaan setelah badai selesai. Dari
ringkasan Chapter 1 pilih **Lanjut ke Chapter 2** untuk langsung masuk
cinematic kapal, tanpa popup pengantar tambahan. Narasi `chapter2-01-pengantar`
diputar pada cinematic dan dihentikan saat intro berakhir atau scene keluar.
Di `npm run dev`, `?chapter=2` membuka awal chapter dengan selendang, bekal,
dan nol koin. Pintasan ini tidak tersedia dalam build produksi.

## Alur yang dapat dimainkan

Babak pelayaran diubah 18 Desember 2026 (lihat `docs/alur-chapter2-3.md`):

1. **Intro sinematik.** Dua adegan samping (kapal meninggalkan kampung; Malin dan kapten di geladak,
   `src/game/chapter2/intro.js`), lalu pandangan dari belakang roda kemudi (orang pertama) yang tenang selama 9 detik. Pemain belum
   mengendalikan apa pun; tombol Jeda tetap tersedia.
2. **Mengemudi (40 detik).** Tiga karang pertama adalah latihan. Kapal dibelokkan dengan ← → untuk menghindari karang yang mendekat.
   Tabrakan mengurangi satu nyawa; nyawa habis mengulang tantangan dengan nyawa penuh. Dialog dan
   jeda menghentikan waktu. Kode: `src/game/chapter2/sailing.js` dan `ChapterTwoScene`.
3. **Sesudah badai.** Dialog dengan awak dan satu pilihan (karung awak dulu: +10 Peduli), lalu
   cinematic singkat merapikan muatan.
4. **Tiba di perantauan.** Kapten mengarahkan Malin ke mandor di gudang dermaga.
5. **Hari 1: kuli.** Pindahkan tiga karung dari tumpukan ke gudang: dekati karung, tekan Aksi
   (jongkok lalu dipanggul), bawa ke gudang, tekan Aksi lagi. Upah dua koin.
6. **Lapar.** Anak pelabuhan meminta bekal ikan. Berbagi memberi Peduli dan menambah `remember`.
7. **Beberapa bulan kemudian: lapak.** Antar tiga pesanan (kain, rempah, tembikar). Salah pembeli
   memberi petunjuk tanpa menghabiskan barang; barang bisa ditukar di lapak. Upah tiga koin per pesanan.
8. **Kembalian berlebih.** Mengembalikan memberi Jujur.
9. **Pelaut.** Titip tiga koin dan salam untuk Ibu (Bakti), atau tunda. Lalu ringkasan Chapter 2.
   Babak C (naik kelas) dan Chapter 3 belum dapat dimainkan.

Dev: `npm run dev` lalu `?chapter=2&tahap=arrival|work|trade` langsung ke tahap pelabuhan itu.

## Progres dan poin

`createChapterTwoState` menyalin progres Chapter 1 tanpa mengubah objek asal.
Inventory, koin, kebajikan, dan catatan Chapter 1 diteruskan. Nyawa diisi saat
mulai Chapter 2. Bekal serta selendang tetap di tas; peti dan pesanan memakai
slot tugas terpisah.

| Tindakan | Poin Chapter 2 |
| --- | --- |
| Membantu menyimpan peti pertama | +10 Peduli |
| Merapikan ketiga peti | +10 Peduli |
| Menerima pekerjaan awal | +5 Rendah Hati |
| Mengembalikan kelebihan pembayaran | +10 Jujur |
| Mengingat pesan Ibu di akhir | +10 Bakti |

Maksimal tambahan Chapter 2 adalah **45 poin**. ID hadiah `provisions` lama
dipakai untuk bantuan pertama agar save lama tidak mendapat hadiah ganda.
HUD memakai maksimum gabungan Chapter 1–2 (**110**); bintang akhir memakai
poin chapter ini. Penghasilan sembilan koin, atau sepuluh jika kelebihan uang
disimpan.

## Penyimpanan dan kontrol

Tetap satu slot browser `malin-kundang.chapter1.save.v1`. Save Chapter 2
memiliki `chapter: 2` dan divalidasi sebelum dibaca. Save Chapter 1 dan
Chapter 2 lama tetap diterima. Field baru `stormElapsed` dan `carryingCargo`
bersifat opsional pada loader untuk kompatibilitas.

Autosave dilakukan saat pergantian tahap, perubahan tugas, dan setiap lima
detik selama tantangan badai. Simpan/muat memulihkan waktu tantangan, peti
yang dibawa, dan peti yang sudah disimpan. Posisi muatan bergerak diturunkan
dari waktu tantangan. Cinematic diulang dari awal tahap jika dimuat; simpan
manual tersedia setelah cinematic dan dialog selesai, saat Malin berpijak.
Kegagalan autosave tampil sebagai notifikasi. Tidak ada sinkronisasi perangkat.

Kontrol keyboard: A/D atau panah kiri/kanan, Space/↑ untuk lompat, E untuk
aksi, angka 1–3 untuk pilihan, Esc untuk jeda. Kontrol sentuh memakai tombol
gerak, Lompat, dan Aksi. Rotasi portrait pada perangkat sentuh menjeda scene;
kembali ke landscape melanjutkan.

## Validasi pembaruan interior

Pengujian browser menggunakan Chrome headless. Pengujian mempercepat waktu
cinematic dan menempatkan karakter di dekat target lewat instance mode dev;
interaksi angkat/letakkan dan gerak menggunakan input keyboard. Ini bukan
satu sesi berjalan manual dari awal sampai akhir, dan bukan pengujian HP fisik.
Bukti visual pembaruan berada di `docs/screenshots/chapter2-hold-*.png`.
Bukti `chapter2-gameplay-*.png` lama merekam versi dek sebelum perubahan ini.

- Build, lint, dan pemeriksaan whitespace lulus. Peringatan bundle JavaScript
  lebih dari 500 kB masih ada.
- Desktop 1280×720: cinematic dapat dijeda; perubahan suasana, peti bergerak,
  input jalan/lompat, benturan dan jeda kebal, transisi reda, angkat/simpan tiga
  peti, simpan/muat sambil membawa peti, hadiah sekali, serta akses pelabuhan
  setelah merapikan lulus tanpa exception JavaScript.
- Emulasi HP 800×360: tombol jalan/lompat, ambil/simpan peti, jeda portrait
  360×800, kelanjutan landscape, dan pengulangan tantangan saat nyawa habis
  lulus. Tidak ada overflow horizontal atau exception JavaScript.
- Loader menerima save lama tanpa field baru; menolak waktu negatif, ID peti
  duplikat, dan peti yang sekaligus dibawa serta sudah disimpan. State sumber
  Chapter 1 tidak diubah ketika membuat state Chapter 2.
