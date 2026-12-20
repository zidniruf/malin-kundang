# 25 — Pembeli lapak HD (gambar tunggal, pengganti sprite sheet 24d)

Alasan: sprite sheet 200×216 per frame dibesarkan ±4× di layar sehingga pecah. Di lapak pembeli cukup berdiri
di depan meja, jadi **tidak perlu sheet berjalan**. Tiap pembeli dibuat sebagai **gambar tunggal besar**;
gerak berjalan dibuat kode (membesar dari cakrawala, bergoyang naik-turun), napas dan aksi lewat 2 pose.

Per pembeli, 2 berkas PNG alpha asli, **1200×1800**, seluruh badan menghadap depan, kaki menyentuh dasar kanvas
(margin 20 px), kepala sedikit di bawah tepi atas, desain identik di kedua pose:
- `pov-b-<nama>-1.png`: berdiri netral, ramah.
- `pov-b-<nama>-2.png`: pose aksi (lihat tabel).

Nama: `ibu`, `pelaut`, `licik`, `anak`, `perahu`. Total 10 gambar.

**Lampirkan:** hasil langkah a lama (desain karakter yang sudah disetujui, `pov-pembeli-<nama>.png`) supaya desain
tetap sama, dan R2 untuk gaya.

Prompt pose 1:

```text
Same character as the attached (identical face, outfit and proportions), redrawn in high resolution, full body, front view, standing relaxed and friendly, facing the viewer. Canvas 1200x1800, feet touching the bottom with 20px margin, crisp clean painted outlines, no blur, transparent background (true alpha), no ground shadow, no text. + STYLE (tanpa kapal)
```

Prompt pose 2 (lampirkan pose 1):

```text
Same character and same design as the attached, same canvas 1200x1800 and same feet position, but [AKSI]. Transparent background (true alpha), no text. + STYLE (tanpa kapal)
```

| Nama | [AKSI] |
| --- | --- |
| ibu | holding up one finger while bargaining, smiling |
| pelaut | holding a coin up between two fingers, laughing |
| licik | stroking his moustache with one hand, other hand pointing at the goods, smirking |
| anak | holding out both hands upward with hopeful eyes |
| perahu | wiping his brow with one arm, holding out coins in the other hand, grinning |

**Periksa:** ukuran dan posisi kaki sama di kedua pose; wajah dan baju sama; tepi bersih tanpa halo.

Sebelumnya: [24](24-pov-lapak.md) · Kembali ke [README](README.md)
