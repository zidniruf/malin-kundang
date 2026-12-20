# 26 — Pembeli lapak: gerakan natural (berjalan masuk, bicara/transaksi, pergi)

Pengganti 2 pose statis di [25](25-pembeli-hd.md). Tiap pembeli punya **3 sprite sheet HD**. Gambar 25 yang sudah
terpasang tetap jadi **acuan desain** (lampirkan di setiap langkah) dan fallback bila sheet belum ada.

Ukuran frame **600×900**, tubuh penuh setinggi ±870 px, **kaki di y=880**, badan di tengah horizontal
(x=300), alpha asli, tanpa bayangan tanah, tanpa garis kisi, tanpa tulisan. Semua frame pada satu sheet harus
persis satu ukuran dan satu garis kaki, karena kode menumpuknya pada titik yang sama.

| Sheet | Berkas | Kanvas | Isi |
| --- | --- | --- | --- |
| A. Masuk | `pov-g-<nama>-masuk.png` | 2400×1800 (4×2) | 8 frame berjalan mendekat, satu siklus langkah mulus |
| B. Bicara/transaksi | `pov-g-<nama>-bicara.png` | 2400×2700 (4×3) | baris 1 diam+napas, baris 2 bicara, baris 3 transaksi |
| C. Pergi | `pov-g-<nama>-pergi.png` | 2400×1800 (4×2) | 8 frame berjalan menjauh, **tampak punggung** |

Nama: `ibu`, `pelaut`, `licik`, `anak`, `perahu`. Total 15 berkas.

**Lampirkan di semua langkah:** `pov-b-<nama>-1.png` dan `-2.png` (desain karakter), R2 (gaya).
Tips: kalau generator sulit menjaga konsistensi 8–12 frame sekaligus, minta **satu baris (4 frame) per
permintaan** dengan lampiran baris sebelumnya, lalu gabungkan sendiri di kanvas akhir.

## Sheet A — Berjalan masuk (8 frame)

```text
Create a character walk-cycle sprite sheet of the attached character (identical face, outfit, proportions and colours), walking TOWARD the viewer, front view with a very slight three-quarter turn. Layout: 4 columns x 2 rows, 8 frames, each cell exactly 600x900, whole sheet 2400x1800. One smooth looping walk cycle: contact, down, passing, up for the left foot (frames 1-4), then the same for the right foot (frames 5-8), arms swinging gently opposite to the legs, slight body bob, the head level. Feet stay on the same baseline at y=880 inside every cell, body centred at x=300, no cell content cropped. Transparent background (true alpha), no grid lines, no ground shadow, no text. + STYLE (tanpa kapal)
```

## Sheet B — Bicara dan transaksi (12 frame)

```text
Create a character sprite sheet of the attached character (identical design), standing behind a counter facing the viewer. Layout: 4 columns x 3 rows, 12 frames, each cell exactly 600x900, whole sheet 2400x2700, feet baseline y=880, body centred at x=300. Row 1 (frames 1-4): idle breathing loop, subtle chest rise, small blink and head tilt. Row 2 (frames 5-8): talking loop with expressive mouth shapes and natural hand gestures: [GERAK BICARA]. Row 3 (frames 9-12): the buying transaction in sequence: [GERAK TRANSAKSI]. Same face and outfit in all frames, transparent background (true alpha), no grid lines, no ground shadow, no text. + STYLE (tanpa kapal)
```

| Nama | [GERAK BICARA] | [GERAK TRANSAKSI] |
| --- | --- | --- |
| ibu | friendly head nods, one hand lifting the shopping basket slightly, then raising one finger while bargaining | reaching forward with an open hand, handing coins, taking the fish bundle, smiling happily |
| pelaut | warm grin, shifting the cloth bundle on his shoulder, gesturing with an open palm | counting coins in his palm, holding one coin up, handing coins forward, laughing |
| licik | smirking, stroking his moustache, pointing at the goods and shaking his head | tapping his money pouch, grudgingly handing a few coins, snatching the goods greedily |
| anak | hopeful big eyes, hands clasped, shy small nods, looking up | holding out both hands, receiving the fish, bringing it to his chest, smiling widely |
| perahu | wiping his brow with one arm, rolling his shoulders, gesturing with the mallet hand | taking out coins, holding them forward, receiving the goods, laughing heartily |

## Sheet C — Pergi (8 frame, tampak punggung)

```text
Create a character walk-cycle sprite sheet of the attached character (same outfit, hair, colours and proportions), walking AWAY from the viewer, seen from behind (back view), carrying whatever he or she holds as in the attached image. Layout: 4 columns x 2 rows, 8 frames, each cell exactly 600x900, whole sheet 2400x1800. One smooth looping walk cycle for the left foot (frames 1-4) and right foot (frames 5-8), arms swinging gently, slight body bob. Feet on baseline y=880 in every cell, body centred at x=300. Show plausible back details of the outfit (back of the head wrap, back of the kebaya, the bundle on the shoulder, and so on). Transparent background (true alpha), no grid lines, no ground shadow, no text. + STYLE (tanpa kapal)
```

**Periksa (semua):** satu ukuran sel, garis kaki sama di semua frame, desain dan warna identik dengan gambar 25,
siklus langkah menyambung dari frame terakhir ke pertama, tepi bersih tanpa halo, sheet C benar-benar
tampak punggung.

Prioritas: A dan C dulu (gerak yang paling terlihat), lalu B.

Sebelumnya: [25](25-pembeli-hd.md) · Kembali ke [README](README.md)
