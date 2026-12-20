# Prompt aset berlapis agar intro dan pelayaran hidup

Rencana alur, kamera, dan efek: [docs/chapter2-intro-hidup.md](../../chapter2-intro-hidup.md). Folder ini berisi
prompt **satu file per elemen**. Berbeda dari prompt sebelumnya (satu ilustrasi jadi), di sini setiap adegan
dipecah menjadi **lapisan transparan** yang bergerak dengan kecepatan berbeda.

## Aturan yang membuat lapisan pas

- **Keyframe dulu.** Ilustrasi yang sudah Anda buat (`cin-leave-village.webp`, `cin-deck-shawl.webp`) menjadi
  acuan komposisi. Setiap lapisan dibuat dengan melampirkan keyframe itu dan meminta HANYA satu bagian.
- **Kanvas sama.** Semua lapisan satu adegan berukuran persis sama dengan keyframe (2560×1440) supaya
  ditumpuk pada koordinat 0,0. Jangan crop atau geser.
- **Bagian yang tertutup harus digambar.** Misalnya laut di belakang kapal dan dinding di belakang orang,
  supaya tidak berlubang saat lapisan bergerak.
- **Satu lapisan per prompt**, urut dari atas ke bawah tabel. Bila gagal, kirim koreksi satu kalimat pada
  gambar yang sama, jangan tulis ulang.
- Setelah selesai, beri tahu saya nama file; saya yang memasangnya. Lapisan boleh dikirim sebagian, adegan
  akan dipasang satu per satu.
- Blok gaya dan referensi R1–R4: [README utama](../README.md#blok-gaya).

## Urutan

| # | File | Adegan | Hasil | Isi |
| --- | --- | --- | --- | --- |
| 01 | [01-s1-langit.md](01-s1-langit.md) | 1 Fajar | `s1-langit.webp` | Langit fajar dan matahari |
| 02 | [02-s1-bukit.md](02-s1-bukit.md) | 1 Fajar | `s1-bukit.png` | Bukit jauh berkabut |
| 03 | [03-s1-kampung.md](03-s1-kampung.md) | 1 Fajar | `s1-kampung.png` | Kampung dan dermaga |
| 04 | [04-s1-laut.md](04-s1-laut.md) | 1 Fajar | `s1-laut.webp` | Laut yang bisa diulang |
| 05 | [05-s1-kapal.md](05-s1-kapal.md) | 1 Fajar | `s1-kapal.png` | Badan kapal (tanpa layar) |
| 06 | [06-s1-layar.md](06-s1-layar.md) | 1 Fajar | `s1-layar.png` | Layar dan tali |
| 07 | [07-s1-dermaga-depan.md](07-s1-dermaga-depan.md) | 1 Fajar | `s1-dermaga-depan.png` | Tiang dermaga latar depan (buram) |
| 08 | [08-s1-kabut.md](08-s1-kabut.md) | 1 Fajar | `s1-kabut.png` | Pita kabut pagi |
| 09 | [09-s2-malin-closeup.md](09-s2-malin-closeup.md) | 2 Menoleh | `s2-malin-closeup.png` | Malin close-up menoleh |
| 10 | [10-s2-latar.md](10-s2-latar.md) | 2 Menoleh | `s2-latar.webp` | Latar kampung untuk diburamkan |
| 11 | [11-s3-latar.md](11-s3-latar.md) | 3 Selendang | `s3-latar.webp` | Latar laut dan langit senja dari geladak |
| 12 | [12-s3-geladak.md](12-s3-geladak.md) | 3 Selendang | `s3-geladak.png` | Geladak, gubuk, dan layar (latar depan) |
| 13 | [13-s3-malin.md](13-s3-malin.md) | 3 Selendang | `s3-malin.png` | Malin duduk memegang selendang |
| 14 | [14-s3-kapten.md](14-s3-kapten.md) | 3 Selendang | `s3-kapten.png` | Kapten berjalan masuk |
| 15 | [15-s3-bayangan-layar.md](15-s3-bayangan-layar.md) | 3 Selendang | `s3-bayangan-layar.png` | Bayangan layar yang menyapu dek |
| 16 | [16-h-kapal-depan.md](16-h-kapal-depan.md) | 5–6 Kemudi | `h-kapal-depan.png` | Geladak dari belakang roda (sudut pandang Malin) |
| 17 | [17-h-layar.md](17-h-layar.md) | 5–6 Kemudi | `h-layar.png` | Layar dan tali atas |
| 18 | [18-h-roda-kemudi.md](18-h-roda-kemudi.md) | 5–6 Kemudi | `h-roda.png` | Roda kemudi (bisa diputar) |
| 19 | [19-h-tangan.md](19-h-tangan.md) | 5–6 Kemudi | `h-tangan.png` | Tangan Malin memegang roda |
| 20 | [20-fx-sinar.md](20-fx-sinar.md) | Efek | `fx-sinar.png` | Sinar matahari (god rays) |
| 21 | [21-fx-flare.md](21-fx-flare.md) | Efek | `fx-flare.png` | Lens flare matahari |
| 22 | [22-fx-buih.md](22-fx-buih.md) | Efek | `fx-buih.png` | Garis buih yang bisa diulang |
| 23 | [23-fx-hujan.md](23-fx-hujan.md) | Efek | `fx-hujan.png` | Ubin hujan |
| 24 | [24-fx-kilat.md](24-fx-kilat.md) | Efek | `fx-kilat.png` | Kilat bercabang |
| 25 | [25-fx-ombak.md](25-fx-ombak.md) | Efek | `fx-ombak-0..2.png` | Puncak ombak (3 variasi) |
| 26 | [26-fx-riak-lambung.md](26-fx-riak-lambung.md) | Efek | `fx-riak-kiri/kanan.png` | Percikan di sisi lambung |

Elemen yang tidak perlu dibuat ulang: laut-langit pelayaran `sail-sea.webp`, karang, percikan, riak kapal,
burung camar (prompt 18 lama), langit dan awan melayang (prompt 14 dan 15 lama).

## Prioritas bila waktu terbatas

1. Adegan 1 (01–08) dan efek (20–24): kesan pertama paling kuat.
2. Tampilan kemudi (16–19): menjawab "Malin seperti nakhoda".
3. Adegan 2 dan 3 (09–15).
