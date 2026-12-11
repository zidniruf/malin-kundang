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
