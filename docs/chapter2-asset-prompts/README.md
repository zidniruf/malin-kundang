# Prompt aset intro dan pelayaran Chapter 2

Versi 18 Desember 2026. Setiap elemen punya file sendiri, dikerjakan **berurutan**: satu file = satu
gambar, dan hasil yang sudah disetujui dilampirkan sebagai referensi di file berikutnya. Dengan begitu
generator gambar tidak melenceng dari konsep. Kapal selalu kapal Chapter 1 (perahu dagang bergubuk
jerami), bukan kapal besar berpagar balustrade seperti lukisan sementara `sail-bow.webp`.

## Cara kerja

- Kerjakan dalam **satu percakapan/sesi** yang sama bila alatnya mendukung, urut dari file 01.
- Jangan lanjut sebelum hasil lolos bagian **Periksa** di file itu.
- Bila gagal, jangan tulis ulang prompt. Kirim kalimat **Perbaikan** pada gambar yang sama.
- Setelah jadi, beri tahu saya nama filenya; saya yang memasangnya di game.
- Prompt memakai bahasa Inggris karena lebih stabil di generator gambar.

## Daftar file (urutan pengerjaan)

| # | File | Hasil | Wajib? |
| --- | --- | --- | --- |
| 01 | [01-ref-kapal-depan.md](01-ref-kapal-depan.md) | `ref-ship-front.png` (referensi saja) | Ya |
| 02 | [02-laut-langit.md](02-laut-langit.md) | `sail-sea.webp` | Ya |
| 03 | [03-haluan-kapal.md](03-haluan-kapal.md) | `sail-bow.png` | Ya |
| 04 | [04-karang-pertama.md](04-karang-pertama.md) | `rock-0.png` | Disarankan |
| 05 | [05-karang-lainnya.md](05-karang-lainnya.md) | `rock-1.png`, `rock-2.png` | Disarankan |
| 06 | [06-intro-kampung.md](06-intro-kampung.md) | `cin-leave-village.webp` | Intro |
| 07 | [07-intro-selendang.md](07-intro-selendang.md) | `cin-deck-shawl.webp` | Intro |
| 08 | [08-malin-kemudi.md](08-malin-kemudi.md) | `malin-helm.png` | Opsional |
| 09 | [09-pengganti-placeholder.md](09-pengganti-placeholder.md) | langit, laut, pantai, riak | Opsional |
| 10 | [10-efek.md](10-efek.md) | `fx-splash.png` | Opsional |
| 14–18 | [14-langit-sunset.md](14-langit-sunset.md), [15-awan-melayang.md](15-awan-melayang.md), [16-layar-tali.md](16-layar-tali.md), [17-malin-kemudi-pose.md](17-malin-kemudi-pose.md), [18-burung-camar.md](18-burung-camar.md) | Peningkatan pelayaran: langit terpisah, awan melayang, layar dan tali, pose belokan, burung | Opsional |
| 11–13 | [11-mandor-gudang.md](11-mandor-gudang.md), [12-anak-pelabuhan.md](12-anak-pelabuhan.md), [13-pelaut-pulang.md](13-pelaut-pulang.md) | Karakter Babak B (opsional; sekarang memakai sprite NPC yang ada) | Opsional |

| 19–23 | [19-cin-merapat.md](19-cin-merapat.md), [20-cin-turun-kapal.md](20-cin-turun-kapal.md), [21-lapak-dermaga.md](21-lapak-dermaga.md), [22-ikan-asin-ikon.md](22-ikan-asin-ikon.md), [23-pembeli.md](23-pembeli.md) | Konsep 20 Des: kapal merapat, Malin turun, lapak ikan asin, pembeli | Konsep baru |
| 24 | [24-pov-lapak.md](24-pov-lapak.md) | Lapak sudut pandang Malin: latar, meja, tangan, pembeli menghadap depan (menggantikan 21–23) | Konsep revisi |
| 25 | [25-pembeli-hd.md](25-pembeli-hd.md) | Pembeli lapak: gambar tunggal HD 2 pose (terpasang) | Terpasang |
| 26 | [26-pembeli-gerak.md](26-pembeli-gerak.md) | Pembeli lapak: sprite sheet HD berjalan masuk, bicara/transaksi, dan pergi | Terpasang |
| 27 | [27-lapak-bertahap.md](27-lapak-bertahap.md) | Lapak bertambah ramai dalam 3 tahap: lapisan tambahan, benda kecil, suasana dermaga | Terpasang (lapisan + suasana) |
| 28 | [28-cin-berangkat-tambahan.md](28-cin-berangkat-tambahan.md) | Cinematic kapal berangkat: kapal terpisah (04–06), gelombang depan, percik haluan, asap, ikan melompat | Sebagian terpasang (efek); kapal terpisah menunggu |

**Versi berlapis (agar hidup):** lihat [hidup/README.md](hidup/README.md) dan [../chapter2-intro-hidup.md](../chapter2-intro-hidup.md).

Urutan terpenting: 01 → 02 → 03. Setelah 03 selesai, kirim `sail-sea.webp` dan `sail-bow.png`; saya pasang
dulu supaya karang bisa lewat di bawah lambung kapal.

## Referensi dasar (siapkan sebelum mulai)

| Kode | File | Dipakai untuk |
| --- | --- | --- |
| R1 | `public/assets/chapter-1/kit/ship-sail.webp` | Desain kapal (WAJIB di semua langkah yang ada kapal) |
| R2 | `public/assets/characters/malin/malin-gameplay-spritesheet.png` | Desain Malin |
| R3 | `public/assets/characters/npc/npc-kapten-kapal.png` | Desain kapten |
| R4 | `public/assets/chapter-2/sail-bow.webp` | HANYA untuk suasana warna laut dan langit (bukan desain kapal) |
| R5 | foto geladak dari belakang roda (kiriman Anda) | HANYA untuk komposisi sudut pandang tampilan kemudi (bukan gaya, bukan desain kapal) |
| R6 | gambar roda kemudi kayu-emas (kiriman Anda) | Desain roda kemudi; simpan di `art-source/chapter-2/roda-kemudi-ref.png` |

## Blok gaya

Tempel di akhir setiap prompt (disingkat `+ STYLE`). Untuk prompt tanpa kapal, hapus kalimat tentang kapal
(disingkat `+ STYLE (tanpa kapal)`).

```text
STYLE: hand-painted 2D game illustration, warm saturated colours, soft painterly brush texture, gentle
outlines, tropical Indonesian atmosphere. The ship must match reference R1 exactly: a small wooden
Minangkabau-style trading boat with a thatched-roof bamboo cabin hut, one tall bamboo mast, one
cream patched sail with rope rigging, warm wooden hull with red, cream and teal stripes, and a curved
red-and-gold carved prow. Do NOT add: balustrade railing, cannons, galleon parts, extra masts, text,
watermark, UI.
```
