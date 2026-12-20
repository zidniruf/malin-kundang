# 19 — Tangan Malin memegang roda (dua aset terpisah, lengan panjang)

Adegan: 5–6 Kemudi. Hasil: **dua file** `h-tangan-kiri.png` dan `h-tangan-kanan.png`, masing-masing 600×1500, alpha asli.

Sudut pandang orang pertama. Satu file = satu tangan + lengan utuh. Kepalan di dekat bagian atas kanvas, lengan
memanjang lurus-miring ke bawah dan **keluar lewat tepi bawah kanvas** (tepi bawah akan berada di luar layar).
Tidak ada ujung lengan yang terpotong di sisi kiri/kanan/atas: seluruh lengan harus berada di dalam kanvas.
Kode memutar gambar ini mengelilingi titik kepalan mengikuti putaran roda, jadi lengan tidak diregangkan.

**Lampirkan:** hasil 18 (`h-roda.png`) sebagai acuan ukuran gagang, R2 (Malin), dan `h-tangan.png` lama sebagai acuan warna kulit.

**Tangan kiri** (`h-tangan-kiri.png`):
```text
Paint ONLY Malin's LEFT forearm and hand, first-person view from behind, gripping a wooden steering-wheel handle: fist closed around a horizontal grip, knuckles facing up, wrist slightly bent. Place the fist at x=300, y=220 on a 600x1500 canvas. The forearm runs down from the fist, slightly slanting toward the bottom-left, with realistic constant thickness (about 150 px wide, gently widening to 190 px), and exits through the BOTTOM edge of the canvas. The whole arm stays fully inside the canvas on the left, right and top sides with at least 40 px of empty transparent margin (no cropped edges). Malin's skin tone, wrist cord on the wrist, light sleeveless vest so the arm is bare, as in reference R2 and the old hands image. Warm sunset light from the front. Transparent background (true alpha), no wheel, no body, no shadow, no text. + STYLE
```

**Tangan kanan** (`h-tangan-kanan.png`):
```text
Same as the left one, mirrored: Malin's RIGHT forearm and hand, fist at x=300, y=220, forearm slanting slightly toward the bottom-right and exiting through the BOTTOM edge, no wrist cord. Same size, margins, skin tone, light and style. + STYLE
```

**Periksa**
- Lengan utuh dari kepalan sampai tepi bawah; tidak ada tepi terpotong di sisi/atas.
- Kepalan tepat di x=300, y=220 (kode memakai titik ini sebagai titik genggam).
- Ketebalan lengan wajar, tidak terlihat diregangkan.

Sebelumnya: [18](18-h-roda-kemudi.md) · Kembali ke [README](README.md) · Berikutnya: [20](20-fx-sinar.md)
