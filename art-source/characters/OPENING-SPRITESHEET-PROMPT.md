# Prompt aset Malin Opening (membawa buntalan)

Malin berangkat merantau dengan buntalan kain di punggung. Dipakai untuk adegan keberangkatan:
pamit kepada Ibu di pagi hari dan naik kapal di pelabuhan (PRD_Chapter1 §5.5 dan §5.7).
Menggantikan `public/assets/characters/malin/malin-opening-spritesheet.png` yang SEMENTARA
(frame gameplay + buntalan yang digambar programatik oleh `build_malin_sheets.py`).

**Lampirkan sebagai referensi:**
1. `public/assets/characters/malin/malin-gameplay-spritesheet.png` — identitas, pakaian, proporsi,
   dan gaya Malin. Ini referensi utama.
2. `public/assets/characters/npc/npc-nelayan.png` — gaya cat, ketebalan outline, dan pencahayaan.

**Setelah dibuat:**
- Simpan sumber sebagai `art-source/characters/malin-opening-spritesheet-source.png`.
- Frame dijangkar ulang oleh skrip ke format game: sel 280×280, pusat kepala x=140, kaki y=264,
  tinggi badan sama dengan sheet gameplay. Layout 8×3 dan nama animasi di
  `src/game/malinOpeningAssets.js` tidak berubah.
- Catat alat, tanggal, dan prompt ini di `ASSET_PROVENANCE.md`.

**Bila 24 frame dalam satu gambar hasilnya tidak konsisten:** buat per baris (3 gambar, masing-masing
8 kolom × 1 baris) dengan prompt yang sama, cukup ganti bagian LAYOUT menjadi "8 columns x 1 row"
dan sertakan hanya baris yang dimaksud. Lampirkan hasil baris pertama sebagai referensi tambahan
untuk baris berikutnya.

---

Create ONE production-ready 2D character sprite sheet only, not a concept board: young Malin leaving his fishing village to go overseas, carrying a cloth travel bundle on his back.

REFERENCE
- Image 1 (Malin gameplay sprite sheet): this is the SAME character. Copy his face, hair, headband, outfit, body proportions, height, colors, outline thickness and painted style exactly. Do not redesign him.
- Image 2 (game NPC sheet): match its soft hand-painted cartoon style, warm lighting and dark outline. Style only.

LAYOUT
- Exactly 8 columns x 3 rows = 24 equal-sized square cells on an 8:3 canvas. Read left to right, top row first.
- PNG with real transparent alpha background. No colored fringe, halo, glow, ground shadow or stray pixels.
- No labels, text, numbers, title, borders, grid lines, panels, portraits, separate props or scenery.
- Exactly one Malin per cell, full body head to feet, with at least 10% empty padding on every side. Nothing crosses a cell edge, including the raised hand and the bundle.

CHARACTER
- Young Malin, about 15 years old, slim. Tan skin, messy black hair, red-orange patterned Minangkabau headband with short red tails hanging at the side of his head, an open gray sleeveless vest worn over a bare chest (no shirt), a red cloth sash wrapped around his waist, loose brown cropped trousers ending below the knee, bare feet.
- Travel bundle: ONE plump cream-beige cloth bundle (a square cloth tied around his belongings, with a knot and two small cloth ears at the top), about the size of his upper back. It rests on his upper back behind the shoulder, so when he faces right it sits on the LEFT side of his body.
- One beige cloth strap runs diagonally from the bundle over his front shoulder, across his chest, to his hip. The strap is visible on his chest in every frame.
- It must read as a traditional cloth bundle: NOT bamboo, NOT a basket, NOT a sack, NOT a modern backpack, NOT a weapon.
- Side view facing RIGHT in every frame (except the head and upper body turning back in frames 19-21).

CONSISTENCY (most important)
- Same character scale, proportions, colors and outline in all 24 cells. His standing height matches the idle frames of Image 1.
- Feet stand on the same ground baseline in every cell. The head stays at the same height in idle and farewell frames.
- The bundle keeps the same size, color, shape and position on his back in every frame; it only bounces slightly with his steps.

ROW 1 - IDLE WITH BUNDLE (frames 0-7, loops)
0. Standing calmly facing right, arms relaxed, one hand holding the strap at his chest.
1-3. Slow breathing: chest and shoulders rise a little, the bundle rises with them.
4. Blink.
5-7. Breathing out, returning to the pose of frame 0. Loops smoothly back to frame 0.

ROW 2 - SLOW WALK (frames 8-15, loops)
8. Contact: right (front) foot touches the ground heel first, left foot behind.
9. Down: weight on the front leg, body slightly lower.
10. Passing: left leg passes the right leg, body at its highest.
11. Up: pushing off with the right foot.
12. Contact: left foot touches the ground heel first, right foot behind.
13. Down.
14. Passing: right leg passes the left leg.
15. Up. Leads smoothly back to frame 8.
- Calm, thoughtful pace (not running). Arms swing gently; the hand on the strap side stays near the strap. The bundle bounces slightly with each step but stays attached.

ROW 3 - FAREWELL (frames 16-23, one-shot sequence, not a loop)
16. Slowing down: last short step, body upright.
17. Stopping: feet come together.
18. Standing still facing right, a quiet pause.
19. Looking back: head and upper body turn back over his left shoulder toward the village, feet still facing right, sad but brave expression.
20. Still looking back, raising his right hand to shoulder height, palm open.
21. Still looking back, hand raised high in a goodbye wave, small hopeful smile.
22. Lowering the hand, head turning forward again.
23. Standing facing right, determined expression, ready to walk on (same pose as frame 0 so the walk can continue smoothly).

AVOID: changing Malin's face, hair, headband or outfit; adding a shirt under the vest; shoes or sandals; a bamboo pole over the shoulder; a basket, sack or modern backpack; a weapon or stick; a second character or the mother; facing left (except the head turn in frames 19-21); front or back view; running; jumping; tears or crying face; motion lines; text; cropped feet, hands, head or bundle.
