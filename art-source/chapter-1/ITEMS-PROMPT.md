# Prompt aset item Chapter 1 (benda di dunia + ikon tas)

Enam benda kecil untuk Chapter 1 (PRD_Chapter1 §5.5 dan Bagian "Membantu di Pelabuhan").
Satu gambar per benda dipakai dua kali: sebagai benda yang bisa diambil di dunia game, dan
diperkecil sebagai ikon di tas Malin. Dibuat dalam SATU lembar agar gayanya seragam, lalu
dipotong per sel oleh skrip.

| Sel | Benda | Kegunaan |
| --- | --- | --- |
| 1 | Selendang songket | Kenang-kenangan dari Ibu (item kunci, muncul di Chapter 3) |
| 2 | Koin | Modal berdagang di Chapter 2 |
| 3 | Bekal ikan | Pemberian pedagang ikan; dibagikan ke awak kapal di Chapter 2 |
| 4 | Caping | Barang warga tercecer, dikembalikan (+Peduli, +Jujur) |
| 5 | Bakul | Barang warga tercecer, dikembalikan |
| 6 | Kantong uang | Tercecer di pelabuhan, dikembalikan ke kapten (+Jujur) |

**Lampirkan sebagai referensi gaya:**
1. `public/assets/chapter-1/kit/basket-fish.webp`
2. `public/assets/chapter-1/kit/sacks.webp`
3. `public/assets/chapter-1/kit/cloth-rack.webp` (kain merah bermotif — warna selendang)

**Setelah dibuat:** simpan sebagai `art-source/chapter-1/items-source.png`; dipotong menjadi
`public/assets/chapter-1/items/<nama>.webp`. Catat alat, tanggal, dan prompt di `ASSET_PROVENANCE.md`.

---

Create ONE production-ready 2D game item sheet only, not a concept board: six small story items from a traditional West Sumatran (Minangkabau) fishing village.

REFERENCE
- Images 1-3 (game props): match their soft hand-painted cartoon style, warm natural colors, clean dark outline thickness and top-left lighting exactly. Image 3 shows the red woven cloth color for the shawl.

LAYOUT
- Exactly 3 columns x 2 rows = 6 equal-sized square cells on a 3:2 canvas. Read left to right, top row first.
- PNG with real transparent alpha background. No colored fringe, halo, glow, ground shadow or stray pixels.
- No labels, text, numbers, borders, grid lines, panels or scenery.
- Exactly one item per cell, centered, filling about 65% of the cell, with at least 12% empty padding on every side. Nothing crosses a cell edge.
- Every item is shown from a slight three-quarter front view, resting as if lying on the ground, with a bold readable silhouette that stays clear when shrunk to 48 x 48 pixels.
- All six items share the same outline thickness, lighting direction and level of detail.

ITEMS
1. SELENDANG: a neatly folded red songket shawl, deep red with gold geometric Minangkabau motifs and a short gold fringe at one end. Precious and soft.
2. KOIN: a small stack of three old round brass coins with a square hole in the middle (kepeng style) and one coin leaning against the stack. Warm gold-brown, slightly worn.
3. BEKAL IKAN: a travel food bundle — grilled fish and rice wrapped in a green banana leaf, folded into a neat rectangle and tied with a thin brown string, the tail of one grilled fish peeking out.
4. CAPING: a conical woven bamboo farmer's hat, light straw color with a thin dark rim band and a simple chin cord.
5. BAKUL: a small round woven bamboo basket with an open top, light honey color, empty, slightly different weave from the fish basket in Image 1.
6. KANTONG UANG: a small cloth money pouch of faded indigo fabric, tied at the neck with red string, two brass coins peeking out of the opening.

AVOID: text, letters, numbers or price tags, modern money, paper banknotes, plastic, metal cans, glowing magic effects, sparkles, characters, hands, background, ground patches, extra items, duplicates, cropped edges, realistic photo style, pixel art.
