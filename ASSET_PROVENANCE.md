# Asal-usul aset (Asset Provenance)

Kontrol mobile (29 November 2026, diperbarui 8 Desember 2026): ikon lompat, tali, percakapan, serta keranjang
dengan panah ambil/serahkan di
`src/components/TouchControls.jsx` disusun sebagai kode SVG oleh Codex untuk
proyek ini. Bingkai dan warna dibuat melalui CSS. Lampiran pengguna menjadi
acuan susunan tombol saja; tidak ada gambar atau ikon game referensi yang disalin.
Ikon ikan untuk tombol Lempar dihapus pada 8 Desember 2026 bersama tombolnya; tata letak
baru disusun oleh Claude Code.

Catatan asal setiap aset gambar yang dipakai game. Terakhir diperbarui: 27 November 2026.

**Aturan:** kolom yang belum diketahui ditulis "belum dikonfirmasi". Jangan mengisi
lisensi atau pembuat tanpa bukti. Status lisensi semua aset di bawah ini **belum
diverifikasi**: tidak ada yang boleh dianggap CC0 atau bebas pakai.

## Ringkasan sumber

Kartu berbagi 12 Desember 2026: `public/assets/social/malin-kundang-preview.jpg`
dirender Codex menggunakan Chrome headless dari `art-source/social/share-card.html`.
Menggunakan aset opening langit, awan, pantai, foreground bawah air, Malin muda,
dan logo yang sudah ada di proyek, dengan teks serta gradien CSS tambahan.
Tidak membuat ilustrasi AI baru. Asal dan status lisensi aset sumber tetap
mengikuti catatan aset opening; tidak diasumsikan CC0.

Tambahan 12 Desember 2026:

- `public/assets/ui/chapter1/child-portrait.png` dibuat oleh Codex menggunakan
  tool imagegen bawaan (AI), dengan `malin-portrait.png` sebagai referensi gaya.
  Output disalin utuh, termasuk alpha transparan, ke folder proyek. Prompt
  lengkap ada di `docs/chapter1-child-and-repair.md`. Ketentuan lisensi aset
  referensi belum dikonfirmasi; tidak diasumsikan CC0.
- `public/assets/audio/net-repair.wav` disintesis secara deterministik oleh
  skrip Python `art-source/tools/build_net_repair_audio.py` yang dibuat Codex.
  Tidak memakai rekaman, sampel pihak ketiga, atau layanan audio generatif.
  Memadukan resonansi kayu teredam dengan noise beramplop untuk ketukan palu
  dan gesekan alat menyerupai gergaji. Tidak menetapkan lisensi terpisah.

| Kode | Sumber | Tanggal di arsip | Catatan |
| --- | --- | --- | --- |
| S1 | Dibuat ulang dengan AI melalui Codex untuk pemilik proyek | 26 Nov 2026 | Prompt dan alat tercatat di `asset-generation.json` |
| S2 | `malin-kundang-opening-assets.zip` dari pemilik proyek | 26 Nov 2026 14:36 | README di `docs/previous-packs/opening-assets-README.md` (paket S4) |
| S3 | Spritesheet Malin dari pemilik proyek | 26 Nov 2026 | Lihat `public/assets/characters/malin/README.md` |
| S4 | `malin-kundang-all-assets.zip` dari pemilik proyek | 26 Nov 2026 09:07–09:21 | Paket gabungan; berisi `README.md`, `PROMPTS.md`, `ASSET_INDEX.csv` |
| S5 | `malin-character-fix-pack.zip` dari pemilik proyek | 26 Nov 2026 17:24 | Sprite sheet gameplay 8×5 (sel 198), JSON animasi, prompt sheet opening. README paket menyebutnya "working draft" hasil generate |
| S7 | Folder `malin-opening-mother-npc-pack` dari pemilik proyek | 26 Nov 2026 19:09 | Sprite sheet Ibu + 4 NPC (4×3, sel 362) + `README.md`, `PROMPT_UPDATE_OPENING_DAN_NPC.md`. Tidak menyebut pembuat, alat, maupun lisensi |
| S6 | Folder `malin-intro-transition-assets` dari pemilik proyek | 26 Nov 2026 18:30 | 5 gambar transisi intro + `README.md`, `ASSET_INDEX.csv`, `PROMPT_AGENT.md`. Tidak menyebut pembuat, alat, maupun lisensi |
| S8 | `malin-kundang-chapter1-ready-assets.zip` (dan folder ekstraknya) dari pemilik proyek | 26 Nov 2026 22:29 | 6 background area, elemen kecil, strip parallax, overlay, sheet NPC, atlas referensi, `map-layout.json`. README paket: "dibuat / diproses menggunakan AI … alat pembuat dan ketentuan lisensi spesifik tidak tercatat". Overlay dan sheet NPC di paket ini identik (MD5) dengan file S4/S2/S7 yang sudah ada, jadi tidak disalin. Area 04 identik dengan sumber `kampung-tropis-cerah.png` (S4) setelah diskalakan |
| S9 | Folder `asset-malin-kundang` dari pemilik proyek (8 subfolder: Kapal dan perahu, Gunung awan dan laut, Rintangan dan foreground, Dermaga dan tanah, Rumah dan bangunan, Dekorasi Nelayan, Pohon dan hutan, Pasar Ikan) | 27 Nov 2026 | 95 file, sebagian sprite sheet bernama `Pasted image (n).png`. README di tiga subfolder menyebut aset "extracted … from the generated art sheet" (mengindikasikan image generator AI); alat, pembuat, dan lisensi tidak tercatat. File yang dipakai disalin ke `art-source/chapter-1/kit-source/` (lihat README di sana) |

Tambahan **S10** (27 November 2026): pemilik proyek memberikan
`asset-malin-kundang/Dermaga dan tanah/Pasted image (7).png` (1448×1086, RGBA).
Disalin tanpa perubahan ke `art-source/chapter-1/kit-source/sheets/jalur-tanah-akar.png`.
Skrip kit memotong elemen `trail-*` untuk tanah, pulau akar, jembatan akar,
tali/akar panjat, dan duri. Gambar memiliki alpha asli; pola checkerboard di
pratinjau bukan latar yang ditanam dalam file. Pembuat, alat pembuatan, dan
lisensi belum dikonfirmasi; jangan menganggapnya CC0. Tidak ada gambar AI baru
yang dibuat untuk perubahan jalur ini.

Petunjuk dari paket S4: nama file referensinya berbentuk kalimat prompt
(misalnya `a_clean_png_illustration_on_a_transparent_checkerb.png`), dan
`PROMPTS.md` memuat "Prompt image generator untuk aset tambahan". Ini
**mengindikasikan** gambar dibuat dengan image generator AI, tetapi alat, model,
akun, dan prompt per file **belum dikonfirmasi**. Paket tidak mencantumkan lisensi.

## Aset aktif

| File di proyek | Sumber | Path asli di arsip | Pembuat / alat | Prompt | Modifikasi | Lisensi |
| --- | --- | --- | --- | --- | --- | --- |
| `public/assets/opening/*.png` (Main Menu) | S2 | `public/assets/opening/` | Belum dikonfirmasi | Belum dikonfirmasi | Tidak ada | Belum diverifikasi |
| `public/assets/characters/malin/malin-gameplay-spritesheet.png` | S5 (turunan) | `malin-gameplay-spritesheet.png` | Sumber: belum dikonfirmasi (README S5 menyebut "generated"). Turunan: `art-source/tools/build_malin_sheets.py` (Pillow) | Belum dikonfirmasi | Piksel alpha < 10 dibersihkan; skala ×1,441 (LANCZOS); tiap frame dijangkar ulang (pusat kepala x=140, kaki y=264) ke sel 280 karena sumber bergeser ±8 px/frame | Belum diverifikasi |
| `public/assets/characters/malin/malin-opening-spritesheet.png` | Gambar dari pemilik proyek, 8 Des 2026 (turunan); menggantikan versi programatik sementara | `Sprite Sheet Anak Pengembara Melambaikan Tangan.png` → `art-source/characters/malin-opening-spritesheet-source.png` | Sumber: generator gambar AI, nama alat belum dikonfirmasi. Turunan: `art-source/tools/build_malin_opening_sheet.py` (Pillow) | `art-source/characters/OPENING-SPRITESHEET-PROMPT.md` (versi 8 Des 2026) | Serpihan alpha < 32 dibersihkan; alpha ≥ 250 digenapkan 255; skala ×1,075 (LANCZOS, premultiplied) sehingga tinggi berdiri 258 px; tiap frame dijangkar (pusat kepala x=140, kaki y=264) ke sel 280 | Belum diverifikasi |
| `public/assets/characters/malin/malin-climb-spritesheet.png` | Gambar dari pemilik proyek, 29 Nov 2026 (turunan) | — | Sumber: belum dikonfirmasi. Turunan: `art-source/tools/build_malin_climb_sheet.py` (Pillow) | Belum dikonfirmasi; prompt yang disiapkan: `art-source/characters/CLIMB-SPRITESHEET-PROMPT.md` | Alpha < 32 dan serpihan dibersihkan; skala ×0,55 (LANCZOS); dijangkar ke kepala, garis tali x=140, sel 280 | Belum diverifikasi |
| `public/assets/characters/malin/malin-pickup-spritesheet.png`, `fish-basket-back.png` | Gambar dari pemilik proyek, 29 Nov 2026 (turunan) | — | Sumber: belum dikonfirmasi. Turunan: `art-source/tools/build_malin_carry_assets.py` (Pillow) | Belum dikonfirmasi; prompt yang disiapkan: `art-source/characters/PICKUP-BASKET-SPRITESHEET-PROMPT.md`, `FISH-BASKET-BACK-PROMPT.md` | Serpihan alpha dibersihkan, diskalakan, dijangkar ke tumit idle; keranjang dimiringkan 0–32° | Belum diverifikasi |
| `public/assets/characters/enemy/shooter-plant-spritesheet.png` | Gambar dari pemilik proyek, 29 Nov 2026 (turunan) | — | Sumber: belum dikonfirmasi. Turunan: `art-source/tools/build_shooter_plant_sheet.py` (Pillow) | Belum dikonfirmasi; prompt yang disiapkan: `art-source/characters/SHOOTER-PLANT-SPRITESHEET-PROMPT.md` (desain asli kantong semar) | Serpihan alpha dibersihkan, diskalakan ×0,667, sel 240×220 | Belum diverifikasi |
| `public/assets/characters/malin/malin-spritesheet.png` (tidak dimuat lagi) | S3 | — | Belum dikonfirmasi | — | Tidak ada; identik dengan `malin-spritesheet-final.png` di S4 | Belum diverifikasi |
| `art-source/characters/malin-gameplay-spritesheet-source.png` | S5 | `malin-gameplay-spritesheet.png` | Belum dikonfirmasi | — | Salinan identik, tidak ikut build | Belum diverifikasi |
| `art-source/characters/malin-walk-row-source.png` (frame 8–15 sheet gameplay) | Gambar dari pemilik proyek, 8 Des 2026 | `malin.png` | Sumber: generator gambar AI (pemilik proyek, 8 Des 2026), nama alat belum dikonfirmasi. Turunan: `art-source/tools/build_malin_sheets.py` (Pillow) | `art-source/characters/WALK-CYCLE-PROMPT.md` (dengan Revisi 1) | Menggantikan baris jalan sumber S5. Alpha ≥ 250 digenapkan; skala dari tinggi frame passing = tinggi idle 258 px (premultiplied LANCZOS); turun badan di frame 'down' dikurangi separuh; kepala dikecilkan 8%, badan dilebarkan 6% dan warna disamakan dengan frame idle; dijangkar ulang (kepala x=140, kaki y=264) | Belum diverifikasi |
| `public/assets/characters/mother/mother-standing.png` | S4 | `public/assets/characters/mother/mother-standing.png` | Belum dikonfirmasi (indikasi AI) | Kemungkinan dari prompt umum di `PROMPTS.md` S4, belum dikonfirmasi | Tidak ada (salinan identik) | Belum diverifikasi |
| `public/assets/cinematic/village/sky.png` | S4 | `public/assets/cinematic/layers/wide-sky-generated.png` | Belum dikonfirmasi (indikasi AI) | Belum dikonfirmasi | Hanya ganti nama | Belum diverifikasi |
| `public/assets/cinematic/village/islands.png` | S4 | `public/assets/opening/backgrounds/islands-behind-clouds.png` | Belum dikonfirmasi (indikasi AI) | Belum dikonfirmasi | Hanya ganti nama | Belum diverifikasi |
| `public/assets/cinematic/village/clouds.png` | S4 | `public/assets/opening/backgrounds/clouds-generated.png` | Belum dikonfirmasi (indikasi AI) | Belum dikonfirmasi | Hanya ganti nama | Belum diverifikasi |
| `public/assets/cinematic/village/sea.png` | S4 | `public/assets/opening/backgrounds/sea-layer.png` | Belum dikonfirmasi (indikasi AI) | Belum dikonfirmasi | Hanya ganti nama | Belum diverifikasi |
| `public/assets/cinematic/village/stilt-village.png` | S4 | `public/assets/levels/level-1/backgrounds/kampung-minangkabau-tropis.png` | Belum dikonfirmasi (indikasi AI) | Belum dikonfirmasi | Hanya ganti nama | Belum diverifikasi |
| `public/assets/cinematic/village/pier.png` | S4 | `public/assets/opening/props/pier-transparent.png` | Belum dikonfirmasi (indikasi AI) | Belum dikonfirmasi | Hanya ganti nama | Belum diverifikasi |
| `public/assets/cinematic/village/fishing-boat.png` | S4 | `public/assets/opening/props/ship-alt-generated.png` | Belum dikonfirmasi (indikasi AI) | Belum dikonfirmasi | Hanya ganti nama | Belum diverifikasi |
| `public/assets/backgrounds/level-1/l1-dermaga.png` | S4 (turunan) | `public/assets/levels/level-1/backgrounds/kampung-tropis-cerah.png` | Sumber: belum dikonfirmasi (indikasi AI). Turunan: dipotong oleh Claude Code (Pillow, LANCZOS) | Belum dikonfirmasi | Crop (430, 0)–(1522, 614) dari 2172×724, diskalakan ke 1280×720 agar pijakan dermaga (y=512 sumber) jatuh di y=600 = lantai collision | Belum diverifikasi |
| `public/assets/backgrounds/level-1/l1-dermaga-tall.png` | S4 (turunan) | `public/assets/levels/level-1/backgrounds/kampung-tropis-cerah.png` | Sumber: belum dikonfirmasi (indikasi AI). Turunan: `art-source/tools/build_level1_background.py` (Pillow, LANCZOS) oleh Claude Code | Belum dikonfirmasi | Crop (430, 0)–(1522, 724) dari 2172×724, diskalakan ke 1280×849 (skala sama dengan `l1-dermaga.png`, sehingga 720 px atasnya identik dan pijakan dermaga tetap di y=600; 129 px bawah = air dari sumber, bukan hasil generate) | Belum diverifikasi |
| `public/assets/chapter-1/kit/*.webp` (aktif) | S9 (turunan) | Lihat tabel di `art-source/chapter-1/kit-source/README.md` | Sumber: belum dikonfirmasi (README paket: hasil generate). Turunan: `art-source/tools/build_chapter1_kit.py` (Pillow) oleh Claude Code | Belum dikonfirmasi | Dipotong dari sprite sheet dengan segmentasi alpha; serpihan objek tetangga dan label teks dibuang; diskalakan ke ukuran tampilan ×1,25 (maks. ukuran sumber); strip gunung/laut/hutan dipotong di atas label, tepi 2% dibuang, lalu disambung dengan cerminannya agar bisa diulang; WebP kualitas 86 | Belum diverifikasi |
| `public/assets/chapter-1/kit/trail-*.webp` (aktif) | S10 (turunan) | `Dermaga dan tanah/Pasted image (7).png` | Pembuat sumber belum dikonfirmasi; ekstraksi melalui skrip kit Pillow oleh Codex | Belum dikonfirmasi | Potong alpha, skala dan WebP; cap/mid untuk tanah menerus; dipakai jalur rumah–pasar dan tali panjat | Periksa `docs/chapter1-soil-trail.md` |
| `public/assets/chapter-1/world/world-{0..3}.webp` (disimpan, tidak dimuat) | S8 + S4 + S2 + S6 (turunan) | `backgrounds/area-01…06-*.png` (S8); `cinematic/village/pier.png` dan `sea.png` (S4); `opening/opening-ship.png` (S2); `cinematic/village/stilt-village.png` (S4, penutup sambungan) | Sumber: belum dikonfirmasi (S8 menyatakan dibuat/diproses dengan AI). Turunan: `art-source/tools/build_chapter1_world.py` (Pillow) oleh Claude Code | Belum dikonfirmasi | 6 area disusun berurutan tanpa regangan; tiap area digeser vertikal agar garis dermaga sejajar; tumpang tindih 300 px dengan gradasi smoothstep; Area 4 dipotong x 380–2160, Area 6 dipotong x 0–1000 dan ditambah dermaga depan (potongan `pier.png`), air (potongan `sea.png`, warna disamakan dengan air Area 5), dan kapal (`opening-ship.png` ×0,36); tiap sambungan ditutup potongan bangunan dari `stilt-village.png` (rumah kiri, rumah tengah, lapak, rumah kiri dicerminkan, rumah bertangga + lapak dicerminkan; tepi dipudarkan 60 px; pucuk pohon yang terpotong dihapus); dipotong per 2048 px, WebP kualitas 90 | Belum diverifikasi |
| `art-source/chapter-1/backgrounds/area-0{1..6}-*.png` | S8 | `backgrounds/area-0*.png` | Belum dikonfirmasi (AI menurut README paket) | Belum dikonfirmasi | Tidak ada (salinan identik), tidak ikut build | Belum diverifikasi |
| `art-source/level-1/kampung-tropis-cerah.png` | S4 | sama dengan baris di atas | Belum dikonfirmasi | Belum dikonfirmasi | Salinan sumber, tidak ikut build | Belum diverifikasi |
| `public/assets/characters/mother/mother-malin-spritesheet.png` | S7 (turunan) | `assets/characters/mother/mother-malin-spritesheet.png` | Sumber: belum dikonfirmasi. Turunan: `art-source/tools/build_npc_sheets.py` (Pillow) | Belum dikonfirmasi | Alpha < 10 dibersihkan; skala ×0,6 (LANCZOS); tiap frame dijangkar ulang (pusat kepala x=100, kaki y=210) ke sel 200×216 karena sumber bergeser antar-frame | Belum diverifikasi |
| `public/assets/characters/npc/npc-anak-desa.png` | S7 (turunan) | `assets/characters/npc/npc-anak-desa.png` | Sumber: belum dikonfirmasi. Turunan: `art-source/tools/build_npc_sheets.py` (Pillow) | Belum dikonfirmasi | Alpha < 10 dibersihkan; skala ×0,6 (LANCZOS); tiap frame dijangkar ulang (pusat kepala x=100, kaki y=210) ke sel 200×216 karena sumber bergeser antar-frame | Belum diverifikasi |
| `public/assets/characters/npc/npc-nelayan.png` | S7 (turunan) | `assets/characters/npc/npc-nelayan.png` | Sumber: belum dikonfirmasi. Turunan: `art-source/tools/build_npc_sheets.py` (Pillow) | Belum dikonfirmasi | Alpha < 10 dibersihkan; skala ×0,6 (LANCZOS); tiap frame dijangkar ulang (pusat kepala x=100, kaki y=210) ke sel 200×216 karena sumber bergeser antar-frame | Belum diverifikasi |
| `public/assets/characters/npc/npc-buruh-pelabuhan.png` | S7 (turunan) | `assets/characters/npc/npc-buruh-pelabuhan.png` | Sumber: belum dikonfirmasi. Turunan: `art-source/tools/build_npc_sheets.py` (Pillow) | Belum dikonfirmasi | Alpha < 10 dibersihkan; skala ×0,6 (LANCZOS); tiap frame dijangkar ulang (pusat kepala x=100, kaki y=210) ke sel 200×216 karena sumber bergeser antar-frame | Belum diverifikasi |
| `public/assets/characters/npc/npc-kapten-kapal.png` | Gambar dari pemilik proyek, 8 Des 2026 (turunan) | `Lembar Sprite NPC Pedagang Tradisional Indonesia.png` → `art-source/characters/npc-pack-source/npc-kapten-kapal.png` | Sumber: generator gambar AI (pemilik proyek, 8 Des 2026), nama alat belum dikonfirmasi. Turunan: `art-source/tools/build_npc_sheets.py` (Pillow) | `art-source/characters/KAPTEN-NPC-SPRITESHEET-PROMPT.md` | Alpha < 10 dibersihkan, ≥ 250 digenapkan 255; skala dipilih agar tinggi berdiri sama dengan nelayan (LANCZOS, premultiplied); tiap frame dijangkar (kepala x=100, kaki y=210) ke sel 200×216 | Belum diverifikasi |
| `public/assets/characters/malin/sack-back.png` | Gambar dari pemilik proyek, 8 Des 2026 (turunan) | `Karung Burlap Bergaya Game dengan Tali Rami.png` → `art-source/characters/sack-back-source.png` | Sumber: generator gambar AI (pemilik proyek, 8 Des 2026), nama alat belum dikonfirmasi. Turunan: `art-source/tools/build_malin_carry_assets.py` (Pillow) | `art-source/characters/SACK-BACK-PROMPT.md` | Serpihan dibersihkan, alpha ≥ 250 digenapkan; tinggi 78 px; dimiringkan 0–32° (5 frame, sel 128) | Belum diverifikasi |
| `public/assets/chapter-1/items/{selendang,koin,bekal-ikan,caping,bakul,kantong-uang}.webp` | Gambar dari pemilik proyek, 8 Des 2026 (turunan) | `Ikon Inventaris Tradisional Asia.png` → `art-source/chapter-1/items-source.png` | Sumber: generator gambar AI (pemilik proyek, 8 Des 2026), nama alat belum dikonfirmasi. Turunan: `art-source/tools/build_chapter1_items.py` (Pillow) | `art-source/chapter-1/ITEMS-PROMPT.md` | Dipotong per sel 3×2; serpihan < 2% dibuang; latar bercahaya di bawah alpha 0 dinolkan; sisi terpanjang 112 px; WebP lossless | Belum diverifikasi |
| `public/assets/chapter-1/kit/{gangway,hatch-kosong,hatch-isi,hatch-tutup}.webp` | Gambar dari pemilik proyek, 8 Des 2026 (turunan) | `titian-source.png`, `palka-source.png` → `art-source/chapter-1/` | Sumber: generator gambar AI (pemilik proyek, 8 Des 2026), nama alat belum dikonfirmasi. Turunan: `art-source/tools/build_chapter1_cargo.py` (Pillow) | `art-source/chapter-1/MUAT-KAPAL-PROMPT.md` | Titian: dipotong rapat, lebar 480 px, garis pijakan di `src/game/chapter1/cargo.json`. Palka: alpha ≥ 249 digenapkan, serpihan dibuang, 3 keadaan dijajarkan pada tengah bingkai dan dasar (kanvas sama) | Belum diverifikasi |
| `public/assets/chapter-1/cinematic/rumah-dalam.webp`, `characters/malin/malin-sleep-spritesheet.png`, `characters/mother/mother-give-spritesheet.png` | Gambar dari pemilik proyek, 8 Des 2026 (turunan) | `rumah-dalam-source.png` → `art-source/chapter-1/`; `malin-sleep-source.png`, `mother-give-source.png` → `art-source/characters/` | Sumber: generator gambar AI (pemilik proyek, 8 Des 2026), nama alat belum dikonfirmasi. Turunan: `art-source/tools/build_chapter1_night.py` (Pillow) | `art-source/chapter-1/RUMAH-MALAM-PROMPT.md` | Interior diperkecil ke 1920×1080; jendela dan pelita diukur ke `src/game/chapter1/night.json`. Malin tidur: serpihan dibuang, 4 sel dipotong dengan kotak yang sama, skala 0,74. Ibu: tinggi 200 px, kaki y=210, kepala x=100, warna disamakan dengan frame idle lama | Belum diverifikasi |
| `public/assets/chapter-1/items/pelampung.webp` | Turunan kit (sheet `dekorasi-nelayan.png`) | `art-source/chapter-1/kit-source/sheets/dekorasi-nelayan.png` (963, 276, 1219, 499) | Sama dengan kit Chapter 1. Turunan: `art-source/tools/build_chapter1_items.py` | — | Bola merah dipotong melingkar, sisi terpanjang 52 px | Sama dengan kit |
| `public/assets/characters/npc/npc-penjual-ikan.png` | S7 (turunan) | `assets/characters/npc/npc-penjual-ikan.png` | Sumber: belum dikonfirmasi. Turunan: `art-source/tools/build_npc_sheets.py` (Pillow) | Belum dikonfirmasi | Alpha < 10 dibersihkan; skala ×0,6 (LANCZOS); tiap frame dijangkar ulang (pusat kepala x=100, kaki y=210) ke sel 200×216 karena sumber bergeser antar-frame | Belum diverifikasi |
| `art-source/characters/npc-pack-source/*.png` | S7 | `assets/characters/{mother,npc}/` | Belum dikonfirmasi | — | Salinan identik, tidak ikut build | Belum diverifikasi |
| `public/assets/cinematic/transition/01-teluk-establishing.png` | S6 | `public/assets/cinematic/transition/01-teluk-establishing.png` | Belum dikonfirmasi | Belum dikonfirmasi | Tidak ada (salinan identik) | Belum diverifikasi |
| `public/assets/cinematic/transition/02-dermaga-closeup.png` | S6 | `public/assets/cinematic/transition/02-dermaga-closeup.png` | Belum dikonfirmasi | Belum dikonfirmasi | Tidak ada (salinan identik) | Belum diverifikasi |
| `public/assets/cinematic/transition/overlay-awan.png` | S6 | `public/assets/cinematic/transition/overlay-awan.png` | Belum dikonfirmasi | Belum dikonfirmasi | Tidak ada (salinan identik) | Belum diverifikasi |
| `public/assets/cinematic/transition/overlay-dedaunan.png` | S6 | `public/assets/cinematic/transition/overlay-dedaunan.png` | Belum dikonfirmasi | Belum dikonfirmasi | Tidak ada (salinan identik) | Belum diverifikasi |
| `public/assets/cinematic/transition/overlay-ombak.png` | S6 | `public/assets/cinematic/transition/overlay-ombak.png` | Belum dikonfirmasi | Belum dikonfirmasi | Tidak ada (salinan identik) | Belum diverifikasi |

Checksum MD5 salinan saat dicatat:

| File | MD5 |
| --- | --- |
| `characters/mother/mother-standing.png` | `5e211857f8aab646a1e8864248bfb923` |
| `cinematic/village/sky.png` | `237f3d77f5a7f23edc8eb24e6b1cccb0` |
| `cinematic/village/islands.png` | `696f25da348c89a004cef1303e5e8544` |
| `cinematic/village/clouds.png` | `6f677f50cdb9b4d1e4a4c6985ca6042b` |
| `cinematic/village/sea.png` | `7d221d1cbfa3d2356f00ec080002ab1d` |
| `cinematic/village/stilt-village.png` | `3ec645caa120888ba2e64da815c98215` |
| `cinematic/village/pier.png` | `5045e0fee9364cae923d3474e05d159e` |
| `cinematic/village/fishing-boat.png` | `1f2a6beb462bbafec1e370a828214c23` |
| `backgrounds/level-1/l1-dermaga.png` | `ac3c7f418cb21b9edbf63c6355bffaa8` |
| `backgrounds/level-1/l1-dermaga-tall.png` | `27beed34aa728f639152887922a9fe52` |
| `chapter-1/world/world-0.webp` | `058da3f12b018c9838223e6a7621e901` |
| `chapter-1/world/world-1.webp` | `9f182a8b1e4cb641c2962c74abe7b84f` |
| `chapter-1/world/world-2.webp` | `bc548998287edf230eb5080f3ce4c4b3` |
| `chapter-1/world/world-3.webp` | `5caa6478b6144e28bdfa6c3018893a9d` |
| `art-source/chapter-1/backgrounds/area-01-rumah-malin.png` | `84899374a4ea7645acb2932204b1ab3a` |
| `art-source/chapter-1/backgrounds/area-02-dermaga-nelayan.png` | `df1f373db151f69b4d9639ad6ce6afb5` |
| `art-source/chapter-1/backgrounds/area-03-dermaga-rusak.png` | `4a1a9714fa1988d47dcf81858a65b3c7` |
| `art-source/chapter-1/backgrounds/area-04-jalan-kampung.png` | `a01dd35506892a7db2ed82ad7e09f959` |
| `art-source/chapter-1/backgrounds/area-05-pasar-ikan.png` | `b97cc96ecb35e05137c50582d45bb3cf` |
| `art-source/chapter-1/backgrounds/area-06-pelabuhan.png` | `7e71355f32f79cabe0caaaa8ec1570e9` |
| `art-source/level-1/kampung-tropis-cerah.png` | `231605ada2eb90a3e7577d01b26270d2` |
| `characters/malin/malin-gameplay-spritesheet.png` | `66a1d159994c34423ab23ef5930820d5` |
| `art-source/characters/malin-walk-row-source.png` | `9904e4bb2e79875eccc92483b77b295d` |
| `art-source/chapter-1/rumah-dalam-source.png` | `7259194a0dd1ebf4c1cbedd3eff6a17a` |
| `art-source/characters/malin-sleep-source.png` | `90d3c1da727fa468d98c661c4e899c92` |
| `art-source/characters/mother-give-source.png` | `207b2e42ffb126254356139cd563d892` |
| `characters/malin/malin-opening-spritesheet.png` | `fe3c1834c9f2dfc248396d5cdc596093` |
| `art-source/characters/malin-opening-spritesheet-source.png` | `07df979979dee8b19f065a3a3ae040dc` |
| `art-source/characters/malin-gameplay-spritesheet-source.png` | `8844a624a25134b403eee63ab7cc8bb2` |
| `characters/mother/mother-malin-spritesheet.png` | `08b055a19d9f26a74b3aff95c59b5559` |
| `characters/npc/npc-anak-desa.png` | `e2c8c11fe636139dcbf8d50cba07615e` |
| `characters/npc/npc-nelayan.png` | `09a14c87ce775fb751c9e210646929c7` |
| `characters/npc/npc-buruh-pelabuhan.png` | `13cbc4ed5b34085bc85d19f136f80879` |
| `characters/npc/npc-penjual-ikan.png` | `ccb90cddce713efe09dac1c799e0f6d7` |
| `characters/npc/npc-kapten-kapal.png` | `9b5e2f7b46e3bdc0e0f374bfd34e75da` |
| `art-source/characters/npc-pack-source/npc-kapten-kapal.png` | `43411b10f7fe42807bd1a67f34034163` |
| `characters/malin/sack-back.png` | `b61d65994d09fa17d676a0f1d61bb236` |
| `art-source/characters/sack-back-source.png` | `53a8ccb1e09e48d16aa09b29208b7f69` |
| `art-source/chapter-1/items-source.png` | `fd1cc257be052054f16707b16b6baa57` |
| `art-source/chapter-1/titian-source.png` | `e214953b8a0e06127c5a1eb7024040b0` |
| `art-source/chapter-1/palka-source.png` | `c253dd70223fd30a79a0ccd729bca587` |
| `art-source/.../npc-pack-source/mother-malin-spritesheet.png` (sumber) | `5675d382fdbd04d30452e0183e2ffcad` |
| `cinematic/transition/01-teluk-establishing.png` | `99e1f746c554742ba055239db58f6837` |
| `cinematic/transition/02-dermaga-closeup.png` | `37e6f8ae82168c7df469a03ad27ebe21` |
| `cinematic/transition/overlay-awan.png` | `07ef764c5ff028d96663ac64643b09d0` |
| `cinematic/transition/overlay-dedaunan.png` | `1d21a5e8b9d098444b2888f85b887bae` |
| `cinematic/transition/overlay-ombak.png` | `26bc0176f393a0582ee595cb38e15bf2` |

## Catatan paket S5 (malin-character-fix-pack)

- README S5 menyatakan `malin-spritesheet.png` (1680×840) "bukan grid seragam". Untuk file
  di proyek ini hal itu **tidak benar**: tidak ada piksel yang melintasi garis grid 280×280.
  File lama tetap disimpan, tetapi gameplay kini memakai `malin-gameplay-spritesheet.png`.
- Sheet S5 sendiri bergeser horizontal sekitar 8 px per frame di setiap baris (idle: pusat
  129 → 74 px) dan berisi piksel alpha 1–9 di seluruh sel; keduanya diperbaiki skrip.
- Sheet opening dengan buntalan tidak disertakan di S5 (hanya prompt).

## Aset yang disimpan tetapi tidak dipakai

| File | Sumber | Alasan |
| --- | --- | --- |
| `public/assets/backgrounds/level-1/l1-{sky,mountains,forest,village,ground,foreground}.png` | S1 | Diganti `l1-dermaga.png` (kampung di atas air). Tidak dihapus tanpa persetujuan. |
| `public/assets/backgrounds/level-1/l1-dermaga.png` | S4 (turunan) | Diganti `l1-dermaga-tall.png` (air tambahan untuk layar lebih tinggi dari 16:9). |
| `public/assets/backgrounds/level-1/l1-dermaga-tall.png` | S4 (turunan) | Diganti world map Chapter 1. Lukisan yang sama sudah ada di dunia sebagai Area 4 (Jalan Kampung), jadi tidak dipasang ulang di Area 2 agar kios tidak muncul dua kali. |
| Elemen kecil, strip parallax, atlas referensi paket S8 | S8 | Belum disalin: elemen 69–262 px perlu diperbesar 2–3× (buram) dan strip parallax hanya ±408×58 px. Atlas hanya referensi crop. Dipertimbangkan untuk props/rintangan tahap berikutnya. |
| `public/assets/cinematic/village/*.png` (7 layer) | S4 | Babak kampung cinematic kini memakai dunia Chapter 1. Tidak dihapus tanpa persetujuan. |
| `public/assets/opening/malin-rich.png`, `malin-stone.png` | S2 | Disimpan untuk bagian cerita berikutnya. |
| `public/assets/opening/opening-village-layer.png` | S2 | Isinya tumpang tindih dengan `opening-beach-layer.png`. |
| `public/assets/cinematic/01-sky.png` … `10-malin-stone-later-story.png` | Paket cinematic v1 | Salinan identik dari `public/assets/opening/`; tidak dipakai kode. |

## Aset paket S4 yang tidak disalin

| File di S4 | Alasan |
| --- | --- |
| `cinematic/scenes/village-morning.png`, `malin-mother-farewell.png` | Desain ibu (kerudung putih, baju oranye) berbeda dari `mother-standing.png`. Perlu dibuat ulang; lihat prompt di bawah. |
| `cinematic/scenes/fisher-village-life.png` | Ada sosok perempuan dengan desain ibu yang berbeda. |
| `cinematic/scenes/busy-fishing-pier.png`, `malin-looking-at-ship.png` | Panel datar tanpa parallax; Malin di panel berbeda dari `malin-poor.png`. Adegan disusun dari layer dan cutout. |
| `levels/level-1/backgrounds/chapter-1-card-generated.png` | Teks "Chapter 1 Kampung Nelayan" tercetak di gambar; teks kartu dibuat dengan React. |
| `characters/malin/malin-spritesheet-final.png` | Identik dengan spritesheet yang sudah dipakai. |
| `characters/malin/malin-spritesheet-previous.png` | Versi lama spritesheet. |
| `cinematic/layers/01-…10-…png` | Identik dengan aset yang sudah ada di proyek. |
| `references/**` | Lembar konsep/mockup/storyboard berlabel; acuan desain, bukan aset runtime. |

Catatan: `ASSET_INDEX.csv` di S4 mencantumkan 6 file referensi yang tidak ada di
folder hasil ekstrak, tetapi ada di dalam ZIP (`references/opening-concepts/*`,
`references/storyboards/malin-kundang-storyboard.png`, satu mockup UI).

## Aset jalan setelah badai — 10 Desember 2026

Tiga PNG transparan diberikan pemilik proyek melalui `/home/makrupp123/Downloads/asset`:
`Genangan Lumpur Cokelat Bergaya Lukis.png`, `Serpihan Pelepah Kelapa Badai Tropis.png`,
dan `Rintangan Pohon Tropis Tumbang.png`. Alat pembuat serta prompt aktual belum
dikonfirmasi; prompt usulan ada dalam percakapan pengembangan.

Salinan asli: `art-source/chapter-1/storm-source/`. Script
`python3 art-source/tools/build_chapter1_storm.py` memangkas padding transparan
berdasarkan alpha >32, memperkecil maksimal 1024×512, dan mengekspor WebP kualitas 90
ke `public/assets/chapter-1/storm/`. Alpha asli di dalam hasil crop dipertahankan.

Pemakaian: `StormRoad.js`, aktif setelah `stormNightPassed`: dua pohon dengan
collision batang, tiga genangan yang membatasi kecepatan jalan menjadi 55%, dan
lima dekorasi serpihan. Tidak mengubah map hari pertama. Ini belum mencakup
pembuatan celah jembatan/papan khusus Day 2.

## Prompt usulan untuk membuat ulang dua panel

Belum dijalankan; tidak ada alat pembuat gambar di sesi integrasi. Simpan hasilnya
dengan mencatat alat, tanggal, dan prompt yang benar-benar dipakai di file ini.

**village-morning (Malin dan ibu di kampung):**

```text
2D hand-painted game illustration, 16:9, warm morning light. A coastal Minangkabau fishing
village built on wooden stilts over clear turquoise water, long wooden pier, thatched
rumah panggung with curved gonjong roofs, distant green hills, traditional fishing boats.
On the pier, young poor Malin (red patterned headband, worn beige vest over white shirt,
brown patched trousers, red-patterned sash, barefoot, cloth sack) mends a fishing net beside
his mother. His mother MUST match this design exactly: middle-aged Minangkabau woman, red
patterned headscarf, cream shawl draped over shoulders, simple cream long blouse, maroon
patterned sarong, barefoot, warm gentle expression. No text, no logo, no UI.
```

**malin-mother-farewell (berpamitan di dermaga):**

```text
2D hand-painted game illustration, 16:9, soft late-afternoon light. The same stilt fishing
village and wooden pier; a large traditional wooden merchant sailing ship docked beside the
pier. Young Malin (same design as above, carrying his cloth sack) holds his mother's hands
to say goodbye. Mother MUST match: red patterned headscarf, cream shawl, cream blouse,
maroon sarong, middle-aged, teary but loving expression. Emotional but gentle, suitable for
students aged 11–17. No text, no logo, no UI.
```
# Audio latar cinematic — 11 Desember 2026

Enam file MP3 di `public/assets/audio/` diproses dari pustaka lokal pengguna
`/home/makrupp123/Development/remotion-video/public/malin/`:
`score.wav`, `surf.wav`, `wind.wav`, `rain.wav`, `creak.wav`, `thunder.wav`.
Sumber dan generatornya tercatat di `ASSET-CREDITS.md` serta
`scripts/malin-assets.py` proyek tersebut: melodi petik, noise, sinus, dan
envelope prosedural orisinal, bukan rekaman musik/efek pihak ketiga.

Pemrosesan: `art-source/tools/build_background_audio.py` memakai FFmpeg untuk
memotong loop, menormalkan loudness, memberi fade pendek, dan mengekspor MP3
mono 24 kHz/64 kbps. Total 704.910 byte. Berkas sumber tetap di proyek Remotion;
tidak diubah. Musik dipakai ulang di menu, prolog, pamit Ibu, keberangkatan,
dan ringkasan; ambience mengikuti adegan. Tidak ada suara karakter baru.

## Rekaman narator — 12 Desember 2026

Sepuluh MP3 di `public/assets/audio/narration/` disalin dari folder pengguna
`/home/makrupp123/Downloads/suara/chapter1/` tanpa konversi atau perubahan isi.
Pengguna menyiapkan rekaman untuk alur naskah ElevenLabs v4; voice ID dan
pengaturan generasi tidak tersedia dalam berkas sumber. Tidak ada generasi
suara baru yang dijalankan saat impor ini.

Naskah dan pengarahan ada di `docs/elevenlabs-v4/`. Detail impor, durasi terukur,
ukuran, format, dan checksum SHA-256 ada di `docs/elevenlabs-v4/audio-import.json`.
Semua sumber dan salinan cocok; decoding FFmpeg lulus. Total 904.974 byte;
format MP3 mono 44,1 kHz. Hak penggunaan mengikuti sumber/akun pengguna dan
tidak diberi label lisensi baru di proyek ini. Rekaman diputar pada adegan game
yang terkait (lihat `docs/narration-runtime.md`) dan belum diperiksa melalui pendengaran.

## Potret HUD Chapter 1 — 11 Desember 2026

`public/assets/ui/chapter1/malin-portrait.png` dan `mother-portrait.png` dibuat
menggunakan tool bawaan `image_gen` dengan latar transparan, berdasarkan gaya
referensi HUD yang diberikan pengguna. Prompt lengkap dan pemakaian dicatat di
`docs/hud-redesign.md`. Disalin ke workspace dari hasil generator tanpa menimpa
aset karakter gameplay. Bingkai dan ornamen antarmuka dibuat dengan CSS.

## Potret dialog NPC — 11 Desember 2026

`public/assets/ui/chapter1/merchant-portrait.png`, `fisherman-portrait.png`, dan
`captain-portrait.png` dibuat dengan tool bawaan `image_gen`, latar transparan.
Potret Ibu menjadi referensi gaya; sprite penjual ikan, nelayan, dan kapten yang
sudah ada menjadi referensi identitas/pakaian. Prompt final lengkap dan pemakaian
dicatat di `docs/dialogue-portraits-climb.md`. PNG hasil generator disalin ke
workspace; aset NPC di peta tidak diubah.

## Aset Chapter 2 (18 Desember 2026)

Dibuat oleh pemilik proyek dengan alat generator gambar AI (nama alat belum dikonfirmasi) memakai prompt bertahap
di `docs/chapter2-asset-prompts/`, dengan referensi kapal, Malin, dan kapten dari Chapter 1. Dimodifikasi
hanya dengan konversi ke WebP dan penamaan ulang. Status lisensi belum diverifikasi.

| File di `public/assets/chapter-2/` | Isi | Dipakai oleh |
| --- | --- | --- |
| `cin-leave-village.webp`, `cin-deck-shawl.webp` | Dua ilustrasi intro | `intro.js` |
| `sail-sea.webp`, `sail-bow.webp` | Laut dan langit; haluan kapal (transparan) | `sailing.js` |
| `rock-0.webp` … `rock-2.webp` | Tiga karang | `sailing.js` |
| `malin-helm.webp`, `sail-bow.webp` | Tidak dipakai lagi sejak tampilan roda kemudi (sisa versi lama) | - |
| `h-kapal-depan.webp`, `h-layar.webp` | Geladak dari belakang roda dan layar (kanvas 2400×1600) | `sailing.js` |
| `h-roda.webp` | Roda kemudi yang berputar (900×900) | `sailing.js` |
| `h-tangan-{kiri,kanan}-{tangan,lengan}.webp` | Tangan Malin, dua ruas per sisi (sendi pergelangan); sumber `art-source/chapter-2/hands/`, dipecah oleh `art-source/tools/build_malin_hand_rig.py` | `sailing.js` |
| `fx-ombak-{0,1,2}.webp`, `fx-riak-{kiri,kanan}.webp` | Puncak ombak yang mengalir ke arah kapal dan percikan di sisi lambung; sumber `art-source/chapter-2/fx/` (dipangkas, riak 50%) | `sailing.js` |
| `cin-arrive-port.webp`, `cin-disembark.webp`, `stall-bg.webp`, `stall-mat.webp`, `ikan-ikat.webp`, `keranjang-ikan.webp`, `npc-pembeli-{ibu,licik,perahu}.png` | Pendaratan, lapak ikan asin, dan pembeli Babak B; sumber `art-source/chapter-2/jualan/` | `ChapterTwoScene.js` |
| `fx-splash.webp` | Percikan saat menabrak karang | `sailing.js` |

Elemen opsional di folder unduhan (langit subuh dan sore, laut ubin, pantai kampung, riak kapal, gambar
referensi kapal) belum dimasukkan ke repository karena intro memakai ilustrasi penuh.

## Chapter 2 — lapak sudut pandang Malin (20 Des 2026)
- `public/assets/chapter-2/pov-stall-bg.webp`, `pov-stall-meja.webp`, `pov-stall-tangan.webp` dan `public/assets/chapter-2/pov-b-{ibu,pelaut,licik,anak,perahu}-{1,2}.webp` (gambar tunggal HD 1200×1800, prompt 25; menggantikan sprite sheet pov-pembeli-*): dibuat pengguna dari prompt `docs/chapter2-asset-prompts/24-pov-lapak.md` (AI-generated, dipasang apa adanya; PNG → WebP).
- `public/assets/chapter-2/pov-g-{ibu,pelaut,licik,anak,perahu}-{masuk,bicara,pergi}.webp`: sprite sheet HD gerakan pembeli (frame 600×900), dibuat pengguna dari prompt `docs/chapter2-asset-prompts/26-pembeli-gerak.md` (AI-generated, PNG → WebP). Menggantikan gambar pov-b-*.
- `public/assets/chapter-2/pov-lapak-t2|t3.webp`, `pov-camar`, `pov-kucing`, `pov-pejalan`, `pov-perahu-lewat.webp`: lapisan tahap lapak dan suasana dermaga, dibuat pengguna dari prompt `docs/chapter2-asset-prompts/27-lapak-bertahap.md` (AI-generated, PNG → WebP). Benda kecil `lapak-*.png` (timbangan, koin, papan harga, terasi, selendang) belum dipakai.

## Pembersihan 20 Des 2026
Aset dan kode yang tidak dipakai dihapus (tetap bisa dipulihkan dari riwayat git): geladak/kabin/layar lama Chapter 2, sail-bow, lapak tampak samping dan pembeli sprite samping, pembeli HD sementara (pov-b), pejalan, perahu lewat, background level-1 lama, cinematic 01–08 dan village lama, screenshot dokumentasi yang tidak dirujuk. Cinematic 09 dan 10 (Malin kaya/batu) sengaja dipertahankan untuk cerita selanjutnya.
- `public/assets/chapter-2/fx-sinar|fx-flare|ship-wake|fx-buih|fx-ombak-depan|fx-percik-haluan|fx-asap|fx-ikan-lompat.webp`: lapisan efek cinematic kapal berangkat, dibuat pengguna dari prompt `docs/chapter2-asset-prompts/hidup/20-22` dan `28-cin-berangkat-tambahan.md` (AI-generated, PNG → WebP). Kapal terpisah (hidup/04–06) belum dibuat.
