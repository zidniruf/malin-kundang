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

## Chapter 3 — Kembali ke Kampung

### 1. Kapal merapat (cinematic singkat)
Kapal besar Malin tiba di dermaga kampung. Warga berkerumun. Narasi:
*"Bertahun-tahun kemudian, layar besar muncul di teluk kampung itu."*

### 2. Jelajah dermaga (gameplay ringan, peta Chapter 1 bagian dermaga)
Malin berjalan di dermaga dengan istri dan awak. Tiga warga:

- **Pak Nelayan:** *"Malin? Anak Mak Ratna? Ibumu setiap sore duduk di dermaga ini
  menunggu kabarmu."*
  - "Benar, Pak. Terima kasih sudah menjaga Ibu." → +10 Rendah Hati.
  - "Jangan keras-keras, Pak. Istriku mendengar." → tidak ada poin.
- **Anak desa:** *"Kakek berpakaian emas! Nenek tua itu bilang kau anaknya."*
  - Beri koin dan tersenyum → +10 Peduli.
  - Abaikan → tidak ada poin.
- **Ibu penjual ikan:** memberi tahu Ibu sudah sakit dan lemah, tetap datang tiap sore.
  Tidak ada pilihan, hanya dialog dan Malin tertegun.

### 3. Pertemuan dengan Ibu (cinematic dialog)
Ibu datang tertatih. Dialog tergantung `shawl`:

- `dijaga`: Malin membawa selendang; Ibu mengenalinya, menangis, memanggilnya.
- `disimpan`: Ibu tidak melihat selendang, tetapi mengenali wajah Malin.
- `disembunyikan`: Ibu hanya melihat orang asing, tapi tetap memanggil "Malin?".

**Ibu:** *"Malin… Malin anakku? Ini Ibu, Nak."*

Pilihan Malin (dua pilihan, ending tetap sama):
- *"Ibu… Malin pulang."* — Malin ragu, mendekat satu langkah. (`remember`+1)
- *"Siapa kau, perempuan tua?"* — langsung menyangkal.

Jika `remember` ≥ 2, Malin terlihat goyah dulu (satu baris batin: *"Wajah itu… wajah
Ibu."*). Kalau tidak, ia langsung dingin.

### 4. Penyangkalan (klimaks)
Istri: *"Kau punya ibu seperti ini?"* Malin menoleh pada kerumunan lalu berkata:
*"Aku tidak mengenalmu. Ibuku bukan perempuan miskin sepertimu!"*
Ibu terisak dan berdoa: *"Ya Tuhan, kalau dia benar anakku Malin, jadikan dia
batu."*

### 5. Kutukan (cinematic badai)
Langit gelap, angin, petir. Kapal Malin berguncang dan hancur. Malin bersimpuh,
memohon, terlambat. Ia menjadi batu.

### 6. Epilog dan refleksi
Siluet batu Malin di pantai, ombak. Narasi: *"Batu itu masih ada hingga kini…"*
Layar hasil akhir: poin empat nilai dari Chapter 1–3, bintang, keadaan selendang,
dan satu kalimat refleksi sesuai poin tertinggi dan terendah.

## Rencana implementasi

1. Perbarui `state.js` Chapter 2 (tahap baru, `shawl`, `remember`, aturan poin).
2. Perombakan `ChapterTwoScene`: babak A–C memakai sistem peti, pesanan, dan dialog yang
   ada; tambah layar waktu dan montase.
3. Tambah `ChapterThreeScene` (dermaga, dialog, cinematic kutukan) dan layar hasil akhir.
4. Hubungkan transisi Chapter 2 → 3 dan simpan/muat.
5. Uji alur dari awal sampai akhir, perbarui `agent.md` dan `PRD.md`.
6. Ilustrasi dan narasi suara menyusul bila waktu cukup.
