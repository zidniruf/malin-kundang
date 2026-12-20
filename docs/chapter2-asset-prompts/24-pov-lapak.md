# 24 — Lapak sudut pandang Malin (latar, meja, pembeli menghadap depan)

Konsep 20 Desember 2026 (revisi): adegan jualan memakai **sudut pandang orang pertama seperti tampilan kemudi**.
Malin menghadap ke depan, dagangan ada di meja di depannya, dan pembeli datang berjalan menghampiri meja lalu
berdiri menghadap Malin. Kamera tetap. Saat ini game memakai gambar sementara (latar `stall-bg`, meja dari
bentuk dasar, keranjang dan ikan dari aset 22, pembeli sprite samping); aset di bawah menggantikannya.

Semua kanvas besar di sini 2400×1600 seperti tampilan kemudi (`h-kapal-depan.png`), supaya ditumpuk pada
koordinat 0,0.

**Lampirkan di semua langkah:** `stall-bg.webp` (suasana pelabuhan senja), `keranjang-ikan.png`, `ikan-ikat.png`
(dagangan), R2 (Malin), dan `h-kapal-depan.webp` (contoh komposisi sudut pandang dari belakang).

## Langkah a — Latar dermaga dari balik meja

Hasil: `pov-stall-bg.webp`, 2400×1600, tanpa orang.

```text
First-person view from behind a small harbour market stall, looking forward along a busy wooden harbour jetty at golden-hour sunset. The jetty planks run away from the viewer toward the horizon with perspective, wooden bollards with ropes along both edges, warehouses and market stalls with colourful awnings and hanging lanterns on the left and right, drying fish racks, stacked sacks and crates, calm teal sea on both sides, a village of Minangkabau roofs on a green hill in the distance, boats and masts, a glowing orange-pink sky with the sun low. The centre of the jetty directly ahead is open and empty (customers will walk there). No people, no characters, no stall counter in this layer, no text. Hand-painted style matching the attached harbour images. + STYLE (tanpa kapal)
```

**Periksa:** bagian tengah dermaga kosong dan lapang; perspektif mengarah ke cakrawala; tidak ada orang.

## Langkah b — Meja dan dagangan di depan Malin (latar depan)

Hasil: `pov-stall-meja.png`, 2400×1600, alpha asli. Hanya seperempat bawah kanvas yang berisi.

```text
Foreground layer only, first-person view from behind a wooden stall counter, transparent background (true alpha). At the bottom quarter of the canvas: the front of a rustic bamboo-and-plank counter spanning the full width, covered with a woven pandan mat, a red-and-cream patterned cloth hanging over its front edge, bamboo posts at the far left and right edges holding a draped cloth awning at the very top corners. On the counter centre: the round woven basket full of dried salted fish bundles (same as the attached basket), a hand-written blank price tag on a small bamboo stick, a few loose fish bundles and a small coin dish on the right. Everything above the counter is fully transparent so a harbour background shows through. No people, no text. Painterly game art, same style and lighting as the attached images. + STYLE (tanpa kapal)
```

**Periksa:** hanya bagian bawah terisi; bagian atas transparan; keranjang berada di tengah meja.

## Langkah c — Tangan Malin di meja (opsional)

Hasil: `pov-stall-tangan.png`, 900×900, alpha asli: dua tangan Malin terulur dari bawah, satu memegang seikat ikan,
satu terbuka menerima koin. Pakai gaya dan warna kulit yang sama dengan [hidup/19](hidup/19-h-tangan.md).

```text
First-person view: Malin's two forearms and hands reaching forward from the bottom of the canvas over a counter, the right hand holding a bundle of dried salted fish tied with raffia, the left hand open palm up to receive coins. Same skin tone, wrist cord on the left wrist and art style as the attached hands image. Transparent background (true alpha), no counter, no body, no text. + STYLE (tanpa kapal)
```

## Langkah d — Pembeli menghadap depan (5 lembar sprite)

Pembeli sekarang **menghadap pemain** (tampak depan), jadi sprite samping yang ada tidak cocok. Format sama dengan
sprite NPC lain: kanvas 800×648, 4 kolom × 3 baris, tiap frame 200×216, kaki di y=210, alpha asli. Isi baris:

- Baris 1 (frame 0–3): diam menghadap depan, napas pelan.
- Baris 2 (4–7): **berjalan mendekat**, tampak depan atau tiga perempat depan, langkah bergantian.
- Baris 3 (8–11): aksi (berbeda tiap pembeli, lihat tabel).

**Lampirkan di langkah a tiap pembeli:** R2 (gaya) dan `public/assets/characters/npc/npc-penjual-ikan.png` (format).
Langkah a = satu pose berdiri tampak depan; langkah b = lembar sprite dari hasil a.

Pola prompt langkah a:

```text
Front view, full body, standing and facing the viewer: [DESKRIPSI]. Plain light background, same hand-painted style, proportions and outline weight as the attached characters. One character only, no text. + STYLE (tanpa kapal)
```

Pola prompt langkah b:

```text
Create a 4x3 sprite sheet (800x648, each cell 200x216, feet on baseline y=210) of the attached character, same design, FACING THE VIEWER. Row 1: idle facing front, 4 frames. Row 2: walking toward the viewer, 4 frames. Row 3: [AKSI]. Transparent background (true alpha), no grid lines, no text.
```

| Berkas | [DESKRIPSI] | [AKSI] baris 3 |
| --- | --- | --- |
| `pov-pembeli-ibu.png` | friendly middle-aged Minangkabau housewife, head cloth, colourful kebaya blouse and batik sarong, small woven shopping basket on her arm | haggling with a raised finger, nodding happily, handing over coins |
| `pov-pembeli-pelaut.png` | weathered sailor in his thirties, striped sleeveless shirt, rolled trousers, a rolled cloth bundle on his shoulder, friendly grin | counting coins in his palm, handing over a coin, laughing |
| `pov-pembeli-licik.png` | sly middle-aged harbour merchant, thin moustache, silk head wrap, striped long-sleeved shirt with sash, rings on his fingers, money pouch at his belt, smirking | stroking moustache, pointing at the goods and shaking his head, counting coins greedily |
| `pov-pembeli-anak.png` | thin harbour child about 8 years old, messy hair, worn oversized shirt and shorts, bare feet, hopeful hungry eyes, hands clasped | looking up with hopeful eyes, holding out both hands, eating happily |
| `pov-pembeli-perahu.png` | sturdy middle-aged boatbuilder, sun-tanned, sleeveless worn vest, rolled-up trousers, sawdust on his arms, mallet in his belt, cloth around his head | wiping brow, holding out coins, laughing |

**Resolusi tinggi:** lebih baik pakai gambar tunggal HD, lihat [25](25-pembeli-hd.md). Atau karena pembeli tampil besar di layar, buat sheet 4× lebih besar: kanvas **3200×2592**, tiap frame **800×864**, kaki di y=840, tata letak sama persis. Kode akan menyesuaikan skala frame.

**Periksa (semua):** menghadap depan di semua frame; desain sama di semua frame; kaki sejajar; latar transparan;
tidak ada tulisan.

Prioritas bila waktu terbatas: a (latar) dan b (meja) dulu, lalu pembeli (d), lalu tangan (c).

Sebelumnya: [23](23-pembeli.md) · Kembali ke [README](README.md)
