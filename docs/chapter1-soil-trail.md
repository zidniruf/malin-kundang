# Jalur tanah Chapter 1 — perbaikan lokal, 27 November 2026

Arahan pemilik proyek: rumah sampai pasar memakai tanah. Kayu/papan dermaga
baru dimulai setelah pasar. Tali harus bisa dipanjat.

## Urutan dan permukaan

| Lokasi | X | Permukaan/jalur |
| --- | --- | --- |
| Rumah Malin | 0–1280 | Tanah rumput; posisi rumah, Ibu dan spawn tetap |
| Jalan Kampung | 1280–2350 | Tanah bawah menerus; jalur atas opsional y290 dan tali |
| Jalur Bukit | 2350–4350 | Tanah naik bertahap 600 → 540 → 480; penyeberangan wajib y280; x3840–4540 jeda jalan rumput sebelum pasar |
| Pasar Ikan | 4350–5600 (pasir mulai 4540) | Daratan pasir; ada anak tangga tanah untuk kembali ke bukit |
| Dermaga Nelayan | 5600–7050 | Mulai papan kayu, nelayan, buruh dan perahu |
| Pelabuhan | 7050–8202 | Dermaga dan kapal dagang |

Batas area adalah penanda cerita; sambungan tanah/dermaga sedikit bertumpang
untuk menghindari celah visual. Tidak ada elemen lantai `dock-*` sebelum x5600.
Rute atas memakai pulau tanah terpisah yang dilompati, tanpa jembatan akar menyamping.

## Penataan visual terbaru

Rumah sampai pasar berlatar pegunungan/hutan. Semua sprite air (termasuk lapisan
ombak di depan tiang) dimulai pada x5600 dan mengikuti koordinat dunia, sehingga
parallax tidak dapat menggeser air ke celah jalur darat. Celah menampilkan lapisan
hutan bertingkat dengan gradasi bayangan lembah, bukan laut.

Bangunan gadang/rangkiang di jalur rintangan dihapus; pohon diperkecil dan diberi
jarak, dekorasi sekitar duri/tali dikurangi. Lapak pasar memiliki ruang terpisah.
Segmen tanah naik/turun bersambung pada ujungnya tanpa saling menimpa. Ujung
tekstur pada anak tangga pendek menyesuaikan lebar segmen, dan isian tanah memakai
fase tekstur yang sama agar sambungan tidak tampak sebagai kotak bertumpuk.
Pijakan bukit y480/y540 kini memakai `fill: false`: tidak ada kolom isian
tanah cokelat sampai bawah layar, meskipun pijakannya rendah. Daratan utama
y600 tetap memiliki isian, termasuk jalan berumput di bawah platform opsional.
Ruang di bawah pijakan tanpa jalur berumput menampilkan lembah hutan.
Posisi dan collider pijakan tetap sama.

## Layout hybrid dan jarak vertikal

Jalan Kampung memakai tanah bawah menerus sampai x2250. Platform opsional
x1810–2052 berada di y290 (310 px di atas tanah y600). Pemain dapat
melompat dari pulau menuju tangga bukit, melewati duri x2110. Ujung akar pulau menyisakan sekitar 203 px ruang
berjalan, lebih tinggi daripada Malin ±135 px. Tali x1900 menghubungkan kedua
jalur; jatuh dari sini mendarat di jalur bawah (tetap hindari duri).

Bukit naik dengan tangga 60 px ke y480. Lembah x2860–3210 tidak memiliki
lantai bawah: pemain memanjat tali x2855 ke pulau y280, melompat ke pulau kedua x3120 (y280, skala 0,65), lalu turun ke daratan kanan. Tali x3260 menyediakan akses untuk pulang.
Pulau hanya menyentuh bibir daratan kiri sepanjang 20 px, agar tidak tampak
bertumpuk di atas jalan bawah. Setelah itu tanah turun bertahap menuju pasar.

Kamera gameplay naik secara halus ketika kepala mendekati 20% sisi atas layar,
termasuk saat melompat di platform tinggi. Langit y0 menjadi batas atas. Saat
kembali ke tanah utama, framing kembali ke garis tanah 84%; kamera tidak
mengikuti pemain jatuh ke jurang. Framing awal dan cinematic tidak berubah.

## Aset dan konfigurasi

Sheet asli RGBA disimpan sebagai
`art-source/chapter-1/kit-source/sheets/jalur-tanah-akar.png` (S10).
`art-source/tools/build_chapter1_kit.py` mengekstrak elemen `trail-*` menjadi
WebP dan membangkitkan manifest `src/game/chapter1/kit.json`.

```bash
python3 art-source/tools/build_chapter1_kit.py --preview /tmp/malin-trail-kit
```

`layout.js` mengatur penempatan, `CLIMBABLE_ROPES`, `TRAIL_HAZARDS`, dan
`TRAIL_CHECKPOINTS`. Aset jalur baru otomatis masuk antrean startup loading.
NPC dan tujuan/dialog Ibu diselaraskan: mengantar ikan ke **pasar**.

## Kontrol dan physics

- Berjalan: A/D atau panah kiri/kanan.
- Lompat: Space; panah atas tetap melompat ketika jauh dari tali.
- Dekat tali: W/S atau panah atas/bawah untuk naik/turun. Di HP muncul dua
  tombol panjat tambahan. Lepaskan tombol gerak horizontal sebelum memanjat.
- Saat memanjat: A/D, tombol arah, atau Lompat untuk melepas tali. Di ujung
  atas, bergerak ke samping untuk mendarat di platform. Turun sampai bawah
  melepaskan tali otomatis.
- Saat memanjat gravitasi dan collision platform ditangguhkan untuk body
  pemain, lalu dipulihkan ketika lepas. Posisi collider disinkronkan dengan
  offset sprite agar tidak bergeser saat memanjat.
- Tanah bertingkat memiliki collision samping; pulau/jembatan akar tetap
  platform satu arah sehingga dapat dicapai dari bawah.
- Menyentuh duri atau jatuh kembali ke checkpoint terakhir yang benar-benar
  dicapai pada ketinggian lantainya. Checkpoint dapat aktif saat pergi/pulang.

Ini prototipe tali statis yang dipanjat, belum mekanik berayun. Sprite memakai
animasi yang sudah tersedia, belum memiliki animasi memanjat khusus. Belum
ada sistem nyawa, skor, membawa keranjang, jual-beli, atau penyelesaian misi.
Pekerjaan ini hanya mengubah versi lokal; publikasi dan push GitHub tidak
termasuk dalam instruksi perbaikan lokal ini.

## Verifikasi sebelum layout hybrid

Chrome headless melalui DevTools Protocol, 27 November 2026:

- Physics traversal dari spawn rumah x700 sampai pasar, dermaga dan pelabuhan
  x7400: lulus, memakai kontrol berjalan/lompat/panjat dan collision sebenarnya.
- Pulang dari sisi pasar melalui tangga tanah, turun lewat tali, melewati duri/celah
  hingga rumah x700: lulus.
- Panjat dengan tombol sentuh, W, panah atas/bawah dan lepas dengan D: lulus.
- Duri/jatuh memicu checkpoint dan memulihkan gravitasi: lulus.
- Tombol turun yang hilang saat mencapai tanah tidak meninggalkan input tertahan.
- Tombol sentuh muat dan tidak bertumpuk pada viewport 568×320.
- Kembali ke menu tanpa runtime exception: lulus.

Uji traversal menonaktifkan render scene selama simulasi physics untuk
menghindari keterlambatan renderer software headless; render diaktifkan kembali
untuk inspeksi screenshot. Ini bukan pengukuran performa GPU/perangkat fisik.
Build, ESLint, dan `git diff --check` lulus. Vite masih memperingatkan ukuran
chunk Phaser >500 kB.

Bukti visual:

- `screenshots/chapter1-soil-upper.png`: tanah atas, tali dan jembatan akar.
- `screenshots/chapter1-market-to-dock.png`: batas pasar di tanah menuju dermaga kayu.

Pemeriksaan penataan ulang: seluruh sprite laut terukur mulai x4900 dengan
scroll factor 1; tidak ada segmen tanah yang overlap secara horizontal.
Tujuh titik map dan viewport mobile dirender tanpa runtime exception. Traversal
rumah–pelabuhan, kembali dari pasar melalui tangga bukit/tali, duri, checkpoint,
dan kontrol 568×320 diuji ulang setelah perubahan segmen tanah dan lulus.

## Verifikasi layout hybrid

27 November 2026, Chrome headless/CDP dengan physics sebenarnya:

- Rute bawah x1800–2230 dapat dilalui; lompat duri tetap mendarat di tanah y600.
- Rute opsional: naik tali x1900 dari y600 ke y284, mendarat di platform y290,
  melewati jembatan akar, lalu turun ke tangga bukit: lulus.
- Rute wajib: naik tali x2855 ke y274, menyeberang pulau/jembatan y280,
  mendarat di bukit kanan, lalu mencapai pasar dan pelabuhan: lulus.
- Perjalanan pulang dari pasar lewat tangga dan tali seberang, serta turun
  ke bukit kiri: lulus. Duri/jatuh tetap memulihkan checkpoint/gravitasi.
- Puncak lompatan jalur tinggi tetap berada di dalam bingkai pada 1280×720,
  1024×768, 844×390, dan 568×320. Kamera kembali ke framing tanah 84% setelah
  kembali ke rumah pada keempat ukuran; toleransi pengukuran 1%.
- Tombol panjat/movement tidak bertumpuk pada 568×320; tidak ada runtime exception.
- Build, lint, dan diff whitespace check lulus. Peringatan chunk Phaser >500 kB
  tetap ada. Ini emulasi browser, belum pengujian perangkat fisik.

Bukti terbaru: `screenshots/chapter1-hybrid-lower.png`,
`screenshots/chapter1-hybrid-optional.png`, `screenshots/chapter1-soil-upper.png`,
dan `screenshots/chapter1-hybrid-mobile.png`.

Pembaruan isian tanah: uji render desktop/HP lulus tanpa runtime exception.
Dua sprite `ground-fill` hanya berada di bawah jalan utama dan pasar; tidak
ada isian di rentang pijakan menggantung x2250–3840. Malin tetap mendarat pada
pijakan y540/y480 dan jalur bawah y600. Build/lint/diff check lulus. Bukti:
`screenshots/chapter1-floating-steps.png` dan `screenshots/chapter1-floating-market.png`.


## Pohon latar dan penghapusan akar menyamping

Seluruh `trail-root-bridge` di layout dihapus. Tali vertikal untuk memanjat
tetap ada. Penyeberangan wajib memakai pulau x2840 dan pulau x3120, keduanya
y280, dengan celah yang dilompati. Jalur opsional kini berakhir pada pulau
x1810–2052; lompatan dari x2000 dapat mencapai tangga y540.

Tepi atas dan bawah tekstur hutan (`forest-back`/`forest-front`), serta dasar
strip pegunungan yang membentuk batas lurus di belakang pohon, diberi masker
alpha melalui canvas texture sekali saat scene dibuat. Ini menghaluskan
mahkota yang menyentuh batas sheet dan garis dasar hutan jauh yang sebelumnya
terlihat terpotong horizontal. Aset sumber tidak diubah.

Uji Chrome/CDP setelah penghapusan akar: traversal rumah–pelabuhan, panjat,
lompat antarpulau, pulang dari pasar, duri/checkpoint dan kontrol 568×320 lulus.
Render desktop/HP diperiksa ulang untuk masker hutan; tidak ada root-bridge
yang dirender. Ini uji emulasi browser, belum perangkat fisik.

## Jeda sebelum pasar — 29 November 2026

Jalan tanah rumput x3840–4540 disisipkan agar pasar tidak langsung muncul setelah bukit.
Pasar, dermaga, pelabuhan, NPC dan checkpoint sesudahnya digeser +700 px; lebar dunia
menjadi 8202. Koordinat di bagian verifikasi lama masih memakai posisi sebelum pergeseran.

## Rintangan hidup — 29 November 2026

- `Sway.js`: tali panjat bergoyang dari atas (angin) dan duri bergerak/mengembang dari
  akarnya. Hanya gambar yang bergerak; titik panjat dan area duri tetap. Tali menenang
  saat dipanjat. `prefers-reduced-motion` mematikan goyangan.
- `SeedShooter.js`: tanaman kantong semar mengumpulkan energi 0,8 detik lalu meludahkan
  biji berduri. Posisi: `SEED_SHOOTERS` di `layout.js` (x1480, x2343, x3770 dan x4400, menghadap kiri).
  Biji dilompati; terkena = kembali ke checkpoint. Sentuhan samping tidak melukai, dan
  tanaman tidak menembak bila Malin <160 px atau di belakangnya.
- Injakan dari atas: 1–2 membuat Malin memantul dan tanaman pusing (berhenti menembak),
  ke-3 membuatnya gepeng, layu dan hilang. Tidak muncul lagi sampai level dimuat ulang.
- Duri x2110 digeser ke x2145 agar ada ruang mendarat setelah tali.
- Tanaman x2343 berdiri di pijakan y540; bijinya melengkung turun 60 px ke jalan y600.
