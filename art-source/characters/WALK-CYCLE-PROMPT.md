# Prompt perbaikan animasi jalan Malin (baris 2 sheet gameplay)

Animasi `malin-walk` (frame 8–15 di `public/assets/characters/malin/malin-gameplay-spritesheet.png`)
terlihat patah-patah. Hasil pengukuran sheet sekarang:

| Frame | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lebar langkah (px) | 142 | 147 | 80 | 144 | 120 | 100 | 99 | 101 |
| Kesan pose | langkah lebar | langkah lebar | kaki rapat | langkah lebar | sedang | rapat | rapat | rapat |

Penyebab patah-patah:
- **Dua langkah tidak simetris.** Setengah siklus pertama (8–11) melangkah lebar, setengah kedua
  (12–15) hampir tidak melangkah. Kaki terlihat "meloncat" di frame 11→12 dan 15→8.
- **Urutan pose tidak berurutan.** Frame 10 (kaki rapat) berada di antara dua langkah lebar,
  sehingga kaki membuka-menutup-membuka dalam 3 frame.
- **Kaki kiri dan kanan tidak jelas bergantian**, dan badan tidak naik-turun mengikuti langkah.

Yang dibuat ulang hanya **satu baris jalan (8 frame)**. Baris idle, lari, lompat, jongkok, dan
bicara tetap dipakai.

**Lampirkan sebagai referensi:**
1. `public/assets/characters/malin/malin-gameplay-spritesheet.png`: identitas, pakaian, proporsi,
   tinggi badan, sudut pandang, outline, dan warna. Ini referensi utama.
2. `public/assets/characters/malin/malin-opening-spritesheet.png` (sangat disarankan): baris 2-nya
   adalah siklus jalan yang benar dan simetris (lebar langkah 140, 100, 61, 97, 141, 104, 62, 82 px).
   Dipakai hanya sebagai contoh urutan langkah; abaikan buntalan di punggungnya.

**Setelah dibuat:**
- Simpan sebagai `art-source/characters/malin-walk-row-source.png`.
- Skrip `build_malin_sheets.py` akan memasang baris ini menggantikan frame 8–15 dan menjangkar
  ulang setiap frame (pusat kepala x=140, kaki y=264, tinggi sama dengan frame idle).
- Setelah dipasang, kecepatan animasi (`frameRate` di `src/game/malinAssets.js`) disetel agar
  telapak kaki tidak meluncur di lantai.
- Catat alat, tanggal, dan prompt ini di `ASSET_PROVENANCE.md`.

**Bila hasilnya tidak konsisten:** buat ulang dengan menambahkan hasil terbaik sebelumnya sebagai
referensi tambahan, dan tegaskan bagian "STRIDE SYMMETRY".

---

Create ONE production-ready 2D character animation strip only, not a concept board: a smooth, natural 8-frame walk cycle loop of young Malin.

REFERENCE
- Image 1 (Malin gameplay sprite sheet): this is the SAME character. Copy his face, hair, headband, outfit, body proportions, height, viewing angle, outline thickness, colors and soft hand-painted style exactly. His standing height and head size must match the idle frames in the top row of Image 1. Do not redesign him.
- Image 2 (optional): a walk row with the correct step order. Use only its timing and leg order; ignore the bundle on his back.

LAYOUT
- Exactly 8 columns x 1 row = 8 equal-sized square cells on an 8:1 canvas. Read left to right.
- PNG with real transparent alpha background. No colored fringe, halo, glow, ground shadow or stray pixels.
- No labels, text, numbers, borders, grid lines, panels or scenery.
- Exactly one Malin per cell, full body head to feet, centered horizontally, with at least 10% empty padding on every side. Nothing crosses a cell edge.

CHARACTER
- Young Malin, about 15 years old, slim. Tan skin, messy black hair, red-orange patterned Minangkabau headband with short red tails, open gray sleeveless vest, red cloth sash around the waist, loose brown cropped trousers ending below the knee, bare feet. Empty hands. No bag, bundle, basket or weapon.
- Side view facing RIGHT in every frame, the same angle as the idle frames of Image 1.

WALK CYCLE (classic 8-frame walk, calm everyday pace, not running)
1. CONTACT (right leg): right (front) heel touches the ground far ahead, toes up; left leg straight behind, on its toes. Arms: left arm forward, right arm back. Widest stride.
2. DOWN: weight drops onto the right leg, right knee bends a little. The whole body is at its LOWEST point. Back foot starts to lift.
3. PASSING: left leg swings forward past the right leg, left knee bent and foot lifted just off the ground; right leg straight under the body. Arms close to the body. Body at its HIGHEST point.
4. UP: right leg pushes off on its toes behind; left leg reaching forward, about to land. Body slightly high.
5. CONTACT (left leg): exactly like frame 1 but with the legs and arms SWAPPED: left heel touches the ground far ahead, right leg straight behind. Right arm forward, left arm back. Same stride width as frame 1.
6. DOWN: like frame 2 with legs swapped. Lowest point.
7. PASSING: like frame 3 with legs swapped: right leg swings forward past the left leg. Highest point.
8. UP: like frame 4 with legs swapped. Leads smoothly back into frame 1.

STRIDE SYMMETRY (most important)
- Frames 5-8 are the same four poses as frames 1-4 with the left and right legs (and arms) swapped. Their stride widths, leg angles and timing must match frame for frame. Both halves of the cycle are equally wide; never wide steps in one half and small steps in the other.
- Stride width follows one smooth curve: widest at contact (1, 5), slightly narrower at down (2, 6), narrowest at passing (3, 7), widening at up (4, 8).
- Make the two legs easy to tell apart: the far leg (farther from the viewer) is slightly darker and partly behind the near leg. Same for the arms.
- Arms swing opposite to the legs, gently, elbows slightly bent, hands relaxed. The arm swing mirrors between the two halves.

CONSISTENCY
- Same character scale, head size, proportions, colors and outline in all 8 cells.
- The supporting foot stands on the same ground baseline in every cell.
- Head height moves only with the walk bob: lowest in frames 2 and 6, highest in frames 3 and 7, about 3% of his height in total. No other jumping up and down.
- The head and torso stay at the same horizontal position in every cell (the walk is in place, as on a treadmill); only the legs and arms move.
- The torso stays upright with a very slight forward lean, the same lean in every frame.

AVOID: running, jogging, jumping, marching with high knees, tiptoeing, sliding poses, the same leg in front in every frame, both feet together in the contact frames, uneven stride widths, a body that moves left or right between cells, changing the face, hair, headband or outfit, a shirt under the vest, shoes or sandals, front or back view, facing left, motion lines, dust, shadows, text, cropped feet, hands or head.

---

## Revisi 1 (8 Des 2026): tambahkan ke prompt di atas

Hasil pertama (`~/Downloads/asset/malin-walk-row-source.png`) sudah punya lebar langkah yang simetris,
tetapi gaya gambarnya berbeda dari sheet gameplay, dan frame 5 sama dengan frame 1 (tangan dan kaki
tidak bergantian). Untuk percobaan berikutnya:

**Lampirkan:**
1. `art-source/characters/malin-style-reference.png`: frame idle dan bicara dari sheet gameplay.
   Ini sekarang referensi UTAMA untuk gaya.
2. `public/assets/characters/malin/malin-gameplay-spritesheet.png`
3. Hasil pertama (`malin-walk-row-source.png`): hanya untuk urutan dan lebar langkah.

Tambahkan teks ini di akhir prompt:

```
REVISION (most important, overrides anything above)
- STYLE: match Image 1 exactly, not Image 3. Soft painterly shading with gentle gradients, THIN dark-brown outline (not thick black cartoon lines), the same muted colors. Head size exactly as in Image 1: the head is about one fifth of his full height, not bigger. Messy, slightly spiky black hair as in Image 1. The red-orange headband's two short tails hang down beside the side of the head, as in Image 1; no bow or knot sticking out at the back.
- ANGLE: the same slight three-quarter side view as Image 1 (chest turned a little toward the viewer, both shoulders visible), facing right. Not a flat profile.
- Image 3 (previous attempt): keep only its stride widths and step timing. Do not copy its drawing style.
- ALTERNATION: frame 5 must NOT look like frame 1. In frame 1 the FAR leg (darker, partly hidden) is in front and the NEAR arm swings forward in front of the torso. In frame 5 the NEAR leg (lighter, fully visible) is in front and the FAR arm swings forward while the near arm swings back behind the hip. The same rule applies to frames 2/6, 3/7 and 4/8.
- Draw the far leg and far arm clearly darker than the near ones so the alternation is readable at small size.
```
