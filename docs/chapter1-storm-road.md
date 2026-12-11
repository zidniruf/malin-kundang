# Jalan setelah badai — 10 Desember 2026

`src/game/chapter1/StormRoad.js` memasang aset tambahan sekali saat progres
`stormNightPassed` aktif, termasuk ketika memulai dengan `?bagian=pagi` di mode dev.
Tidak mengganti layout dasar, NPC, atau checkpoint. Item memakai penempatan
tantangan tersendiri di `RoadItems.js`.

- Dua pohon tumbang di x1300 dan x4190: lebar visual 180 px, batang memakai collider
  padat dengan tinggi 18 px. Bisa dilompati/dipijak; daun tidak menghalangi pemain.
  Revisi 11 Desember: pohon pertama dipindah dari depan rumah ke jalan sesudah
  duri pertama, dengan jarak dari tikar/duri/penembak. Pangkal gambar tepat y600.
  Pohon kedua berada di antara kelapa dan pohon rindang sebelum pasar.
- Tiga genangan di x1580 (y600), x3570 (y540), dan x4540 (y600).
  Ketika kaki Malin berada di permukaan lumpur, kecepatan horizontal menjadi
  55% dari kecepatan normal. Lompatan dan panjat tetap memakai aturan sebelumnya.
- Lima kelompok ranting/pelepah dekoratif di sepanjang jalan dan bukit.
- Semua aset hanya muncul pada hari kedua. Belum ada celah papan/jembatan baru.

## Item untuk lompat dan panjat

- Koin pertama di dekat tali x1900; bakul di atas pulau opsional x2000.
- Koin bukit kiri di atas pulau x2960; koin seberang di jalur tali x3260.
- Caping di atas pulau seberang x3220. Koin celah dipindah ke x3090/y135,
  mengikuti lompatan antara dua pulau y280, jauh dari tajuk pohon x3430.
- Koin terakhir melayang di x4190/y390, di atas tengah batang tumbang kedua.
- Pengambilan memakai perpotongan gambar item dan badan Malin dengan toleransi
  6 px. Tidak lagi memakai jangkauan ekstra 40 px horizontal/46 px di atas kepala.
- Semua item berada di atas jangkauan berjalan pada pijakan terdekat. Bakul
  dan caping memerlukan akses ke pulau tinggi melalui tali, lalu lompatan.
- Poin Kebajikan tetap diberikan melalui aksi cerita/mengembalikan barang;
  benda yang dikumpulkan di dunia adalah koin dan barang warga.

Sumber dan proses konversi dicatat di `ASSET_PROVENANCE.md`.

## Verifikasi

- `npm run build` lulus; peringatan ukuran bundle besar masih ada.
- `npm run lint` lulus.
- Chrome headless desktop 1280×720: Day 2 menampilkan 10 objek badai;
  Day 1 menampilkan 0 dan controller belum aktif.
- Verifikasi integrasi awal: physics browser dengan langkah tetap 1/60 detik
  menunjukkan pengali lumpur 0,55 dan collider batang dapat dipijak.
- Setelah revisi posisi: physics lompatan asli (kecepatan -440, langkah 1/60 detik)
  diuji untuk ketujuh item dari ketinggian pijakan masing-masing: semuanya tidak
  terambil ketika diam/berjalan di bawahnya dan dapat diambil saat melompat.
  Uji ini menempatkan Malin langsung di pijakan; bukan bukti perjalanan penuh.
- Revisi 11 Desember: koin celah diuji dengan lompatan bergerak dari x3030/y280
  ke kanan (230 px/detik), dan berhasil terambil di lintasan antarpulau.
- Tampilan awal pagi diperiksa lewat screenshot browser.
- Revisi posisi diperiksa di jalan kampung, bukit, dan sebelum pasar pada
  1280×720. Bukti: `screenshots/chapter1-day2-jump-coin.png` dan
  `screenshots/chapter1-day2-high-items.png`. Item di atas pulau masuk layar
  saat kamera mengikuti Malin naik.

Belum diuji pada perangkat mobile fisik atau seluruh perjalanan secara manual.
