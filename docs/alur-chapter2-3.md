# Alur Chapter 2 (rombak) dan Chapter 3

Versi 17 Desember 2026. Prinsip: **selesaikan dulu, poles belakangan.** Adegan baru
dibuat dengan grafik Phaser/placeholder, dan aset ilustrasi ditambahkan kemudian bila
perlu. Ending tunggal: Malin menyangkal Ibu, dikutuk, menjadi batu.

## Lengkung cerita

| Chapter | Tema | Hati Malin |
| --- | --- | --- |
| 1 Kampung | Kasih dan bakti | Sayang Ibu, rendah hati |
| 2 Tangga Perantauan | Kerja keras, lalu godaan | Naik kelas, pelan-pelan menjauh dari Ibu |
| 3 Kembali ke Kampung | Akibat | Malu, sombong, durhaka |

## Penanda hati: Selendang Ibu

Selendang pemberian Ibu (sudah ada di tas dari Chapter 1) punya tiga keadaan,
ditampilkan di HUD:

- `dijaga` — di tas, dibawa ke mana-mana.
- `disimpan` — dilipat di peti, tidak dipakai.
- `disembunyikan` — disingkirkan karena malu.

Disimpan di `state.chapter2.shawl`. Keadaan ini dipakai di Chapter 3.
Selain itu ada penghitung `remember` (0–3): tiap pilihan "ingat Ibu" menambah 1.

## Chapter 2 — Tangga Perantauan

### Babak A — Pelayaran (±3 menit)

Diubah 18 Desember 2026: dibuka dengan intro sinematik, lalu pandangan haluan menghadap laut,
Malin memegang kemudi, dan tantangannya menghindari karang. Tidak ada rintangan lompat dan tidak ada
gameplay bersih-bersih. Rincian dan prompt aset: `docs/chapter2-asset-prompts/README.md`.

1. **Intro bagian 1 (12 detik).** Subuh, kapal menjauh dari kampung. Narasi `chapter2-01-pengantar`, lalu
   teks kedua tentang kampung yang menghilang di kabut. Ilustrasi diberi unsur hidup: goyangan ombak,
   burung camar, kabut bergeser, kilau air. Aksi (E) melewati ke bagian 2.
2. **Intro bagian 2.** Sore keemasan, debu cahaya melayang. Malin memegang selendang Ibu; kapten datang
   dan berkata laut adalah guru, lalu mengajaknya mengemudi (empat baris dialog).
3. **Haluan tenang (9 detik).** "Beberapa hari kemudian…": Malin melangkah masuk ke kemudi, langit memerah,
   angin dan guntur menguat.
4. **Latihan kemudi.** Kapten menyuruh Malin membelokkan kapal ke kiri lalu ke kanan (objektif di HUD
   berubah sesuai kemajuan). Belum ada karang dan waktu belum berjalan.
5. **Mengemudi (40 detik).** Tiga karang pertama jarang dan di sisi yang jelas, lalu tantangan penuh;
   badai menguat sepanjang tantangan (gelap, hujan, kilat, goyang). Menabrak karang → −1 nyawa; nyawa
   habis → awak menolong dan tantangan diulang dari awal (latihan tidak diulang). Jadwal karang
   deterministik dan terbukti selalu dapat dilewati.
6. **Sesudah badai (dialog + pilihan).** Karung awak dulu → +10 Peduli; bekal dulu → tanpa poin.
7. **Cinematic kapal merapat (±8 detik, revisi 20 Desember 2026).** Badai reda, awan terbelah, pelabuhan
   terlihat. Kapal merapat pelan ke dermaga; awak melempar tali dan memasang papan titian. Narasi singkat:
   *"Pelabuhan itu ramai. Untuk pertama kalinya Malin menjejakkan kaki di negeri orang."*
8. **Turun dari kapal.** Kapten melepas Malin di papan titian: *"Kapal ini hanya sampai di sini, Nak.
   Selebihnya jalanmu sendiri."* Malin turun membawa **sekeranjang ikan asin bekal dari Ibu** dan selendang.
   Pemain mengendalikan Malin lagi di dermaga (mulai Babak B).

### Babak B — Merintis: berjualan ikan asin (revisi 20 Desember 2026)

Keputusan: setelah turun dari kapal, Malin **langsung berjualan** di dermaga. Kuli karung dan mandor dihapus
(terlalu panjang dan tidak berkaitan dengan bekal Ibu); pesanan antar lapak diganti dengan berjualan sendiri.
Dagangan: ikan asin bekal dari Ibu (sekeranjang, **6 ikat**), dijual ke warga dan pelaut pelabuhan.

**Tampilan (revisi 20 Desember 2026): sudut pandang Malin seperti tampilan kemudi.** Kamera tetap, Malin menghadap ke depan,
dagangan ada di meja di depannya, dan pembeli berjalan mendekat lalu berdiri menghadap Malin. Belanja modal dihapus agar
lebih sederhana: sesudah pembeli kelima langsung "Beberapa bulan kemudian…" lalu pelaut.

Prinsip: setiap pembeli memunculkan satu keputusan kecil. Pemain belajar bahwa uang berasal dari kerja
sendiri, dan tiap keputusan menyentuh nilai Ibu (Peduli, Jujur, Bakti).

1. **Menggelar lapak.** Pedagang tua (Bu Pedagang, sprite NPC yang ada) menunjukkan sudut dermaga yang kosong:
   *"Gelar tikarmu di situ. Sewanya cukup satu koin, bayar kalau dagangmu laku."* Malin menggelar tikar dan
   menata ikan asin (interaksi singkat: tekan E di titik lapak). Harga pasar: **2 koin per ikat**.
2. **Hari 1, pembeli datang satu per satu (5 pembeli).** Pemain berdiri di lapak; pembeli mendekat. Tiap
   pembeli punya sifat dan pilihan:
   | # | Pembeli | Keputusan | Akibat |
   | --- | --- | --- | --- |
   | 1 | Ibu rumah tangga | Tawar-menawar: jual 2 koin atau turun jadi 1 koin untuk 2 ikat | Latihan mekanik, tanpa poin |
   | 2 | Pelaut | Minta 2 ikat, membayar 5 koin (kelebihan 1) | **Kembalikan** → +10 Jujur; **simpan** → +1 koin |
   | 3 | Pedagang licik | Memaksa harga 1 koin untuk 3 ikat | Menolak = batal jual; menerima = rugi |
   | 4 | **Anak pelabuhan lapar** | Tak punya uang, hanya menatap ikan | **Beri 1 ikat gratis** → +10 Peduli, `remember`+1; **abaikan** → tanpa poin |
   | 5 | Tukang perahu | Membeli 2 ikat sisa, harga penuh | Stok habis; lapak ditutup |
   Setelah semua selesai: Malin membayar sewa 1 koin, menghitung untung, dan makan sisa ikan bila ada.
3. **Modal dan laba.** Di akhir hari Malin punya sekitar 6–10 koin. Pedagang tua: *"Kembalikan modalmu ke ikan
   segar dari nelayan. Dari situ usahamu tumbuh."* Malin membeli ikan baru di dermaga (satu interaksi
   memilih jumlah ikat: 3 atau 6) dan menjualnya lagi besok. Ini jembatan ke montase.
4. **Beberapa bulan kemudian…** Lapak Malin lebih besar, pembeli mengenalnya. Bu Pedagang menawarinya
   bekerja di gudang dagangnya (siapkan Babak C).
5. **Titipan untuk Ibu.** Pelaut yang tadi membeli ikan akan berlayar ke pesisir Sumatra Barat:
   - Titipkan 3 koin dan salam → +10 Bakti, `remember`+1.
   - Nanti saja → tanpa poin.
6. Lanjut ke Babak C.

**Poin Babak B:** Peduli 10 (anak lapar), Jujur 10 (kembalian), Bakti 10 (titipan) — sama dengan versi
lama, jadi total Chapter 2 tetap 70 dan `CHAPTER_TWO_RULES` tidak berubah.

**Dampak ke kode (sudah dikerjakan 20 Desember 2026):**
- Tahap `arrival`, `work`, `trade` diganti `landing` (cinematic merapat + turun), `stall` (menggelar lapak),
  `sell` (loop pembeli), `restock`.
- `state.chapter2`: hapus `securedCargo`, `carryingCargo`, `deliveredOrders`, `carryingOrder`; tambah
  `stock` (6), `sales`, `buyerIndex`. `shareChoice`, `honestyResolved`, `coinChoice` dipakai kembali.
- Placeholder: tikar dan keranjang ikan digambar dengan grafik Phaser; sprite pembeli memakai NPC yang ada.
  Prompt aset lapak dan ikan asin dibuat bila perlu (gaya harus cocok dengan Chapter 1).

### Babak C — Naik kelas (±4 menit, godaan)

> **Status 22 Desember 2026: sudah dikode** (`ChapterTwoScene.js`, tahap `years` → `shawl` → `origin` → `letter` → `closing`).
> Bentuknya cinematic penuh dengan ilustrasi (bukan adegan berjalan): montase 4 kartu, lalu tiga godaan sebagai
> dialog dengan pilihan di atas lukisan, penutup kapal berlayar pulang, lalu layar hasil Chapter 2 (maks 70 poin).
> Aset ada di `public/assets/chapter-2/` (`cin-c0`…`cin-c8`, `shawl-react-*`, ikon selendang, `result-bg-ch2`).
> Selendang yang `disembunyikan` mengeluarkan item selendang dari tas; kebohongan asal-usul dan menyembunyikan selendang
> masing-masing memberi +5 koin tanpa poin kebajikan.

Layar penanda waktu: **"Tahun-tahun berlalu"**. Cinematic montase dengan teks
(placeholder: latar gradasi + teks dan siluet): Malin dipercaya juragan, usahanya
membesar, menikah dengan Putri Saudagar, membeli kapal sendiri.

Tiga keputusan, masing-masing dengan harga:

1. **Selendang.** Di jamuan pesta, istri bertanya tentang kain lusuh di lemari.
   - Simpan baik-baik → selendang `dijaga`, `remember`+1, +10 Bakti. Tetangga
     saudagar mencibir.
   - Taruh di peti → `disimpan`.
   - Sembunyikan → `disembunyikan`, +5 koin hadiah dari mertua.
2. **Asal-usul.** Teman saudagar bertanya, "Kau anak orang mana?"
   - Jujur: "Anak nelayan miskin dari kampung pesisir." → +10 Rendah Hati,
     `remember`+1.
   - Berbohong: "Keluarga bangsawan." → +5 koin.
3. **Surat untuk Ibu.** Kapten tua: *"Sudah lama kita tak singgah ke kampungmu."*
   - Kirim surat sekarang → +10 Peduli.
   - Menunda → tidak ada poin.

**Penutup Chapter 2.** Kapten: *"Layar sudah terpasang. Kita singgah ke kampungmu?"*
Malin menjawab setengah hati: *"Baiklah… singgah sebentar."* Layar hasil Chapter 2
(bintang, poin, selendang).

Poin maksimum Chapter 2: Peduli 30, Jujur 10, Bakti 20, Rendah Hati 10 = **70**.
(`CHAPTER_TWO_RULES` di `state.js` perlu disesuaikan.)

## Chapter 3 — Kembali ke Kampung (revisi 22 Desember 2026)

> **Status 23 Desember 2026: sudah dikode.** Berjalan di `ChapterTwoScene.js` dengan tahap `c3sail` → `c3beach` → `c3curse` →
> `c3done` (mesin ilustrasi penuh layar yang sama dengan Babak C), disambung dari layar hasil Chapter 2 lewat tombol
> "Lanjut ke Chapter 3". Layar hasil akhir: `ChapterThreeResult.jsx`. Poin Chapter 3 maks 20 (Rendah Hati dan Peduli),
> total kebajikan HUD 155. Aset `cin-d1`…`cin-d14`, `result-bg-final` di `public/assets/chapter-2/`.

Keputusan: Chapter 3 **tanpa menjelajah kampung**. Malin naik kapal, pelayaran pulang dibuat cinematic sampai kapal
tiba di pantai kampung, lalu cerita berlanjut di pantai. Bentuknya sama dengan Babak C: ilustrasi penuh layar
(`STILL_STAGES`), dialog, dan pilihan. Tiga babak, ±10–12 menit. Ending tetap satu: Malin menyangkal Ibu dan menjadi batu.

Pilihan bukan mengubah ending, tetapi **nada** (lihat tabel). Pemain yang selalu baik justru melihat Malin goyah
paling lama sebelum tetap menyangkal.

| Keadaan | Pertemuan dengan Ibu | Saat menyangkal |
| --- | --- | --- |
| `shawl` dijaga dan `remember` ≥ 2 | Malin membawa selendang, Ibu mengenalinya, Malin goyah | Suara bergetar, memalingkan wajah |
| `shawl` disimpan | Ibu mengenali wajahnya saja | Ragu sebentar, lalu dingin |
| `shawl` disembunyikan atau `remember` rendah | Ibu seperti orang asing | Langsung dingin dan sombong |

### Babak A — Pelayaran pulang (±4 menit, cinematic + 1 pilihan)
Kapal besar Malin berlayar dari pelabuhan perantauan. Tiap panel berupa lukisan dengan kartu teks atau dialog:
1. **Berangkat.** Kapal meninggalkan pelabuhan saat fajar; Malin dan Putri di haluan, awak menarik layar.
2. **Geladak.** Putri bertanya tentang kampung Malin. Pilihan: *"Kampung nelayan sederhana, tempat Ibuku menunggu"*
   (`remember`+1) atau *"Hanya kampung kecil, tak ada yang istimewa"* (tanpa poin).
3. **Kapten.** Kapten tua berbisik bahwa Ibu Malin pasti menanti; Malin menatap laut. Selendang terlihat atau tidak
   sesuai `shawl`.
4. **Senja.** Garis pantai kampung muncul; Malin gelisah, Putri tersenyum penuh gaya.
5. **Merapat.** Kapal besar bersandar di pantai kampung, warga berkerumun. Narasi: *"Bertahun-tahun kemudian, layar
   besar muncul di teluk kampung itu."*

### Babak B — Di pantai (±5 menit, dialog + pilihan)
Semua di satu lokasi (pantai/dermaga kampung), tanpa berjalan:
1. **Warga.** Pak Nelayan, anak desa, dan ibu penjual ikan menyapa lewat dialog.
   - Pak Nelayan: *"Malin? Anak Mak Ratna? Ibumu setiap sore duduk di dermaga ini menunggu kabarmu."*
     Pilihan: terima kasih sudah menjaga Ibu (+10 Rendah Hati) atau minta jangan keras-keras (tanpa poin).
   - Anak desa: *"Kakek berpakaian emas! Nenek tua itu bilang kau anaknya."* Pilihan: beri koin dan tersenyum
     (+10 Peduli) atau abaikan.
   - Ibu penjual ikan: Ibu sudah sakit dan lemah tetapi tetap datang tiap sore. Tanpa pilihan.
2. **Pertemuan.** Ibu datang tertatih. Dialog menurut tabel di atas.
   Ibu: *"Malin… Malin anakku? Ini Ibu, Nak."*
   Pilihan: *"Ibu… Malin pulang."* (satu langkah mendekat, `remember`+1) atau *"Siapa kau, perempuan tua?"*.
   Bila `remember` ≥ 2, satu baris batin: *"Wajah itu… wajah Ibu."*
3. **Penyangkalan.** Putri: *"Kau punya ibu seperti ini?"* Kerumunan menatap. Malin menyangkal apa pun pilihannya:
   *"Aku tidak mengenalmu. Ibuku bukan perempuan miskin sepertimu!"* Ibu terisak dan berdoa:
   *"Ya Tuhan, kalau dia benar anakku Malin, jadikan dia batu."*

### Babak C — Kutukan dan epilog (±3 menit, cinematic)
1. **Badai.** Langit gelap, angin, petir. Kapal Malin berguncang dan hancur.
2. **Simpuh.** Malin bersimpuh memohon, terlambat. Ia menjadi batu.
3. **Epilog.** Siluet batu Malin di pantai, ombak. Narasi: *"Batu itu masih ada hingga kini…"*
4. **Layar hasil akhir.** Poin empat nilai Chapter 1–3, bintang, keadaan selendang, dan satu kalimat refleksi sesuai
   poin tertinggi dan terendah.

## Rencana implementasi

1. Perbarui `state.js` Chapter 2 (tahap baru, `shawl`, `remember`, aturan poin).
2. Perombakan `ChapterTwoScene`: babak A–C memakai sistem peti, pesanan, dan dialog yang
   ada; tambah layar waktu dan montase.
3. Tambah `ChapterThreeScene` (dermaga, dialog, cinematic kutukan) dan layar hasil akhir.
4. Hubungkan transisi Chapter 2 → 3 dan simpan/muat.
5. Uji alur dari awal sampai akhir, perbarui `agent.md` dan `PRD.md`.
6. Ilustrasi dan narasi suara menyusul bila waktu cukup.
