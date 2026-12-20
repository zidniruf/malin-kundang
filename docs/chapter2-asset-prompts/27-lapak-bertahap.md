# 27 — Lapak Malin bertambah ramai (konsep bertahap + elemen pendukung)

Masalah: kartu "Beberapa bulan kemudian…" tidak terasa karena lapaknya sama persis dengan Hari 1.
Solusi: lapak **tumbuh dalam 3 tahap**. Tiap tahap menambah lapisan transparan di atas meja
([24b](24-pov-lapak.md)), jadi pemain *melihat* kerja jujur Malin membuahkan hasil. Kanvas besar 2400×1600 seperti
24b supaya bertumpuk di koordinat 0,0.

**Lampirkan di semua langkah:** `pov-stall-bg.webp`, `pov-stall-meja.png` (komposisi + gaya), R2, `keranjang-ikan.png`.
Semua hasil: alpha asli, tanpa orang, tanpa tulisan. + STYLE (tanpa kapal) di akhir tiap prompt.

## Alur tahap

| Tahap | Kartu waktu | Lapak | Suasana dermaga | Cerita |
| --- | --- | --- | --- | --- |
| 1 | Hari 1 | tikar, satu keranjang ikan asin, dua ikat lepas, mangkuk koin (sudah ada) | sepi, 1 pembeli sekali datang | Malin baru, gugup |
| 2 | Beberapa minggu kemudian | + rak bambu gantung ikan, timbangan, papan harga, keranjang kedua, koin lebih banyak | beberapa pejalan kaki dan camar | pelanggan mulai kenal |
| 3 | Beberapa bulan kemudian | + atap kain peneduh, lampion, papan nama lapak, peti dan kendi dagangan, selendang Ibu terpajang rapi, koin bertumpuk | ramai: pejalan kaki, kucing, perahu lewat | lapak dikenal; pelaut menawarkan titipan untuk Ibu |

Selendang Ibu terpajang di tahap 3 sengaja: mengingatkan janji Malin pada Ibu tepat sebelum pilihan mengirim koin.

## A. Lapisan lapak (utama)

### A2 — tambahan tahap 2

Hasil: `pov-lapak-t2.png`, 2400×1600. Hanya barang **baru**; meja dasar tidak digambar ulang.

```text
Overlay layer only, transparent background (true alpha), first-person view from behind a small harbour market stall, same camera and style as the attached counter. Add ONLY these new items, nothing else: on the far left counter edge a small brass hanging-scale with two pans and a few weights; on the right of the counter a second smaller woven basket filled with dried salted fish bundles; in front of the existing coin dish a neat small stack of coins; a small bamboo stick price tag; at the top left corner a bamboo frame rack hanging six dried salted fish on strings (partly cropped by the canvas edge, upper area transparent elsewhere). Do not redraw the counter, the big basket or the background. No people, no text. Painterly game art matching the attached images. + STYLE (tanpa kapal)
```

### A3 — tambahan tahap 3

Hasil: `pov-lapak-t3.png`, 2400×1600. Ditumpuk di atas A2.

```text
Overlay layer only, transparent background (true alpha), same camera and style as the attached stall images. Add ONLY these new items: a draped red-and-cream patterned cloth awning stretched across the very top of the canvas between two bamboo posts at the far left and right, with three hanging glowing paper lanterns; a small wooden shop sign hanging from the awning centre showing only a carved fish emblem and no letters; at the far right post a folded red woven shawl (a mother's keepsake) neatly draped over the post, the only red-shawl item; on the counter left a stack of two small wooden crates of dried goods and a clay water jar; a taller neat stack of coins in the coin dish. The middle of the canvas stays transparent so the jetty remains visible. Do not redraw the counter or the basket. No people, no text. Painterly game art. + STYLE (tanpa kapal)
```

**Periksa A2/A3:** hanya barang baru, tidak menutupi tengah dermaga (tempat pembeli berdiri), cahaya sama (senja
oranye), tidak ada huruf di papan nama.

## B. Elemen kecil terpisah (boleh dipakai ulang)

Masing-masing 512×512, alpha asli, satu benda di tengah:

| Berkas | Isi |
| --- | --- |
| `lapak-timbangan.png` | timbangan kuningan dua piring dengan anak timbangan |
| `lapak-koin-1.png` / `-2.png` / `-3.png` | mangkuk koin: sedikit / sedang / bertumpuk penuh (satu seri, sudut sama) |
| `lapak-papan-harga.png` | papan harga bambu kecil berkosong (tanpa angka) |
| `lapak-terasi.png` | bungkusan daun berisi terasi dan sebungkus garam kasar |
| `lapak-selendang.png` | selendang merah Ibu terlipat rapi di atas bantal tikar |

Pola prompt:

```text
Single game item, centred on a 512x512 transparent canvas (true alpha): [BENDA]. Painterly hand-drawn Minangkabau harbour market style, same lighting as the attached images, soft rim light from warm sunset. No hands, no text, no shadow on the ground. + STYLE (tanpa kapal)
```

## C. Suasana dermaga (hidup)

Kerangka sama dengan sheet NPC: kanvas 4 kolom, frame dengan kaki/dasar di garis tetap, alpha asli.

| Berkas | Kanvas | Isi |
| --- | --- | --- |
| `pov-camar.png` | 1600×800 (4×2, frame 400×400) | camar terbang mengepak, 8 frame siklus mulus, tampak samping |
| `pov-kucing.png` | 1600×800 (4×2, frame 400×400) | kucing pelabuhan: 4 frame duduk menjilat, 4 frame berjalan, tampak depan-tiga-perempat |
| `pov-pejalan.png` | 2400×1800 (4×3, frame 600×600) | tiga orang kecil berbeda (nelayan, ibu membawa keranjang, anak berlari) berjalan menyamping, 4 frame tiap baris, ditampilkan kecil di kejauhan |
| `pov-perahu-lewat.png` | 1200×600 | perahu layar kecil tampak samping, untuk bergerak pelan di laut tahap 3 |

```text
Create a [JUDUL] sprite sheet: [LAYOUT]. [ISI]. Same hand-painted style and warm sunset lighting as the attached harbour images. Transparent background (true alpha), identical frame size, same baseline in every frame, no grid lines, no text. + STYLE (tanpa kapal)
```

**Periksa:** siklus gerak menyambung, ukuran dan garis dasar sama di semua frame, tidak ada halo di tepi.

## Rencana kode (setelah aset ada)

1. Tahap lapak disimpan sebagai angka 1–3 di `chapter2` (turunan dari `buyerIndex` dan kartu waktu).
2. A2/A3 ditumpuk di atas meja (di bawah tangan Malin); B dipakai untuk koin yang bertambah dan selendang.
3. Pergantian tahap saat kartu waktu: layar menggelap, lapak berganti, kartu tampil.
4. C hanya aktif di tahap 2–3 dan dimatikan bila `reducedMotion`.

Prioritas: A2, A3 (paling terlihat), lalu B koin dan selendang, lalu C camar dan pejalan.

Sebelumnya: [26](26-pembeli-gerak.md) · Kembali ke [README](README.md)
