# 28 — Cinematic kapal berangkat: elemen tambahan

Konteks: cinematic bagian 1 (`cin-leave-village`, kapal menjauh dari kampung saat fajar) kini punya sinar dan
kilau matahari, jejak air buritan, buih melintas, dan camar bersayap mengepak (semua dari aset `fx-*`, `ship-wake`,
`pov-camar`). Yang masih membuatnya terasa kurang hidup adalah **kapalnya sendiri tidak bergerak** karena
menyatu dengan lukisan. Aset di bawah menambah gerak yang tidak bisa dibuat dari kode.

**Lampirkan di semua langkah:** `cin-leave-village.webp` (komposisi, cahaya, warna), R2 (gaya karakter),
dan `fx-buih.png` (gaya efek air). Semua hasil: alpha asli, tanpa tulisan. + STYLE (tanpa kapal) di akhir tiap prompt
bila yang digambar bukan kapal.

## Prioritas

1. **A. Kapal terpisah (paling berpengaruh)** — supaya kapal bisa naik-turun, miring, dan layar berkibar sendiri.
   Prompt sudah ada di [hidup/04](hidup/04-s1-laut.md) (laut tanpa kapal), [hidup/05](hidup/05-s1-kapal.md)
   (lambung dan geladak dengan Malin), dan [hidup/06](hidup/06-s1-layar.md) (layar). Kanvas 2560×1440 yang sama.
   Setelah ketiganya ada, kode membangun cinematic berlapis dan lukisan utuh bisa dilepas.
2. **B. Gelombang depan** — memberi kedalaman.
3. **C. Percik haluan** — gerak air di ujung kapal.
4. **D. Asap dapur kampung** dan **E. Ikan melompat** — detail ambient.

## B. Gelombang depan (latar depan)

Hasil: `fx-ombak-depan.png`, 2560×600, alpha asli. Ditumpuk di dasar layar, bergeser pelan ke kiri-kanan.

```text
Foreground layer only, transparent background (true alpha): a wide band of rolling teal sea waves along the very bottom of the canvas, with curling white foam crests and small spray, seen from low over the water. The top 40% of the canvas fades to fully transparent so it overlays the sea of the attached image. Seamless horizontally (left and right edges match). Warm sunrise light rim on the crests. No ship, no people, no text. Painterly game art matching the attached images. + STYLE (tanpa kapal)
```

**Periksa:** tepi kiri-kanan menyambung; bagian atas transparan halus; tidak ada benda lain.

## C. Percik haluan

Hasil: `fx-percik-haluan.png`, sprite sheet 2048×512 (4 kolom × 1 baris, frame 512×512), alpha asli.

```text
Create a 4-frame looping sprite sheet (2048x512, each cell 512x512): the white bow-wave spray of a wooden sailing boat cutting through water, seen from the side, the bow at the left edge of each cell and the spray rising and falling to the right, droplets and foam. Frame 1 low, frame 2 rising, frame 3 highest, frame 4 falling, smooth loop. Transparent background (true alpha), same baseline in every frame, no boat hull, no text. Painterly style matching the attached water. + STYLE (tanpa kapal)
```

## D. Asap dapur kampung

Hasil: `fx-asap.png`, sprite sheet 1536×256 (6 kolom, frame 256×256), alpha asli. Ditempel di atap rumah kampung.

```text
Create a 6-frame looping sprite sheet (1536x256, each cell 256x256) of a thin wisp of cooking-fire smoke rising from a thatched roof and drifting gently to the right in the morning wind, soft white-grey with a warm orange tint from the sunrise, fading at the top. Frame to frame the smoke curls slightly and loops seamlessly. Transparent background (true alpha), smoke base at the bottom centre of each cell, no roof, no text. Painterly game art. + STYLE (tanpa kapal)
```

## E. Ikan melompat

Hasil: `fx-ikan-lompat.png`, sprite sheet 2400×800 (6 kolom × 2 baris, frame 400×400), alpha asli.

```text
Create a sprite sheet (2400x800, each cell 400x400, 6 columns x 2 rows) of a small shoal of silver flying fish leaping out of the sea. Row 1 (frames 1-6): 3 fish launching from the water with a splash ring, arcing up, side view, left to right. Row 2 (frames 7-12): the same fish gliding at the peak with wings spread, then splashing back into the water. Warm sunrise rim light on the scales. Same baseline in every frame, transparent background (true alpha), no text. Painterly game art matching the attached images. + STYLE (tanpa kapal)
```

**Periksa (semua):** siklus gerak menyambung, ukuran sel dan garis dasar sama, tepi bersih tanpa halo.

Kembali ke [README](README.md) · Rencana lapisan: [chapter2-intro-hidup.md](../chapter2-intro-hidup.md)
