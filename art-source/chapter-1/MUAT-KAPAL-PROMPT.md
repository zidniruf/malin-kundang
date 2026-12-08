# Prompt aset memuat karung ke kapal (Chapter 1, Bagian 3b)

Misi kapten: Malin memanggul karung dari tumpukan di dermaga, naik **titian** ke dek kapal
`ship-sail`, lalu memasukkan karung ke **palka** (lubang muatan di dek). Karung tidak lagi ditumpuk
di luar kapal. Titian yang sama dipakai lagi untuk cinematic naik kapal di hari kedua.

Ada dua gambar terpisah karena bentuknya berbeda:

| Aset | Berkas sumber | Keluaran game | Isi |
| --- | --- | --- | --- |
| A. Titian | `art-source/chapter-1/titian-source.png` | `public/assets/chapter-1/kit/gangway.webp` | Satu papan titian miring dari dermaga ke bibir kapal |
| B. Palka | `art-source/chapter-1/palka-source.png` | `public/assets/chapter-1/kit/hatch-{kosong,isi,tutup}.webp` | Lembar 3×1: palka kosong, berisi karung, tertutup |

**Lampirkan sebagai referensi (keduanya):**
1. `public/assets/chapter-1/kit/ship-sail.webp`: kapal tempat titian bersandar dan palka berada.
   Warna kayu, tali, outline, dan pencahayaan harus sama.
2. `public/assets/chapter-1/kit/dock-stairs.webp`: papan dermaga (warna dan serat kayu titian).
3. `public/assets/chapter-1/kit/sacks.webp`: karung muatan yang masuk ke palka (khusus prompt B).

**Setelah dibuat:**
- Simpan sumber dengan nama di tabel di atas. Skrip akan memotong, merapikan alpha, dan
  menyamakan skala dengan kapal.
- Catat alat, tanggal, dan prompt ini di `ASSET_PROVENANCE.md`.
- Ukuran di game (sebagai acuan, skrip yang menyesuaikan): titian ±260×110 px dengan naik ±80 px
  dari dermaga ke dek; palka ±150 px lebar, cukup untuk satu karung (±105 px).

---

## A. Titian (gangway)

Create ONE production-ready 2D game prop only, not a concept board: a wooden boarding gangway plank for a traditional West Sumatran (Minangkabau) wooden sailing boat.

REFERENCE
- Image 1 (the boat) and Image 2 (dock stairs): match their soft hand-painted cartoon style, warm wood colors, wood grain, rope texture, dark outline thickness and top-left lighting exactly. Style only, do not copy their shapes.

LAYOUT
- One single prop centered on a wide 3:1 canvas, filling about 85% of the width, with at least 6% empty padding on every side.
- PNG with real transparent alpha background. No colored fringe, halo, glow, ground shadow, water, dock, boat or stray pixels.
- No text, labels, numbers, borders or scenery.

PROP
- Strict side view (camera level, as in a 2D side-scrolling game), the same view as Image 1.
- One long, sturdy plank made of two or three weathered brown boards joined side by side, with small horizontal wooden cleats nailed across the top surface at even spacing so bare feet do not slip.
- It slopes upward from LEFT to RIGHT at about 18 degrees: the left end is low and flat (it rests on a dock), the right end is high and ends in two short curved wooden hooks that would hang over a boat's rail.
- A single rope handrail runs along the plank above it, tied to two thin bamboo posts (one near each end), sagging slightly between them, same rope as the rigging in Image 1.
- The top walking surface is a clean straight line so a character can walk along it.

AVOID: stairs with risers, a ladder, metal parts, modern railings, a bridge with arches, a dock, the boat itself, water, characters, sacks, extra props, perspective from above, cropped ends, realistic photo style, pixel art.

---

## B. Palka (lubang muatan di dek), 3 keadaan

Create ONE production-ready 2D game prop sheet only, not a concept board: the cargo hatch in the deck of a traditional West Sumatran (Minangkabau) wooden sailing boat, shown in three states.

REFERENCE
- Image 1 (the boat) and Image 2 (dock stairs): match their soft hand-painted cartoon style, warm wood colors, dark outline thickness and top-left lighting exactly.
- Image 3 (cargo sacks): the sacks inside the hatch are exactly these sacks: same cream burlap, red woven pattern band and tied neck.

LAYOUT
- Exactly 3 columns x 1 row = 3 equal-sized square cells on a 3:1 canvas. Read left to right.
- PNG with real transparent alpha background. No colored fringe, halo, glow, ground shadow or stray pixels.
- No text, labels, numbers, borders, grid lines, panels or scenery.
- Exactly one hatch per cell. The hatch is the SAME size, shape and position in all three cells, sitting on the same bottom baseline, filling about 75% of the cell width, with at least 10% empty padding on every side.

PROP
- A low rectangular wooden hatch frame (coaming) about knee height, made of thick dark-brown boards with iron-free wooden pegs and a rope wrapped around one corner post.
- Seen from the side with the camera slightly above (about 20 degrees), so the dark open mouth of the hatch is visible as a narrow opening on top, while the front of the frame is mostly a side view that fits a 2D side-scrolling game.
- The bottom edge of the frame is straight and flat: it stands on the boat's deck.

STATES
1. KOSONG: the hatch is open and empty, a deep dark-brown shadow inside the opening.
2. ISI: the hatch is open and filled with cargo: the tops of three or four sacks from Image 3 poke out above the opening, packed tightly, one of them slightly tilted.
3. TUTUP: the hatch is closed with a lid of three wooden planks laid across the top, tied down with one rope crossing over the lid. The full cargo is hidden.

AVOID: a modern metal hatch, a trapdoor seen straight from above, glowing light inside, people, hands, a boat or deck behind it, water, loose sacks outside the hatch, different hatch sizes between cells, extra props, cropped edges, realistic photo style, pixel art.
