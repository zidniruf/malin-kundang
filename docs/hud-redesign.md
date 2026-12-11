# HUD Chapter 1 — 11 Desember 2026

Redesign mengikuti gambar referensi pengguna: potret bulat dan papan nama Malin di kiri atas, nyawa hijau, bar kebaikan dan bintang, papan level kayu di tengah, tombol jeda emas di kanan. Panel percakapan berada di bawah dengan nama pembicara, potret, tombol Lanjut, dan ornamen sudut. Notifikasi poin/item menggunakan panel cokelat berbingkai emas.

Potret Ibu dan Malin menggunakan ilustrasi baru; NPC lain memakai frame pertama sprite masing-masing. Tombol sentuh dilepas selama dialog/pilihan agar tidak menutupi panel. Tombol E, klik panel, dan ketuk panel tetap melanjutkan percakapan. Tidak ada level pemain baru; angka level di papan tetap Level 1.

## Aset dan prompt

Dibuat memakai tool bawaan `image_gen`, latar transparan, disalin tanpa mengubah sumber ke:

- `public/assets/ui/chapter1/malin-portrait.png`
- `public/assets/ui/chapter1/mother-portrait.png`

Prompt Malin:

```text
Create one production game UI asset: a friendly chibi Indonesian boy Malin Kundang, bust portrait, facing slightly right, smiling, black hair, red Minangkabau headband with small gold motifs, cream vest with red edging. Large expressive brown eyes, very bold dark brown outlines, warm golden highlights, clean colorful polished hand-painted 2D mobile platformer style. Chest-up only, no hands, no circle/frame, no text, isolated on truly transparent background, tightly composed square. Match the boy in the user's reference game UI in the latest image (style reference only). Save the output for use as a local game asset.
```

Prompt Ibu:

```text
Production game UI asset, one isolated chest-up portrait of Malin Kundang's Indonesian mother, kind middle-aged Minangkabau woman, rose pink and red patterned headscarf with golden edging, purple blouse, tan skin, smiling warmly with eyes closed, head tilted slightly left. Chibi cartoon anatomy with large expressive face, very bold dark brown outlines and cream sticker outline around silhouette, warm golden shading, polished colorful hand-painted 2D mobile platformer UI art. Same visual style as mother's portrait in the user's latest game HUD reference. Chest-up, no arms/hands, no text, no panel or frame, truly transparent background. Fill a square canvas with generous breathing room around head.
```

Kedua aset dimuat melalui manifest startup. Bingkai, papan nama, daun, tombol, dan ornamen dibuat dengan CSS; teks tetap HTML dan bisa mengikuti isi cerita.

## Panel ringkas dan ruang karakter

Panel percakapan dipendekkan menjadi tinggi minimum 16% layar (88–132 px), dengan teks, jarak, tombol Lanjut, dan potret yang lebih ringkas. Pada layar pendek, minimum panel 86 px; panel tetap bisa tumbuh mengikuti panjang teks.

Tanah kini memakai jangkar tetap sejak awal permainan, dengan ruang untuk panel di bawah. Membuka, mengganti, dan menutup dialog tidak menggeser kamera. Ruang bawah disesuaikan hanya saat ukuran viewport berubah. Framing intro juga menjangkar tanah pada posisi yang sama selama zoom dan saat beralih ke gameplay.

`DialoguePanel.jsx` dan `DialoguePanel.css` menjadi satu komponen percakapan untuk intro/prolog, gameplay, dan percakapan cinematic Chapter 1. Potret, bingkai, nama pembicara, dan tombol Lanjut berasal dari komponen yang sama. Narasi tanpa pembicara tetap memakai tampilan narasi. Tombol Lanjut intro tetap mempercepat adegan ke cue berikutnya; tombol E juga didukung.

Validasi browser: pada 1014×801, 1280×720, 800×360, dan 568×320, nilai scroll vertikal kamera identik sebelum, selama, dan sesudah percakapan, termasuk saat pembicara berganti. Popup intro Ibu dan Malin menggunakan komponen bersama; posisi tanah keduanya identik (478,8 px pada tinggi layar 630 px). Tombol Lanjut dan transisi Skip ke satu canvas gameplay berhasil. Build dan lint lulus.

Penyesuaian posisi tanah: jangkar diturunkan dari 76% ke 82% tinggi layar agar bagian tanah di bawah lebih sedikit. Pada layar pendek, ruang bawah tetap 112 px. Panel memakai tinggi minimum 14% layar (88–120 px) agar tetap ringkas. Jangkar ini tetap sama saat dialog dibuka/ditutup dan dipakai bersama oleh intro serta gameplay.

## Judul sementara dan status mobile — 11 Desember 2026

Papan “Level 1 · Kampung Nelayan” kini hanya muncul saat masuk gameplay: tampil 2,8 detik, memudar selama 0,4 detik, lalu dilepas. Popup chapter terpisah dihapus agar judul tidak muncul dua kali. Judul tidak dipasang kembali saat dialog dibuka atau simpanan dimuat melalui menu jeda; nama area tetap tersedia bagi pembaca layar. Timer menunggu selama menu jeda atau penjaga orientasi aktif.

Khusus perangkat dengan pointer utama sentuh (`pointer: coarse`), seluruh panel status Malin diperkecil 22% dari pojok kiri atas, termasuk potret, nama, indikator, dan bintang. Ukuran status desktop tetap seperti sebelumnya. Kontrol sentuh dan tampilan dunia tidak diubah.

Validasi: build dan lint lulus; build masih memberi peringatan bundle JavaScript >500 kB. Chrome headless dengan emulasi mobile 800×360 dan desktop 1280×720 memverifikasi satu judul pembuka, judul hilang otomatis, label aksesibilitas tetap tersedia, dan membuka dialog tidak memunculkan judul kembali. Lebar panel mobile 162,24 px dari ukuran layout 208 px (skala 0,78); desktop tetap 305 px tanpa transformasi. Bukti visual: `docs/screenshots/chapter1-hud-mobile-compact.png`. Belum diuji pada perangkat fisik.

Penyesuaian lanjutan: petunjuk kontrol/tujuan dan tombol interaksi kini baru muncul setelah judul selesai memudar. Keduanya disusun dalam satu kelompok di tengah atas, dimulai dari margin aman atas, sehingga ruang judul terisi kembali. Jarak tombol mengikuti tinggi petunjuk, termasuk saat teks membungkus. Ukuran potret dan indikator mengikuti penyesuaian sebelumnya.

Validasi lanjutan: build, lint, dan `git diff --check` lulus. Emulasi Chrome 568×320, 800×360, dan 1280×720 memastikan kelompok petunjuk tidak muncul bersamaan dengan judul; setelah judul hilang, petunjuk berada kurang dari 25 px dari atas layar dan tombol interaksi berada di bawahnya tanpa tumpang tindih. Membuka dialog tidak memunculkan kembali judul. Belum diuji pada perangkat fisik.

## Jarak potret dan teks — 12 Desember 2026

Ruang kiri panel kini mengikuti ukuran penuh potret ditambah jarak 8 px. Ukuran potret dan offsetnya menggunakan variabel CSS yang sama, termasuk pada layar sempit, sehingga nama, label Nyawa/Kebaikan, dan bar berada di kanan potret. Lebar keseluruhan panel serta skala mobile tetap.

Papan latar nama diperpanjang ke kiri hanya sampai titik tengah horizontal potret menggunakan margin negatif dan padding pengganti yang sama besar. Ujung kiri papan tersembunyi di belakang potret. Teks Malin dan indikator tetap di posisi sebelumnya; potret berada di depan papan.

Bar nyawa dan kebaikan kemudian diperpanjang sedikit ke kiri dengan menghapus padding kiri 0,5 em pada kelompok indikator. Jarak 8 px dari tepi potret tetap disediakan oleh panel (6,24 px setelah skala mobile); tepi kanan bar dan posisi nama tetap.

Validasi: build, lint, dan `git diff --check` lulus. Emulasi Chrome pada 568×320, 800×360, 1280×720, dan 1533×600 memverifikasi tepi kanan potret tidak menyentuh nama atau kedua label indikator, serta teks indikator tidak melampaui lebar panel. Belum diuji di perangkat fisik.
