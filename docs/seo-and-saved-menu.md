# Pratinjau tautan, SEO, dan menu simpanan

Implementasi 12 Desember 2026. Domain mengikuti dokumentasi deployment:
`https://malin-kundang.rupp.my.id/`. Prosedur publikasi ada di
`docs/deploy-github-aapanel.md`.

## Metadata dan konten

- `index.html`: judul/deskripsi Indonesia, canonical, robots, Open Graph,
  Twitter large image card, dan JSON-LD WebSite/VideoGame. Metadata ada di HTML
  awal sehingga bot pratinjau tidak perlu menjalankan JavaScript.
- `public/assets/social/malin-kundang-preview.jpg`: JPEG 1200×630, sekitar
  211 KiB. Template di `art-source/social/share-card.html`; render melalui
  Chrome pada viewport 1200×630, tunggu semua gambar decode, lalu screenshot
  JPEG kualitas 90. Sumber HTML tidak disalin ke hasil build produksi.
- `public/panduan.html`: halaman statis yang dapat dibaca tanpa JavaScript,
  dengan pengantar cerita rakyat, status Chapter 1, nilai moral, kontrol,
  dan penjelasan penyimpanan. Terhubung dari tagline menu dan Tentang Game.
- `public/robots.txt` dan `public/sitemap.xml`: mengizinkan crawl dan memuat
  URL beranda serta panduan. Tidak ada ulasan, skor rating, atau klaim
  ketersediaan bab lanjutan yang dibuat-buat.

Jika domain berubah, perbarui URL absolut pada index, panduan, robots, dan sitemap.
Jangan memblokir aset atau halaman panduan di konfigurasi web server.

## Menu utama

Urutan tetap: Mulai Petualangan → Permainan Tersimpan → Pengaturan → Tentang Game.
Tombol Keluar dan panel penutup tab dihapus. Menu jeda masih memiliki tindakan
kembali ke menu utama.

Permainan Tersimpan selalu dapat dibuka. Slot kosong menampilkan pesan dan cara
menyimpan. Slot valid menampilkan hari, misi, waktu simpan, serta tombol lanjut.
Data dibaca ulang ketika membuka panel dan ketika melanjutkan, sehingga simpanan
lama dalam state React tidak dipakai apabila localStorage berubah. Format satu
slot lokal v1 dan proses Simpan Permainan pada menu jeda dipertahankan.

## Validasi

- Build dan lint lulus; peringatan chunk >500 kB tetap ada.
- HTML metadata dan JSON-LD berhasil diparse; XML sitemap valid; JPEG 1200×630.
- Chrome headless: menu selalu empat tombol, panel kosong bekerja, ringkasan
  simpanan valid tampil, dan Lanjutkan Permainan memulihkan misi `carry`,
  keranjang di punggung, serta posisi x=900 dari simpanan uji.
- Semua tombol menu berada di viewport pada 1280×720, 844×390, 568×320,
  dan 360×800. Ini emulasi ukuran viewport, bukan perangkat fisik.
- Bukti panel: `docs/screenshots/main-menu-saved-game.png`.

## Setelah deployment

1. Periksa URL publik `/`, `/panduan.html`, `/robots.txt`, `/sitemap.xml`, dan
   `/assets/social/malin-kundang-preview.jpg` mengembalikan 200 dengan tipe konten
   yang sesuai. Periksa source HTML, bukan hanya DOM sesudah JavaScript.
2. Verifikasi kepemilikan situs di Google Search Console, kirim `/sitemap.xml`,
   dan gunakan URL Inspection untuk meminta pengindeksan beranda dan panduan.
3. Uji share tautan publik. Platform dapat menyimpan cache pratinjau sebelumnya;
   perubahan metadata tidak selalu langsung memperbarui pesan yang sudah dikirim.

Tidak ada jaminan peringkat atau waktu pengindeksan. Situs lokal tidak dapat
diakses crawler publik. Fitur SEO ini perlu di-deploy sebelum diuji di Google
atau platform berbagi; tidak ada permintaan Search Console yang dikirim otomatis.

Acuan: [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide),
[JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics),
[Open Graph](https://ogp.me/).
