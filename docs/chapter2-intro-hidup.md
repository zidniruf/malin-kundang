# Intro dan pelayaran Chapter 2 yang terasa hidup

Versi 18 Desember 2026. Menjawab masukan: ilustrasi intro terasa datar karena satu gambar utuh yang hanya
digeser; laut diam; dan Malin memegang dayung di haluan tidak terlihat seperti nakhoda.

## Penyebab "flat"

1. Setiap adegan hanya **satu gambar jadi**, jadi tidak ada kedalaman (semua bagian bergerak sama).
2. Tidak ada **permainan kamera** (hanya zoom pelan) dan tidak ada **fokus** (semua tajam).
3. Tidak ada **cahaya dan bayangan yang bergerak**, laut tidak punya riak, kapal tidak punya gerak sendiri.
4. Pengemudian dari haluan: Malin memegang dayung yang tidak tersambung ke apa pun.

## Prinsip perbaikan

- Bangun tiap adegan dari **lapisan terpisah** (langit, bukit, laut, kapal, layar, kabut, latar depan)
  yang bergerak dengan kecepatan berbeda (parallax).
- Beri **kamera** gerakan nyata: dolly, tracking, push-in, crane, rack focus, goyang tangan halus.
- Beri **kedalaman**: latar depan buram, latar belakang buram saat close-up, vignette, bayangan lembut.
- Beri **atmosfer**: sinar matahari, kabut, percik, debu cahaya, burung, pantulan, kilau.
- Kapal bergerak sendiri: naik-turun, miring, layar berkibar, buih buritan.

Teknis: Phaser 4.2.1 yang terpasang sudah punya filter **Blur, Bokeh (tilt-shift), Displacement (riak air),
Shadow, Glow, Vignette, ColorMatrix (grading warna)** sehingga blur, riak, bayangan, dan perubahan warna
senja ke badai bisa dibuat dari kode. Yang tidak bisa dari kode adalah memisahkan lapisan gambar; itu
yang dibuatkan prompt di folder `docs/chapter2-asset-prompts/hidup/`.

## Cara Malin mengemudi (nakhoda)

Keputusan Anda: **sudut pandang orang pertama dari buritan dengan roda kemudi** (acuan foto geladak kapal
dan roda kayu-emas buatan Anda). Pemain berdiri di belakang roda dan menatap sepanjang geladak: tali-temali
menyempit ke atas di kedua sisi, tiang dan layar di tengah, haluan merah-emas jauh di ujung, laut luas di
baliknya. Kedua tangan Malin memegang roda. Belok kiri/kanan: **roda berputar** (diputar kode), kapal miring,
cakrawala dan layar bergeser, buih dan karang lewat di kedua sisi haluan.

## Alur intro (±55 detik)

| # | Adegan | Kamera | Lapisan bergerak | Efek |
| --- | --- | --- | --- | --- |
| 1 | Fajar, kapal menjauh dari kampung (12 dtk) | Dolly ke kanan mengikuti kapal + push-in 8%, goyang halus | Langit 0,1× · bukit 0,2× · kampung 0,35× (mengecil ke kiri) · laut 0,6× · kapal 1× naik-turun, layar berkibar · tiang dermaga depan 1,8× melintas cepat | Latar depan buram, kabut bergeser, sinar matahari, buih buritan, burung camar, kilau air, riak air, vignette |
| 2 | Malin menoleh (5 dtk) | Potong halus ke close-up, rack focus: latar kampung buram lalu mengecil | Malin tajam, rambut dan ikat kepala tertiup angin, latar buram bergeser | Bokeh, kilau cahaya, vignette hangat |
| 3 | Sore keemasan, selendang (15 dtk) | Tracking dari Malin ke kapten masuk, lalu push-in ke Malin saat dialog | Latar laut 0,3× · geladak depan 1× · kapten berjalan masuk · bayangan layar menyapu dek | Debu cahaya, lens flare lewat di belakang layar, latar buram tipis saat dialog |
| 4 | Hari berlalu (6 dtk) | Tembakan lebar, kapal kecil di laut luas | Awan melintas cepat, langit berubah emas → merah → ungu, kapal bergoyang | Perubahan warna (grading), kartu "Beberapa hari kemudian…" |
| 5 | Malin ke kemudi (6 dtk) | Crane turun dari atas geladak ke belakang roda, lalu masuk ke sudut pandang Malin | Malin berjalan ke roda kemudi dan memegangnya, layar menegang | Guntur pertama, angin, kamera goyang makin kuat |
| 6 | Latihan lalu tantangan | Tampilan buritan (di atas) | Lihat bagian "Tampilan pelayaran" | Badai menguat |

## Tampilan pelayaran (roda kemudi, orang pertama)

Urutan lapisan dari belakang ke depan:
1. Laut dan langit (`sail-sea.webp`) dengan riak (Displacement), irisan bergerak, dan karang.
2. **Layar** (`h-layar`) yang berkibar dan menegang saat belok.
3. **Geladak** (`h-kapal-depan`: papan, tali, tiang, gubuk, haluan, tiang penyangga roda) yang miring dan naik-turun.
4. **Roda** (`h-roda`) berputar mengikuti kemudi, **tangan Malin** (`h-tangan`) tetap menggenggam di atasnya.
5. Buih dan percik di kedua sisi haluan, hujan, kilat, vignette, bayangan.

## Daftar aset baru

Semua lapisan satu adegan memakai **kanvas yang sama (2560×1440)** dan ditumpuk pada koordinat 0,0. Prompt
bertahap ada di folder `hidup/`, mulai dari [README](hidup/README.md). Elemen yang sudah ada tidak dibuat
ulang: laut-langit `sail-sea.webp`, karang, percikan, riak kapal, burung camar (prompt 18 lama).

## Urutan implementasi yang disarankan

1. **Kerangka kamera dan efek** (kode): sistem lapisan parallax, rig kamera (dolly, push-in, crane, goyang),
   filter blur, vignette, riak air, grading warna. Bisa dibuat sekarang dan diuji dengan gambar yang ada.
2. **Pasang aset lapisan** adegan 1, lalu 2, 3, dan seterusnya begitu file jadi.
3. **Pindahkan tampilan pelayaran ke sudut pandang roda kemudi** setelah aset 16–19 jadi.
