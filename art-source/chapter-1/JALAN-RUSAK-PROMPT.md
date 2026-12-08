# Prompt aset jalan rusak sesudah badai (Chapter 1, Bagian 5)

Pagi sesudah badai, Malin berangkat dari rumah ke pasar lewat jalan kampung dan bukit yang rusak
(PRD_Chapter1 §5.5). Map yang dipakai sama dengan hari pertama; benda-benda di bawah ini ditaruh
di atasnya hanya pada hari kedua.

Kit yang sudah ada (`obstacle-log` = kayu potong rapi, `obstacle-broken-plank`, `obstacle-rocks`,
`trail-thorns`) tidak terlihat seperti sisa badai. Yang dibuat:

| No | Aset | Fungsi di game | Ukuran di game (acuan) |
| --- | --- | --- | --- |
| 1 | Pohon tumbang | Menutup jalan bawah; dilompati atau dilewati lewat jalur atas | ±300×95 px |
| 2 | Genangan lumpur | Malin berjalan lambat di atasnya | ±260×30 px, rata dengan tanah |
| 3 | Dahan patah | Rintangan kecil / hiasan | ±150×60 px |
| 4 | Serakan daun dan ranting | Hiasan di tanah (tidak menghalangi) | ±240×25 px |

**Berkas sumber:** `art-source/chapter-1/jalan-rusak-source.png` (lembar 2×2, urutan seperti tabel:
kiri atas 1, kanan atas 2, kiri bawah 3, kanan bawah 4).

**Lampirkan sebagai referensi:**
1. `public/assets/chapter-1/kit/tree-shade-a.webp`: pohon di kampung (daun, batang, outline).
2. `public/assets/chapter-1/kit/trail-grass-mid.webp`: warna tanah dan rumput tempat benda ini
   diletakkan.
3. `public/assets/chapter-1/kit/obstacle-log.webp`: gaya rintangan yang sudah ada.

**Setelah dibuat:**
- Simpan sebagai `art-source/chapter-1/jalan-rusak-source.png`. Skrip akan memotong keempat sel,
  merapikan alpha, dan menyamakan skala dengan kit.
- Catat alat, tanggal, dan prompt ini di `ASSET_PROVENANCE.md`.

---

Create ONE production-ready 2D game prop sheet only, not a concept board: four pieces of storm damage for a tropical West Sumatran fishing village path, the morning after a heavy storm.

REFERENCE
- Image 1 (village tree), Image 2 (grass ground), Image 3 (log obstacle): match their soft hand-painted cartoon style, colors, dark outline thickness, texture and top-left lighting exactly. Style only; do not copy their shapes.

LAYOUT
- Exactly 2 columns x 2 rows = 4 equal cells on a wide 2:1 canvas (each cell 2:1 wide). Order: top-left 1, top-right 2, bottom-left 3, bottom-right 4.
- PNG with real transparent alpha background. No ground, grass strip, shadow, glow, frame, labels, numbers or text.
- One prop per cell, centered, at least 8% empty padding on every side. Nothing crosses a cell edge.
- Strict side view (camera level, as in a 2D side-scrolling game). Every prop rests on one flat horizontal bottom line.

PROPS
1. FALLEN TREE: a medium tropical tree trunk blown down by the storm, lying horizontally across the path. Rough brown bark, a jagged splintered broken end on the left with pale torn wood fibers, a few short broken branches sticking up, clumps of fresh green leaves still attached on the right end, some leaves torn. Low and long (about 3 times wider than tall), the top is uneven but a child could jump over it.
2. MUD PUDDLE: a wide, very flat puddle of brown mud and muddy rainwater seen from the side, like a thin lens shape lying on the ground. Wet glossy highlights, a few small ripples and splashes, a couple of fallen leaves floating on it. Very thin: about 8 times wider than tall. The top surface is almost flat.
3. BROKEN BRANCH: a large broken tree branch with a splintered end and a few leafy twigs, lying on the ground at a slight angle. Smaller than the fallen tree.
4. LEAF AND TWIG SCATTER: a long, very low pile of scattered wet green and yellow leaves, small twigs, a torn piece of dried palm frond, lying flat on the ground. Very thin, only a few leaves high. Decorative ground clutter.

AVOID: cut logs with clean round ends, stumps, axes, people, animals, houses, water puddles that are blue or clear, rocks, grass strips under the props, perspective from above, isometric view, photo realism, pixel art, text.
