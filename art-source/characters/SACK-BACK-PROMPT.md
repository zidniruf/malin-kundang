# Prompt aset karung dagangan gendong (tanpa karakter)

Untuk Chapter 1 Bagian "Membantu di Pelabuhan": Malin memuat 3 karung ke kapal. Pengganti
keranjang ikan di punggung; memakai titik tempel yang sama (`basketAnchors.json`).

**Lampirkan sebagai referensi gaya:**
1. `public/assets/chapter-1/kit/sacks.webp` (karung di dermaga — warna dan bahan harus sama)
2. `art-source/characters/fish-basket-back-source.png` (ukuran, sudut pandang, dan tali gendong)

**Setelah dibuat:** simpan sebagai `art-source/characters/sack-back-source.png`. Lima kemiringan
(0–32°) dibuat oleh skrip seperti `fish-basket-back.png` di `build_malin_carry_assets.py`,
jadi cukup SATU gambar tegak. Catat alat, tanggal, dan prompt di `ASSET_PROVENANCE.md`.

---

Create ONE production-ready 2D game prop only: a single burlap trade sack that a boy carries on his back.

REFERENCE
- Image 1 (game sacks prop): match its burlap texture, beige-tan color, red woven pattern band, tied neck, outline thickness and lighting exactly. It must look like one of those sacks.
- Image 2 (game fish basket carried on the back): match its size, side-view angle, outline, painted style and the beige rope shoulder straps.

OBJECT
- Side view, seen straight from the side, as if worn on the back of a character facing RIGHT. The carrier's back would be on the RIGHT side of the sack.
- One plump burlap sack filled with rice or trade goods, slightly taller than wide, softly rounded, with a nearly flat right side that rests against the back.
- The neck is gathered and tied with brown rope at the top; a short tuft of burlap sticks up.
- A thin red woven pattern band across the middle, like the reference sacks.
- Two short beige rope shoulder straps attached to the right side, one near the top and one near the base, forming one simple loop that extends only a little to the right.
- Sits upright. Childhood-sized load: about the same size as the basket in Image 2. Simple, light, readable at small size.

OUTPUT
- Exactly one sack, centered on a square 1:1 canvas, filling about 70% of the canvas height.
- PNG with real transparent alpha background. No colored fringe, halo, glow, ground shadow or stray pixels.
- Soft painted cartoon style with a clean dark outline, consistent with the references.

AVOID: character, hands, text, labels, printed letters or logos on the sack, background, extra sacks, spilled grain, plastic bag, modern backpack, basket, front view, top-down view, cropped edges.
