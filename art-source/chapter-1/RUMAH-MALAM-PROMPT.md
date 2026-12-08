# Prompt aset cinematic malam badai (Chapter 1, Bagian 4 – Cinematic C)

Sesudah meminta izin kepada Ibu, Malin tidur. Di luar badai: hujan, angin, kilat menerangi rumah.
Adegan ini terjadi **di dalam rumah Malin** (`hut-thatch`, gubuk panggung beratap rumbia di Area 1).

Hujan, kilat, gelap-terang lampu, dan guncangan dibuat dengan kode. Gambarnya cukup **satu
keadaan malam dengan lampu menyala**.

| Aset | Berkas sumber | Isi |
| --- | --- | --- |
| A. Interior rumah | `art-source/chapter-1/rumah-dalam-source.png` | Latar 16:9 bagian dalam rumah malam hari |
| B. Malin tidur | `art-source/characters/malin-sleep-source.png` | Lembar 4×1: tidur bernapas (3 frame) + terbangun kaget karena petir |
| C. Ibu memberi selendang (opsional) | `art-source/characters/mother-give-source.png` | Lembar 4×1: Ibu mengulurkan selendang kepada Malin |

Aset C dipakai di Cinematic B (meminta izin, di depan rumah). Tanpa aset C, Ibu memakai pose
bicara, dan selendang muncul sebagai ikon item.

**Lampirkan sebagai referensi:**
1. `public/assets/chapter-1/kit/hut-thatch.webp`: rumah Malin dari luar (khusus A). Dinding
   anyaman bambu, tiang kayu, atap rumbia: bagian dalam harus terlihat sebagai rumah yang sama.
2. `art-source/characters/malin-style-reference.png`: gaya, wajah, pakaian Malin (khusus B).
3. `public/assets/characters/mother/mother-malin-spritesheet.png`: Ibu (khusus C).
4. `public/assets/chapter-1/items/selendang.webp`: warna dan motif selendang (khusus C).

**Setelah dibuat:**
- Simpan sumber dengan nama di tabel di atas. Skrip build akan memotong, merapikan alpha, dan
  menyamakan tinggi Malin/Ibu dengan sheet gameplay.
- Catat alat, tanggal, dan prompt ini di `ASSET_PROVENANCE.md`.

---

## A. Interior rumah Malin, malam hari

Create ONE production-ready 2D game background only, not a concept board: the inside of a poor fisherman's small stilt hut in a West Sumatran (Minangkabau) coastal village, at night, lit by one small oil lamp.

REFERENCE
- Image 1 (the hut from outside): this is the SAME house. Woven bamboo walls, dark wooden posts and beams, thatched palm-leaf roof seen from below. Match its soft hand-painted cartoon style, colors, dark outline thickness and texture exactly.

LAYOUT
- Wide 16:9 landscape, 2560 x 1440 px, full-bleed, no transparency.
- Strict side view, camera level at about chest height of a sitting person, as in a 2D side-scrolling game. The back wall faces the camera; the floor is a horizontal wooden plank floor across the bottom fifth of the image.
- No characters, no text, labels, borders or UI.

ROOM
- One simple room: woven bamboo back wall, rough wooden posts at the left and right, the underside of the thatched roof with bamboo rafters at the top.
- Center-left: a thin woven pandan sleeping mat (tikar) lying flat on the floor with a small flat pillow and a folded plain cloth blanket at its foot. Leave the mat EMPTY (the sleeping boy is a separate sprite placed on top).
- Next to the mat: a small clay oil lamp (pelita) with a tiny flame on a low wooden box, casting a warm orange glow on the nearby wall and floor; the rest of the room falls off into cool dark blue shadow.
- Right side of the back wall: one small open window with simple wooden shutters swung open. Through it only a dark stormy night sky, flat deep blue-gray, no moon, no stars, no rain drawn (rain and lightning are animated in the game).
- A few humble belongings: a fishing net hanging on a wall peg, a woven basket, a wooden water jug, a rolled mat leaning in a corner. A plain cloth curtain hangs in a doorway at the far left.
- Mood: quiet, poor but warm and loved; cozy lamp light against the cold storm outside.

AVOID: furniture like beds, sofas or tables with chairs, glass windows, electric lights, candles in holders, modern objects, rich decorations, gold, people, animals, rain drawn in the window, lightning drawn, top-down or isometric view, photo realism, pixel art, text.

---

## B. Malin tidur (4 frame)

Create ONE production-ready 2D character animation strip only, not a concept board: young Malin sleeping on the floor, 4 frames.

REFERENCE
- Image 2 (Malin style reference): this is the SAME boy. Copy his face, messy black hair, red-orange patterned Minangkabau headband, open gray sleeveless vest, red sash, brown cropped trousers, bare feet, skin tone, thin dark-brown outline and soft painterly shading exactly. Same head size and body proportions.

LAYOUT
- Exactly 4 columns x 1 row = 4 equal cells on a wide 4:1 canvas, read left to right.
- PNG with real transparent alpha background. No mat, floor, pillow, shadow, glow or stray pixels (the mat is part of the background).
- One Malin per cell, centered, same size and same position in every cell, at least 10% empty padding on every side. No text or borders.

POSE
- Strict side view as in a 2D side-scrolling game. He lies on his back on the floor, head on the LEFT, feet on the RIGHT, the back of his body resting on one flat horizontal line (the floor), a plain folded cloth blanket pulled up over his legs and belly. Headband still on.
- Frames 1-3: peaceful sleep, eyes closed, one arm resting on his chest. A slow breathing cycle: frame 1 chest low, frame 2 chest slightly raised, frame 3 chest low again with the head turned very slightly. Differences are small and subtle.
- Frame 4: startled by thunder: he has pushed himself up on one elbow, upper body raised, eyes open wide, looking toward the right (the window), the blanket still over his legs.

AVOID: a bed, a mat, a pillow, standing, sitting fully upright, front view, top-down view, different outfit, shirt under the vest, shoes, changing his face or headband, extra characters, text, cropped head or feet.

---

## C. Ibu memberi selendang (opsional, 4 frame)

Create ONE production-ready 2D character animation strip only, not a concept board: Malin's mother giving a folded shawl, 4 frames.

REFERENCE
- Image 3 (mother sprite sheet): this is the SAME woman. Copy her patterned red head covering, cream shawl, simple cream blouse, maroon sarong, face, proportions, height, outline and soft painterly style exactly.
- Image 4 (shawl item icon): the shawl she gives is exactly this deep red songket shawl with gold Minangkabau motifs and a short gold fringe.

LAYOUT
- Exactly 4 columns x 1 row = 4 equal square cells on a 4:1 canvas, read left to right.
- PNG with real transparent alpha background. No ground, shadow, glow or stray pixels, no text.
- One full-body mother per cell, standing, feet on the same baseline, same size and position in every cell, facing RIGHT, the same side view as Image 3. At least 10% padding on every side.

ANIMATION
1. She holds the folded red shawl against her chest with both hands, looking down at it tenderly.
2. She starts to extend it forward, arms bending outward.
3. Both arms stretched forward at chest height, offering the folded shawl on her open palms, gentle sad smile.
4. Arms forward, hands now empty, palms still open (the shawl has been taken), soft smile.

AVOID: changing her clothes, a different shawl color, an unfolded flying shawl, crying with tears, kneeling, front view, facing left, extra characters, text, cropped feet or head.
