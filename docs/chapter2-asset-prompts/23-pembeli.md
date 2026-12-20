# 23 — Pembeli di lapak (tiga karakter baru)

Adegan jualan memerlukan lima pembeli. Dua sudah punya prompt: **anak pelabuhan lapar** → [12](12-anak-pelabuhan.md),
**pelaut** → [13](13-pelaut-pulang.md). Tiga karakter berikut baru. Format semua sama dengan sprite NPC lain:
kanvas 800×648, 4 kolom × 3 baris, tiap frame 200×216, kaki di y=210; baris 1 diam, baris 2 berjalan, baris 3
aksi/bicara. Hasil alpha asli. Bila tidak dibuat, game memakai sprite NPC yang ada (penjual ikan, buruh, nelayan).

**Lampirkan di setiap langkah a:** R2 (gaya) dan `public/assets/characters/npc/npc-penjual-ikan.png` (format NPC).

## 23a — Ibu rumah tangga (`pembeli-ibu.png`)

```text
Step a (single pose): a friendly middle-aged Minangkabau housewife with a head cloth, simple colourful kebaya-style blouse and batik sarong, holding a small woven shopping basket on her arm, standing facing right, full body, plain light background, same hand-painted style, proportions and outline weight as the attached characters. One character only, no text. + STYLE (tanpa kapal)
```
```text
Step b (sprite sheet): Create a 4x3 sprite sheet (800x648, each cell 200x216, feet on the same baseline at y=210) of the attached character, same design. Row 1: idle, 4 frames. Row 2: walking right, 4 frames. Row 3: haggling with a raised finger, nodding happily, handing over coins. Transparent background (true alpha), no grid lines, no text.
```

## 23b — Pedagang licik (`pembeli-licik.png`)

```text
Step a: a sly middle-aged harbour merchant with a thin moustache, silk head wrap, striped long-sleeved shirt with a sash, rings on his fingers, a small money pouch at his belt, arms crossed with a calculating smirk, standing facing right, full body, plain light background, same hand-painted style, proportions and outline weight as the attached characters. One character only, no text. + STYLE (tanpa kapal)
```
```text
Step b: Create a 4x3 sprite sheet (800x648, each cell 200x216, feet on baseline y=210) of the attached character, same design. Row 1: idle, 4 frames (stroking moustache). Row 2: walking right, 4 frames. Row 3: pointing at the goods and shaking his head, counting coins greedily, shrugging. Transparent background (true alpha), no grid lines, no text.
```

## 23c — Tukang perahu (`pembeli-perahu.png`)

```text
Step a: a sturdy middle-aged boatbuilder with a sun-tanned face, sleeveless worn vest, rolled-up trousers, sawdust on his arms, a wooden mallet tucked in his belt and a cloth wrapped around his head, standing facing right with a tired friendly smile, full body, plain light background, same hand-painted style, proportions and outline weight as the attached characters. One character only, no text. + STYLE (tanpa kapal)
```
```text
Step b: Create a 4x3 sprite sheet (800x648, each cell 200x216, feet on baseline y=210) of the attached character, same design. Row 1: idle, 4 frames. Row 2: walking right, 4 frames. Row 3: wiping brow, holding out coins, laughing. Transparent background (true alpha), no grid lines, no text.
```

**Periksa (semua):** desain sama di semua frame; kaki sejajar; latar transparan; tidak ada tulisan.

Sebelumnya: [22](22-ikan-asin-ikon.md) · Kembali ke [README](README.md)
