# 45 — Potret wajah untuk ikon percakapan (Babak C)

Hasil: 4 file PNG **transparan**, masing-masing 1:1, **1254×1254** (sama dengan potret Chapter 1):
`malin-adult-portrait.png`, `putri-portrait.png`, `saudagar-portrait.png`, `captain-old-portrait.png`.
Setelah jadi, simpan di `public/assets/ui/chapter1/` dan beri tahu saya; saya yang memasangnya menggantikan potongan wajah sementara (`portrait-*.webp`).

**Lampirkan di SETIAP prompt (wajib, agar gaya sama persis):**
- P1: `public/assets/ui/chapter1/malin-portrait.png` (potret Malin muda Chapter 1) sebagai acuan **gaya garis dan warna**.
- P2: `public/assets/ui/chapter1/captain-portrait.png` (kapten) sebagai acuan gaya kedua.
- Acuan wajah per karakter disebut di tiap prompt (hasil 29 untuk Malin dewasa, 30 untuk Putri).

Kerjakan **satu prompt = satu gambar**, berurutan dari Malin dewasa; hasil yang disetujui dilampirkan di prompt berikutnya agar keempatnya satu keluarga gaya.

## Blok gaya potret (tempel di akhir tiap prompt, disingkat `+ PORTRAIT STYLE`)

```text
PORTRAIT STYLE: exactly the same style as the attached Chapter 1 portraits: a single character bust (head and shoulders) as a game dialogue icon, three-quarter view turned slightly to the viewer's left, bold dark-brown outline, flat warm saturated colours with soft cel shading, clean glossy highlights, thick cream-white sticker border around the whole silhouette, TRANSPARENT background, centred, head fills about 65% of the frame, shoulders cut cleanly at the bottom edge. Expressive friendly face, slightly exaggerated cartoon proportions like the attached references. ONE character only. Do NOT add: background scene, text, watermark, frame box, hands, props, second person.
```

## P1 — Malin dewasa (`malin-adult-portrait.png`)

**Lampirkan:** acuan gaya P1 dan P2, serta hasil 29 (`ref-malin-adult.png`) untuk wajah.

```text
Dialogue portrait of adult Malin, the same character as the attached young Malin portrait but about ten years older: a confident young merchant in his late twenties. Same face shape, thick brows and brown eyes, but sharper jaw and a calm, slightly proud half-smile. Short neat black hair under a dark songket destar (folded headcloth, dark brown with gold pattern) instead of the red headband. A dark-red songket jacket with gold trim over a cream collar shirt, gold-threaded sash edge visible at the shoulder. + PORTRAIT STYLE
```

## P2 — Putri, istri Malin (`putri-portrait.png`)

**Lampirkan:** acuan gaya P1 dan P2, hasil 30 (`ref-wife.png`), dan hasil P1 di atas.

```text
Dialogue portrait of Putri, the merchant's daughter and Malin's wife, early twenties. Black hair in a neat high bun with two small golden flower hairpins, soft oval face, gentle brown eyes, a kind and slightly worried smile. A deep teal silk kebaya with gold embroidery at the collar, small gold earrings and a thin gold necklace. Same face as the attached reference sheet. + PORTRAIT STYLE
```

## P3 — Saudagar, mertua Malin (`saudagar-portrait.png`)

**Lampirkan:** acuan gaya P1 dan P2, serta hasil P1.

```text
Dialogue portrait of the rich elderly merchant (Malin's father-in-law), about sixty-five. Kind, shrewd face with a warm laugh, thick white eyebrows, a neatly trimmed white beard and moustache, deep smile lines. A dark purple songket headcloth with gold pattern, and a navy silk jacket with gold embroidered trim at the collar. Same cartoon proportions as the attached portraits. + PORTRAIT STYLE
```

## P4 — Kapten tua (`captain-old-portrait.png`)

**Lampirkan:** acuan gaya P1 dan P2 (kapten muda; ia orang yang sama, hanya lebih tua), serta hasil P1.

```text
Dialogue portrait of the old ship captain, the same man as the attached captain portrait but twenty years older: weathered kind face, deep laugh lines, thick grey-white hair at the temples and a full white beard with moustache (replacing the dark moustache and goatee). The same red songket headcloth with yellow flower pattern and the same navy jacket with gold trim as the attached captain portrait. Warm, wise, a little tired smile. + PORTRAIT STYLE
```

## Periksa (semua)
- Satu orang saja, latar benar-benar **transparan**, ada garis tepi krem seperti potret Chapter 1.
- Gaya garis dan warna terlihat sekeluarga dengan `malin-portrait.png` dan `captain-portrait.png`.
- Malin dewasa jelas orang yang sama dengan Malin muda; kapten tua jelas orang yang sama dengan kapten Chapter 1.
- Wajah menghadap sedikit ke kiri (karena potret tampil di sisi kanan kotak dialog).
- Bagian bawah terpotong rapi di bahu, tidak ada tangan atau properti.

**Perbaikan:** `Keep the exact style of the attached Chapter 1 portraits: bold dark outline, thick cream sticker border, transparent background. Show only head and shoulders of one character, turned slightly to the left.` Bila latar tidak transparan: `Remove the background completely and output a PNG with a transparent background.`

Sebelumnya: [44](44-latar-hasil.md) · Berikutnya: [46](46-ref-ibu-tua.md)
