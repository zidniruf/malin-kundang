# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# MALIN KUNDANG – CHAPTER 1: KAMPUNG NELAYAN

**Nama Game:** Malin Kundang: The Moral Adventure  
**Chapter:** 01 – Kampung Nelayan  
**Genre:** Adventure, Exploration, Platformer, Educational Game  
**Game Engine:** Phaser 4.2.1  
**Framework:** React + Vite  
**Platform:** Web Desktop, Tablet, dan Mobile Landscape  
**Gameplay Perspective:** 2D / 2.5D Side-Scrolling  
**Versi Dokumen:** 1.2 (8 Desember 2026)  
**Status:** Acuan implementasi dan pengujian

### Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | 27 November 2026 | Rancangan awal: antar ikan, berjualan, bantu nelayan, pelabuhan, pamit. |
| 1.2 | 8 Desember 2026 | Bagian 3b baru "Membantu di Pelabuhan": nelayan mengarahkan Malin ke kapten; kapten menguji Malin memuat 3 karung lalu menyebut kapal berangkat besok pagi. Dialog nelayan disesuaikan dengan implementasi; dialog kapten di Bagian 7 menyambung hari pertama. |
| 1.1 | 8 Desember 2026 | Misi berjualan dipindah ke Chapter 2. Alur baru: antar ikan → bantu nelayan → tawaran merantau → pulang, minta izin, tidur (cinematic) → pagi berangkat lewat jalan rusak sambil mengumpulkan item → pamit pedagang ikan dan bekal → naik kapal. Ditambah Poin Kebajikan, tas item, dan kontrol mobile terbaru. Ukuran world disesuaikan dengan kode. |

---

# 1. PROJECT OVERVIEW

## 1.1 Deskripsi Game

Malin Kundang: The Moral Adventure merupakan game petualangan edukasi yang mengangkat cerita rakyat Indonesia, khususnya cerita Malin Kundang dari Sumatera Barat.

Game menggunakan perspektif 2D/2.5D side-scrolling dengan lingkungan ilustrasi kartun yang memiliki kedalaman visual, animasi karakter, interaksi NPC, eksplorasi, dan aktivitas gameplay.

Game terdiri dari tiga chapter dengan satu ending sesuai legenda:

| Chapter | Judul | Isi singkat |
|---|---|---|
| 1 | Kampung Nelayan | Kehidupan Malin bersama Ibu sampai Malin berangkat merantau. |
| 2 | Perjalanan Merantau | Bekerja di kapal, berdagang di pulau seberang, Malin menjadi kaya. |
| 3 | Kembali ke Kampung | Malin pulang, menyangkal Ibu, dan dikutuk menjadi batu. |

Chapter 1 mengambil latar satu hari terakhir Malin di kampung nelayan, ditambah pagi keberangkatannya.

## 1.2 Tujuan Chapter 1

1. Memperkenalkan kehidupan Malin sebelum merantau.
2. Memperlihatkan hubungan Malin dengan ibunya.
3. Memperlihatkan karakter Malin yang rajin dan suka membantu.
4. Memberikan pengalaman eksplorasi kampung nelayan.
5. Memperkenalkan mekanik dasar: berjalan, melompat, memanjat, membawa barang, berinteraksi, dan mengumpulkan item.
6. Menjelaskan alasan Malin ingin merantau.
7. Memperlihatkan Malin meminta izin dan berjanji tidak melupakan ibunya.
8. Mengakhiri chapter dengan Malin naik kapal dan meninggalkan kampung.

## 1.3 Target Pengalaman Pemain

- Kehidupan masyarakat kampung nelayan.
- Aktivitas membantu keluarga dan tetangga.
- Tantangan sederhana dalam perjalanan.
- Perpisahan yang hangat dengan Ibu dan warga kampung.
- Keinginan Malin memperbaiki kehidupan keluarganya.

## 1.4 Nilai edukasi

Nilai yang diajarkan sepanjang game:

| Nilai | Contoh di Chapter 1 |
|---|---|
| Bakti | Menuruti permintaan Ibu, meminta izin sebelum pergi, berjanji tidak melupakan Ibu. |
| Peduli | Membantu nelayan, mengembalikan barang warga yang tercecer. |
| Jujur | Mengembalikan barang yang bukan milik Malin. |
| Rendah Hati | Berterima kasih atas pemberian dan nasihat warga. |

# 2. TARGET PLATFORM DAN TEKNOLOGI

## 2.1 Platform

Game berbasis web dan dapat dijalankan melalui browser.

Perangkat target:
- Desktop / PC.
- Laptop.
- Tablet.
- Smartphone dalam posisi horizontal (landscape).

## 2.2 Teknologi

| Teknologi | Fungsi |
|---|---|
| React | UI, menu, dialog, HUD, dan integrasi aplikasi |
| Phaser 4.2.1 | Gameplay dan rendering game |
| Vite | Development dan build |
| JavaScript | Logika gameplay |
| CSS / Tailwind | Tampilan UI |
| PNG / WebP | Background, karakter, dan objek |
| Spritesheet | Animasi karakter |

## 2.3 Ketentuan teknis

- Pertahankan konfigurasi Phaser yang sudah ada.
- Jangan membuat ulang sistem opening dan cinematic.
- Jangan menghapus gameplay yang sudah berfungsi.
- Jangan mengubah versi dependency tanpa kebutuhan.
- Integrasikan fitur baru ke struktur proyek yang sudah tersedia.
- Pisahkan UI React dan gameplay Phaser secara jelas; komunikasi melalui `EventBus`.

# 3. WORLD DESIGN

## 3.1 Konsep Map

Chapter 1 menggunakan satu map panjang dengan sistem horizontal side-scrolling. Pemain berjalan dari rumah Malin menuju pasar ikan, dermaga nelayan, dan pelabuhan tanpa berpindah scene.

Map yang sama dipakai dalam **dua keadaan**:

| Keadaan | Kapan | Perbedaan |
|---|---|---|
| Siang | Bagian 1–2 (antar ikan, bantu nelayan) | Map normal. |
| Pagi setelah badai | Bagian 6–8 (berangkat merantau) | Jalan rusak: pohon tumbang, papan/jembatan patah, genangan lumpur, barang warga tercecer, dan item yang dapat diambil. |

Keadaan pagi dibuat dengan mengubah penempatan elemen kit (`layout.js`), bukan dengan membuat world baru.

## 3.2 Spesifikasi World

| Komponen | Spesifikasi |
|---|---|
| World width | 8202 px (`WORLD_WIDTH` di `src/game/chapter1/layout.js`) |
| World height | 849 px |
| Viewport referensi | 1280 × 720 px |
| Jumlah area | 6 area |
| Arah eksplorasi | Kiri ke kanan |
| Kamera | Side-scrolling mengikuti Malin |
| Ground referensi | Y = 600 |
| Spawn Malin | X = 700 (menyambung cinematic opening) |

## 3.3 Pembagian Area

| Area | Koordinat X | Fungsi |
|---|---:|---|
| Rumah Malin | 0–1280 | Awal cerita, Ibu, keranjang ikan, adegan izin dan tidur |
| Jalan Kampung | 1280–2350 | Tanah bawah menerus dan jalur atas opsional dengan tali panjat |
| Jalur Bukit | 2350–4350 | Tanah bertingkat, duri, jurang, dan lompatan antarpulau tanah |
| Pasar Ikan | 4350–5600 | Tujuan antar ikan; pamit pedagang ikan dan bekal |
| Dermaga Nelayan | 5600–7050 | Membantu nelayan; tawaran merantau |
| Pelabuhan | 7050–8202 | Kapal dagang dan keberangkatan |

Arahan pemilik proyek, 27 November 2026: jalur dari rumah sampai pasar memakai tanah, bukan papan dermaga. Tali dapat dipanjat, dan jalur bertingkat harus bisa dilalui dalam dua arah.

## 3.4 Desain Visual

- Kartun 2D/2.5D, hand-painted environment.
- Warna cerah dan hangat; pagi setelah badai lebih basah dan berkabut tipis.
- Arsitektur rumah panggung pesisir Minangkabau.
- Pasar ikan tradisional, dermaga kayu, kapal dagang tradisional.
- Laut tropis dan pegunungan.

Background dipisahkan menjadi layer: sky, mountains, sea, village background, midground, ground, characters, foreground.

# 4. STORYLINE CHAPTER 1

## 4.1 Sinopsis

Malin Kundang adalah pemuda sederhana yang tinggal bersama ibunya di sebuah kampung nelayan. Ia dikenal rajin, berbakti, dan suka membantu.

Suatu pagi, Ibu meminta Malin mengantarkan hasil tangkapan ikan ke pasar. Malin melewati jalan kampung dan jalur bukit sampai keranjang ikan tiba di tangan pedagang.

Setelah itu Malin melewati dermaga dan membantu seorang nelayan mengumpulkan pelampung jaring yang terlepas. Sebagai balasan, nelayan bercerita tentang pemuda kampung yang berhasil di pulau seberang, lalu memberi tahu bahwa kapal dagang di pelabuhan sedang mencari awak. Di pelabuhan, kapten menguji kesungguhan Malin dengan memintanya memuat karung dagangan ke kapal. Puas melihat Malin bekerja, kapten memberi tahu bahwa kapal berangkat **besok pagi**.

Malin pulang dan meminta izin kepada ibunya. Dengan berat hati Ibu merestui, dan Malin berjanji tidak akan melupakan Ibu. Malam itu badai datang.

Keesokan paginya Malin berangkat. Jalan kampung rusak akibat badai. Di sepanjang jalan Malin mengumpulkan barang yang ia perlukan dan mengembalikan barang warga yang tercecer. Di pasar, pedagang ikan berpesan agar Malin berhati-hati dan memberinya bekal ikan. Malin tiba di pelabuhan dan naik ke kapal dagang.

## 4.2 Urutan Cerita

1. Ibu meminta Malin mengantarkan ikan ke pasar.
2. Malin mengantarkan ikan ke pasar.
3. Malin membantu nelayan mengumpulkan pelampung.
4. Nelayan menceritakan peluang merantau dan mengarahkan Malin ke kapten kapal.
4b. Malin membantu memuat karung di pelabuhan; kapten mengajak Malin ikut berlayar besok pagi.
5. Malin pulang (cinematic).
6. Malin meminta izin kepada Ibu (cinematic + pilihan dialog).
7. Malin tidur; malam badai (cinematic).
8. Pagi hari: Malin berangkat melewati jalan rusak dan mengumpulkan item.
9. Pedagang ikan berpamitan dan memberi bekal ikan.
10. Malin tiba di pelabuhan dan naik kapal (cinematic).
11. Chapter 1 selesai; lanjut ke Chapter 2.

# 5. GAMEPLAY REQUIREMENTS

Chapter 1 terdiri dari empat bagian gameplay utama, disambung cinematic dan dialog. Implementasi hari pertama (5.1–5.3b) ada di `src/game/chapter1/Chapter1Story.js`.

| Bagian | Jenis | Lokasi |
|---|---|---|
| 5.1 Mengantarkan ikan | Gameplay | Rumah → Pasar |
| 5.2 Membantu nelayan | Gameplay | Dermaga Nelayan |
| 5.3 Tawaran merantau | Dialog | Dermaga Nelayan |
| 5.3b Membantu di pelabuhan | Gameplay | Pelabuhan |
| 5.4 Pulang, meminta izin, tidur | Cinematic + pilihan dialog | Rumah Malin |
| 5.5 Berangkat melewati jalan rusak | Gameplay | Rumah → Pasar |
| 5.6 Pamit pedagang ikan | Dialog | Pasar Ikan |
| 5.7 Naik kapal | Cinematic | Pelabuhan |

## 5.1 BAGIAN 1 – MENGANTARKAN IKAN

**Lokasi:** Rumah Malin sampai Pasar Ikan.  
**Tujuan:** Mengantarkan keranjang ikan dari rumah ke pedagang ikan di pasar.  
**Status implementasi:** alur bicara → ambil → antar → serahkan sudah berjalan (`FishDelivery.js`). Stability meter belum.

### Alur gameplay

1. Pemain mendekati Ibu dan menekan tombol interaksi.
2. Ibu meminta Malin membawa ikan ke pasar.
3. Malin mengambil keranjang ikan.
4. Pemain melewati rintangan jalan kampung dan jalur bukit.
5. Pemain menjaga keseimbangan keranjang.
6. Malin menyerahkan keranjang kepada pedagang ikan.

### Dialog

Ibu: "Malin, tolong antarkan ikan ini ke pasar, Nak. Hasil tangkapan hari ini harus segera dijual."

Malin: "Baik, Bu. Malin akan membawanya sekarang."

Di pasar — Malin: "Permisi, ini ikan hasil tangkapan titipan Ibu."  
Pedagang Ikan: "Wah, Malin! Banyak sekali ikannya. Taruh di sini saja, Nak."  
Pedagang Ikan: "Terima kasih, Malin. Ikannya masih segar, kamu anak yang rajin."  
Malin: "Sama-sama, Bu."  
Pedagang Ikan: "Oh ya, tadi Pak Nelayan di dermaga kelihatan kesulitan. Pelampung jaringnya banyak yang lepas terbawa ombak."  
Pedagang Ikan: "Kalau sempat, bantulah dia, Nak. Dia ada di dermaga, di sebelah kanan pasar."  
Malin: "Baik, Bu. Malin ke sana sekarang."

Tujuan berikutnya: "Bantu nelayan di dermaga, di sebelah kanan pasar."

### Mekanik membawa ikan

- Stability meter tampil selama Malin membawa keranjang.
- Melompat, mendarat keras, atau terkena rintangan menurunkan keseimbangan.
- Pemain menahan **Jaga Ikan** saat keranjang mulai miring.
  - Desktop: Shift.
  - Mobile: tombol **Aksi** berfungsi sebagai Jaga Ikan selama Malin membawa keranjang (tidak ada tombol tambahan).
- Animasi keranjang bergoyang dan ikan hampir jatuh.

### Rintangan

| Rintangan | Mekanik |
|---|---|
| Duri | Dilompati; tersentuh = kembali ke checkpoint |
| Tanaman penembak biji | Bijinya dilompati; dapat diinjak sampai gepeng (rintangan hidup, bukan pertarungan) |
| Jurang / pulau tanah | Melompat antarpijakan |
| Tali | Dipanjat untuk jalur atas opsional |

### Aturan kegagalan

- Jika keseimbangan mencapai nol atau Malin terkena rintangan, ikan tumpah dan Malin kembali ke checkpoint terakhir dengan keranjang penuh.
- Pemain tidak mengulang seluruh chapter.

### Kondisi keberhasilan

`fishDeliveryCompleted = true` → +Bakti.

## 5.2 BAGIAN 2 – MEMBANTU NELAYAN

**Lokasi:** Dermaga Nelayan.  
**Tujuan:** Mengumpulkan tiga pelampung jaring yang terlepas.

### Alur gameplay

1. Pedagang ikan memberi tahu bahwa nelayan di dermaga butuh bantuan (akhir Bagian 1); Malin berjalan ke dermaga.
2. Malin berbicara dengan nelayan dan menerima tugas.
3. Pemain menjelajahi dermaga dan sekitar perahu, melompati celah papan.
4. Pemain mengumpulkan tiga pelampung (progres tampil di HUD: 0/3).
5. Pemain kembali kepada nelayan dan memperbaiki jaring (interaksi dengan jaring).

### Dialog awal

Malin: "Permisi, Pak. Kata Bu Penjual, Bapak sedang butuh bantuan?"

Nelayan: "Malin! Iya, ombak tadi pagi menghanyutkan pelampung jaringku. Ada tiga yang tersangkut di sekitar dermaga."

Nelayan: "Tolong kumpulkan, ya. Tanpa pelampung, jaring ini akan tenggelam."

Malin: "Baik, Pak. Malin cari sekarang."

Pelampung baru muncul setelah tugas diterima dan terambil saat disentuh Malin.

### Dialog setelah berhasil

Nelayan: "Terima kasih banyak, Malin. Kau memang anak yang suka membantu orang lain."

Malin: "Sama-sama, Pak. Senang rasanya bisa membantu."

### Objek

| Objek | Jumlah |
|---|---:|
| Pelampung jaring | 3 |
| Jaring nelayan | 1 |

Tidak ada pertarungan atau batas waktu. Jatuh ke air mengembalikan Malin ke checkpoint dermaga; pelampung yang sudah diambil tetap tersimpan.

### Kondisi keberhasilan

`floatsCollected = 3`, `netRepaired = true`, `fishermanQuestCompleted = true` → +Peduli.

## 5.3 BAGIAN 3 – TAWARAN MERANTAU

**Lokasi:** Dermaga Nelayan (langsung setelah 5.2).  
**Jenis:** Dialog.

Nelayan: "Malin, banyak pemuda dari kampung ini yang pergi ke pulau seberang untuk berdagang. Ada yang dahulu hidup sederhana, tetapi setelah bekerja keras di sana, mereka berhasil memiliki usaha sendiri."

Malin: "Benarkah, Pak? Berarti di luar pulau ada banyak kesempatan untuk mendapatkan penghasilan lebih baik?"

Nelayan: "Benar, Nak. Kebetulan kapal dagang di pelabuhan sedang mencari awak yang rajin. Coba temui kaptennya."

Malin: "Baik, Pak. Malin ke pelabuhan sekarang."

`merchantOpportunityDiscovered = true`

## 5.3b BAGIAN 3b – MEMBANTU DI PELABUHAN

**Lokasi:** Pelabuhan.  
**Tujuan:** Membuktikan kesungguhan kepada kapten dengan memuat 3 karung dagangan ke kapal.

### Alur gameplay

1. Malin berbicara dengan kapten kapal dagang.
2. Kapten meminta Malin memuat tiga karung dari tumpukan ke kapal.
3. Pemain mengambil satu karung di tumpukan (Aksi: **Ambil**); karung tampil di punggung Malin.
4. Pemain membawa karung menaiki titian ke dek kapal, lalu memasukkannya ke palka (Aksi: **Muat**). Karung masuk ke dalam kapal; palka berganti dari kosong ke berisi, dan ditutup setelah karung terakhir.
5. Diulang sampai 3 karung (progres di tujuan HUD: 0/3).
6. Malin kembali ke kapten untuk dialog penutup.

### Dialog awal

Malin: "Permisi, Pak Kapten. Kata Pak Nelayan, kapal ini sedang mencari awak?"

Kapten: "Benar, anak muda. Tapi bekerja di kapal itu berat. Buktikan dulu kesungguhanmu."

Kapten: "Bantu awakku memuat tiga karung dagangan dari tumpukan itu ke kapal."

Malin: "Baik, Pak Kapten!"

### Dialog setelah berhasil

Kapten: "Kau rajin sekali, Malin. Tidak mengeluh sedikit pun."

Kapten: "Kapal kami berangkat besok pagi. Kalau ibumu mengizinkan, datanglah ke sini."

Malin: "Terima kasih, Pak Kapten! Malin akan minta izin kepada Ibu dulu."

### Aturan

- Jatuh ke air atau terkena rintangan saat membawa karung: karung kembali ke tumpukan, Malin ke checkpoint.
- Karung yang sudah dimuat tetap tersimpan.
- Rencana opsional: kantong uang tercecer di dekat tumpukan yang dikembalikan kepada kapten (+Jujur).

### Kondisi keberhasilan

`captainTalked = true`, `sacksLoaded = 3`, `captainQuestCompleted = true` → +Peduli. Tujuan berikutnya: pulang dan meminta izin kepada Ibu.

## 5.4 BAGIAN 4 – PULANG, MEMINTA IZIN, DAN TIDUR

**Lokasi:** Rumah Malin.  
**Jenis:** Tiga cinematic pendek berurutan. Pemain tidak berjalan kembali ke rumah.

### Cinematic A – Pulang

Layar memudar dari dermaga ke rumah Malin pada sore hari. Malin datang dan Ibu sedang di depan rumah.

### Cinematic B – Meminta izin

Malin: "Bu, ada sesuatu yang ingin Malin bicarakan."

Ibu: "Ada apa, Nak?"

Malin: "Tadi Malin membantu seorang nelayan dan kapten kapal dagang. Katanya di pulau seberang ada banyak kesempatan untuk bekerja dan berdagang. Kapalnya berangkat besok pagi."

Ibu: "Lalu, apa yang sedang kamu pikirkan?"

Malin: "Malin ingin mencoba merantau. Malin ingin mendapatkan penghasilan lebih baik supaya kehidupan kita bisa berubah."

Ibu: "Ibu sebenarnya berat melepasmu pergi jauh, Nak. Tetapi jika itu memang keinginanmu, pergilah dengan hati-hati."

**Pilihan dialog pemain** (keduanya melanjutkan cerita; perbedaannya pada poin dan respons Ibu):

| Pilihan | Respons Ibu | Poin |
|---|---|---|
| "Malin berjanji akan bekerja keras dan tidak melupakan Ibu." | "Jangan pernah lupakan Ibu dan kampung halamanmu." | +Bakti |
| "Tenang saja, Bu. Nanti Malin pasti kaya." | "Harta bukan segalanya, Nak. Jangan lupakan dari mana kamu berasal." | 0 (umpan balik: "Malin lupa berjanji kepada Ibu.") |

Ibu memberikan **selendang** sebagai kenang-kenangan. Selendang masuk ke tas Malin (item kunci, dipakai di Chapter 3).

`motherPermissionGranted = true`

### Cinematic C – Malam badai

Malin tidur. Hujan dan angin terdengar di luar; kilat menerangi rumah. Layar menggelap, lalu pagi tiba.

Teks singkat: *"Malam itu badai melanda kampung."*

## 5.5 BAGIAN 5 – BERANGKAT MELEWATI JALAN RUSAK

**Lokasi:** Rumah Malin sampai Pasar Ikan (map keadaan pagi setelah badai).  
**Tujuan:** Mencapai pasar dan pelabuhan sebelum kapal berangkat, sambil mengumpulkan item.

### Alur gameplay

1. Ibu mengantar Malin sampai depan rumah. Dialog singkat:
   - Ibu: "Hati-hati di jalan, Nak. Semalam badai, jalan pasti rusak."
   - Malin: "Baik, Bu. Malin pamit."
2. Pemain melewati jalan kampung dan jalur bukit yang rusak.
3. Pemain mengambil item dan menyimpannya di tas.
4. Pemain dapat mengembalikan barang warga yang tercecer kepada pemiliknya.
5. Malin tiba di pasar.

### Rintangan jalan rusak

| Rintangan | Mekanik |
|---|---|
| Pohon tumbang | Menutup jalan bawah; pemain melompat atau memakai jalur atas/tali |
| Papan atau jembatan patah | Celah yang harus dilompati |
| Genangan lumpur | Gerak Malin melambat |
| Duri dan tanaman penembak | Sama seperti Bagian 1 |

Tidak ada batas waktu. Kalimat "sebelum kapal berangkat" hanya motivasi cerita.

### Item yang dapat diambil

Setiap item disimpan di tas dan memiliki kegunaan di chapter berikutnya.

| Item | Wajib | Cara mendapat | Kegunaan |
|---|---|---|---|
| Selendang Ibu | Ya | Diberikan Ibu di Bagian 4 | Kenang-kenangan; muncul di Chapter 3 |
| Koin | Tidak | Tersebar di jalur atas dan tempat tersembunyi | Modal awal berdagang di Chapter 2 |
| Bekal ikan | Ya | Diberikan pedagang ikan (5.6) | Dibagikan kepada awak kapal di Chapter 2 |
| Barang warga tercecer (mis. topi caping, bakul) | Tidak | Ditemukan di jalan | Dikembalikan ke pemiliknya di jalan/pasar → +Peduli, +Jujur |

### Aturan

- Terkena rintangan: kembali ke checkpoint terakhir. Item yang sudah diambil tetap tersimpan.
- Item yang sudah diambil tidak muncul lagi.
- Tas memiliki slot terbatas (maksimal 6) dan hanya menampilkan item cerita; bukan inventory besar.

### Kondisi keberhasilan

Malin tiba di pasar. `departureRouteCompleted = true`

## 5.6 BAGIAN 6 – PAMIT PEDAGANG IKAN

**Lokasi:** Pasar Ikan.  
**Jenis:** Dialog.

Pedagang Ikan: "Malin! Jadi benar kau mau merantau hari ini?"

Malin: "Benar, Bu. Malin mau mencoba peruntungan di pulau seberang."

Pedagang Ikan: "Hati-hati di laut, Nak. Bawa ini untuk bekal di perjalanan."

Malin: "Terima kasih banyak, Bu. Malin tidak akan lupa kebaikan Ibu."

Bekal ikan masuk ke tas. Warga yang barangnya tercecer dapat menunggu di pasar untuk menerima barangnya kembali.

`fishProvisionReceived = true`

## 5.7 BAGIAN 7 – NAIK KAPAL

**Lokasi:** Pelabuhan.  
**Jenis:** Pemain berjalan ke pelabuhan, lalu cinematic.

Kapten: "Kau datang, Malin! Jadi ibumu mengizinkan?"

Malin: "Benar, Pak. Malin siap bekerja keras."

Kapten: "Bagus. Naiklah, kita berangkat sekarang."

### Cinematic akhir

- Malin naik ke kapal.
- Malin menoleh ke arah kampung.
- Kapal mulai berlayar; kamera perlahan menjauh.
- Tampilkan ringkasan Poin Kebajikan Chapter 1 dan bintang.
- Tampilkan teks penutup:

"Berbekal restu Ibu dan harapan untuk mengubah hidup, Malin meninggalkan kampung halaman. Perjalanan panjang pun dimulai."

`chapter1Completed = true` → lanjut ke Chapter 2: Perjalanan Merantau.

# 6. SISTEM SKOR: POIN KEBAJIKAN

Game memakai satu sistem skor untuk ketiga chapter.

## 6.1 Aturan

| Aksi | Nilai | Poin |
|---|---|---:|
| Menyelesaikan antar ikan | Bakti | +10 |
| Menyelesaikan bantu nelayan | Peduli | +10 |
| Memuat karung untuk kapten | Peduli | +10 |
| Memilih berjanji kepada Ibu | Bakti | +10 |
| Mengembalikan barang warga (per barang) | Peduli + Jujur | +5 + 5 |
| Berterima kasih kepada pedagang ikan | Rendah Hati | +5 |

Nilai poin dapat disesuaikan saat balancing; aturannya dicatat di satu file konfigurasi.

## 6.2 Bintang per chapter

| Bintang | Syarat |
|---|---|
| 1 | Chapter selesai |
| 2 | ≥ 60% poin maksimal chapter |
| 3 | ≥ 90% poin maksimal chapter |

## 6.3 Umpan balik

- Setiap perubahan poin menampilkan toast singkat, misalnya "+10 Peduli — kamu membantu nelayan".
- Pilihan yang kurang baik menampilkan umpan balik netral dan mendidik, tanpa mengurangi poin di bawah nol.
- Ringkasan chapter tampil di akhir Chapter 1. Rapor akhir di Chapter 3 membandingkan pilihan pemain dengan pilihan Malin di legenda.

# 7. SISTEM WAKTU

Tidak memakai timer mundur atau batas waktu penyelesaian misi. Waktu berubah berdasarkan perkembangan cerita melalui pencahayaan, warna langit, dan suasana.

| Waktu | Aktivitas |
|---|---|
| Pagi | Antar ikan |
| Siang | Bantu nelayan dan tawaran merantau |
| Sore | Pulang dan meminta izin (cinematic) |
| Malam | Tidur dan badai (cinematic) |
| Pagi berikutnya | Berangkat melewati jalan rusak, pasar, pelabuhan |

# 8. NPC REQUIREMENTS

| NPC | Lokasi | Perilaku |
|---|---|---|
| Ibu Malin | Rumah | Idle, talk, gesture, farewell |
| Pedagang ikan | Pasar | Berjualan, talk |
| Warga pasar | Pasar | Berjalan dalam batas area |
| Warga pemilik barang tercecer | Jalan / pasar (pagi) | Idle, talk, menerima barang |
| Nelayan utama | Dermaga | Memperbaiki jaring, talk |
| Nelayan tambahan | Dermaga | Aktivitas kerja |
| Kapten kapal | Pelabuhan | Idle, jalan pendek, talk (menunjuk kapal); pemberi tugas muat karung |
| Awak kapal | Pelabuhan | Aktivitas kapal |

NPC memiliki batas pergerakan, tidak keluar map atau menembus bangunan, dan NPC pekerjaan khusus tidak memakai random movement.

# 9. OBJECT INTERACTION REQUIREMENTS

| ID | Objek | Lokasi | Fungsi | Keadaan map |
|---|---|---|---|---|
| OBJ-01 | Ibu Malin | Rumah | Memulai Bagian 1 | Siang |
| OBJ-02 | Keranjang ikan | Rumah | Diambil dan dibawa | Siang |
| OBJ-03 | Pedagang ikan | Pasar | Menerima ikan; pamit dan bekal | Siang, pagi |
| OBJ-04 | Nelayan | Dermaga | Memberi tugas dan tawaran merantau | Siang |
| OBJ-05 | Pelampung (×3) | Dermaga | Dikumpulkan | Siang |
| OBJ-06 | Jaring | Dermaga | Diperbaiki | Siang |
| OBJ-07 | Koin | Jalan, bukit | Disimpan di tas | Pagi |
| OBJ-08 | Barang warga tercecer | Jalan, bukit | Disimpan, lalu dikembalikan | Pagi |
| OBJ-09 | Pohon tumbang, papan patah, lumpur | Jalan, bukit | Rintangan | Pagi |
| OBJ-10 | Kapten kapal | Pelabuhan | Tugas muat karung; dialog naik kapal | Siang, pagi |
| OBJ-11 | Kapal dagang | Pelabuhan | Tujuan muat karung; cinematic keberangkatan | Siang, pagi |
| OBJ-12 | Tumpukan karung | Pelabuhan | Mengambil karung (tak terbatas) | Siang |
| OBJ-13 | Titian dan palka kapal | Pelabuhan | Naik ke dek lewat titian; karung dimasukkan ke palka (kosong → berisi → tertutup). Titian dipakai lagi saat naik kapal | Siang, pagi |

Setiap objek interaktif memiliki ID unik, posisi world, area interaksi, kondisi aktivasi, status selesai, dan indikator interaksi.

# 10. QUEST SYSTEM

## 10.1 Quest State

```js
const chapter1State = {
  // Bagian 1
  motherTalked: false,
  fishBasketCollected: false,
  fishDeliveryCompleted: false,

  // Bagian 2–3
  fishermanTalked: false,
  floatsCollected: 0,
  netRepaired: false,
  fishermanQuestCompleted: false,
  merchantOpportunityDiscovered: false,

  // Bagian 3b — pelabuhan
  captainTalked: false,
  sacksLoaded: 0,
  captainQuestCompleted: false,

  // Bagian 4
  motherPermissionGranted: false,
  promiseMade: false, // pilihan janji kepada Ibu

  // Bagian 5–6
  inventory: [], // id item: 'selendang', 'koin', 'bekal-ikan', 'caping', ...
  returnedItems: [],
  departureRouteCompleted: false,
  fishProvisionReceived: false,

  // Bagian 7
  chapter1Completed: false,

  // Skor
  virtue: { bakti: 0, peduli: 0, jujur: 0, rendahHati: 0 },
};
```

`inventory` dan `virtue` dibawa ke Chapter 2 dan 3.

## 10.2 Urutan Quest

```text
START
  → Bicara dengan Ibu
  → Ambil keranjang ikan
  → Antar ikan ke pasar
  → Bicara dengan nelayan
  → Kumpulkan 3 pelampung
  → Perbaiki jaring
  → Tawaran merantau
  → Bicara dengan kapten
  → Muat 3 karung ke kapal
  → [Cinematic] Pulang
  → [Cinematic] Meminta izin + pilihan janji (+ selendang)
  → [Cinematic] Tidur, malam badai
  → Berangkat melewati jalan rusak (+ item)
  → Pamit pedagang ikan (+ bekal ikan)
  → Bicara dengan kapten
  → [Cinematic] Naik kapal + ringkasan skor
CHAPTER 1 COMPLETED
```

Quest berikutnya hanya aktif bila persyaratan sebelumnya terpenuhi.

# 11. UI/UX REQUIREMENTS

## 11.1 Gameplay HUD

- Nama chapter dan area.
- Tujuan aktif (sudah ada).
- Progres misi (mis. pelampung 2/3).
- Stability meter saat membawa keranjang.
- Ikon tas dengan jumlah item; ketuk/klik untuk melihat isi.
- Toast Poin Kebajikan.

## 11.2 Dialogue UI

- Panel dialog di bagian bawah layar dengan nama karakter (sudah ada).
- Pilihan dialog tampil sebagai dua tombol besar yang mudah disentuh.
- Panel tidak menutupi karakter dan objek penting.

## 11.3 Mobile Controls

Landscape saja. Tata letak saat ini:

| Posisi | Tombol | Perilaku |
|---|---|---|
| Kiri bawah | ← → | Bergerak |
| Kanan bawah (pojok) | Lompat | Tombol utama terbesar |
| Di atas Lompat | Aksi | Bicara/Lanjut, Ambil, Serahkan, Jaga Ikan (saat membawa keranjang), Kembalikan barang |
| Kiri bawah Lompat | Tali | Panjat / Naik / Turun |

Tombol Aksi dan Tali selalu tampil; bila tidak ada objek di dekat Malin, tombol pucat dan tidak berfungsi. Malin tidak memiliki aksi menyerang atau melempar.

Jika perangkat portrait, tampilkan: "Silakan putar perangkat ke posisi horizontal untuk bermain."

## 11.4 Kontrol Desktop

| Tombol | Fungsi |
|---|---|
| A / D atau ← → | Bergerak |
| Space atau ↑ | Melompat |
| W / S atau ↑ ↓ (dekat tali) | Memanjat |
| E | Interaksi |
| Shift | Jaga Ikan |
| I atau klik ikon tas | Membuka tas |

# 12. ASSET REQUIREMENTS

## 12.1 Background dan kit

- Kit world Chapter 1 yang sudah ada (`public/assets/chapter-1/kit/`).
- Elemen tambahan untuk keadaan pagi setelah badai: pohon tumbang, papan patah, genangan lumpur, ranting dan daun berserakan.
- Overlay cuaca: hujan dan kilat (cinematic malam), kabut tipis (pagi).

## 12.2 Character

**Malin:** idle, walk, jump, fall, climb, pickup, carry basket, balance basket, talk, sleep (cinematic), wave/farewell.

**Ibu:** idle, walk, talk, gesture, farewell.

**NPC:** idle, walk, talk, work.

Gunakan spritesheet yang sudah tersedia jika animasinya sesuai.

## 12.3 Props dan item

- Keranjang ikan (sudah ada).
- Pelampung jaring, jaring nelayan.
- Selendang, koin, bungkusan bekal ikan, barang warga (caping, bakul).
- Ikon item untuk tas.
- Kapal dagang dan papan naik kapal.

# 13. AUDIO REQUIREMENTS

| Audio | Penggunaan |
|---|---|
| Ombak, burung | Background |
| Aktivitas pasar | Area pasar |
| Langkah tanah / kayu | Berjalan |
| Mengambil item | Interaksi |
| Ikan jatuh | Gagal menjaga keranjang |
| Jaring | Bagian 2 |
| Hujan, angin, petir | Cinematic malam |
| Musik lembut | Gameplay |
| Musik emosional | Meminta izin dan naik kapal |

Volume dapat diatur dan tidak mengganggu dialog.

# 14. FUNCTIONAL REQUIREMENTS

| ID | Requirement | Prioritas | Status |
|---|---|---|---|
| FR-01 | Malin dapat berjalan | Must | Selesai |
| FR-02 | Malin dapat melompat | Must | Selesai |
| FR-03 | Kamera mengikuti pemain | Must | Selesai |
| FR-04 | Map dapat dieksplorasi | Must | Selesai |
| FR-05 | Collision berjalan benar | Must | Selesai |
| FR-06 | Interaksi NPC | Must | Selesai |
| FR-07 | Sistem dialog | Must | Selesai |
| FR-08 | Sistem quest | Must | Sebagian (hari pertama) |
| FR-09 | Mengambil dan menyerahkan keranjang ikan | Must | Selesai |
| FR-10 | Stability meter dan Jaga Ikan | Should | Belum |
| FR-11 | Rintangan dan checkpoint | Must | Selesai |
| FR-12 | Mengumpulkan pelampung dan memperbaiki jaring | Must | Selesai |
| FR-12b | Muat karung untuk kapten | Must | Selesai |
| FR-13 | Cinematic pulang, meminta izin, dan tidur | Must | Belum |
| FR-14 | Pilihan dialog dengan umpan balik | Must | Belum |
| FR-15 | Map keadaan pagi setelah badai | Must | Belum |
| FR-16 | Tas dan pengumpulan item | Must | Belum |
| FR-17 | Mengembalikan barang warga | Should | Belum |
| FR-18 | Pamit pedagang ikan dan bekal | Must | Belum |
| FR-19 | Cinematic naik kapal | Must | Belum |
| FR-20 | Poin Kebajikan, toast, dan bintang | Must | Belum |
| FR-21 | Kontrol mobile landscape | Must | Selesai |
| FR-22 | Perubahan waktu | Should | Belum |
| FR-23 | NPC random movement | Could | Belum |

# 15. NON-FUNCTIONAL REQUIREMENTS

**Performance:** gameplay lancar di browser; aset dioptimalkan; tidak memuat ulang seluruh aset saat berpindah keadaan map; target 60 FPS dan stabil di HP kelas menengah.

**Responsive:** desktop, tablet landscape, mobile landscape; elemen penting tidak terpotong.

**Usability:** pemain selalu tahu tujuan berikutnya; tombol interaksi mudah ditemukan; dialog mudah dibaca.

**Reliability:** quest tidak terjebak pada status tidak valid; item dan objek tidak dapat diambil dua kali; NPC tidak hilang; tidak ada softlock setelah gagal.

# 16. ACCEPTANCE CRITERIA

### Map
- [ ] Enam area saling terhubung dan dapat dieksplorasi.
- [ ] Kamera mengikuti Malin.
- [ ] Collision sesuai pijakan.
- [ ] Keadaan pagi setelah badai menampilkan jalan rusak.

### Bagian 1 – Antar ikan
- [x] Malin menerima tugas dari Ibu dan mengambil keranjang.
- [x] Malin membawa keranjang dan menyerahkannya ke pedagang.
- [x] Rintangan dapat dilewati; gagal kembali ke checkpoint.
- [ ] Stability meter bekerja.

### Bagian 2–3 – Nelayan dan tawaran merantau
- [x] Nelayan memberi tugas.
- [x] Tiga pelampung dapat dikumpulkan.
- [x] Jaring dapat diperbaiki.
- [x] Dialog tawaran merantau muncul.

### Bagian 3b – Pelabuhan
- [x] Kapten memberi tugas.
- [x] Karung dapat diambil, dibawa di punggung, dan dimuat; progres 0/3 tampil.
- [x] Dialog penutup kapten muncul dan tujuan berganti ke pulang.

### Bagian 4 – Rumah
- [ ] Cinematic pulang, meminta izin, dan tidur berjalan berurutan.
- [ ] Pilihan janji memberi respons dan poin yang sesuai.
- [ ] Selendang masuk ke tas.

### Bagian 5–7 – Keberangkatan
- [ ] Item dapat diambil dan tersimpan di tas, termasuk setelah kembali ke checkpoint.
- [ ] Barang warga dapat dikembalikan.
- [ ] Pedagang ikan memberi bekal ikan.
- [ ] Kapten dapat diajak bicara.
- [ ] Cinematic naik kapal dan ringkasan skor tampil.
- [ ] Chapter 2 dapat dibuka.

### Skor
- [ ] Poin bertambah sesuai aturan dan toast tampil.
- [ ] Bintang chapter dihitung benar.

### Mobile
- [x] Kontrol sentuh berfungsi dan tidak saling menutupi.
- [x] Landscape berjalan; portrait menampilkan perintah memutar perangkat.

# 17. DEVELOPMENT PRIORITY

| Phase | Isi | Status |
|---|---|---|
| 1 – World building | World panjang, ground, collision, kamera | Selesai |
| 2 – Character | Spritesheet Malin, gerak, lompat, panjat, angkat keranjang | Selesai |
| 3 – Antar ikan | Interaksi Ibu, keranjang, rintangan, checkpoint | Selesai (stability meter belum) |
| 4 – Skor dan tas | Poin Kebajikan, toast, bintang, tas item | Berikutnya |
| 5 – Nelayan dan pelabuhan | NPC nelayan, pelampung, jaring, dialog tawaran; kapten, muat karung | Selesai |
| 6 – Rumah | Cinematic pulang, izin + pilihan, tidur | Belum |
| 7 – Keberangkatan | Map pagi, item, barang warga, pamit pedagang, kapten, naik kapal | Belum |
| 8 – Polishing | Stability meter, audio, perubahan waktu, efek cuaca, optimasi mobile, testing | Belum |

# 18. OUT OF SCOPE

Tidak diperlukan di Chapter 1:

- Misi berjualan di pasar (pindah ke Chapter 2).
- Sistem pertarungan atau aksi menyerang/melempar.
- Sistem lapar dan energi.
- Sistem crafting.
- Sistem ekonomi kompleks.
- Inventory besar (tas dibatasi untuk item cerita).
- Multiplayer.
- Banyak quest sampingan.
- Siklus siang-malam real-time.
- Batas waktu misi.
- Lebih dari satu ending (game memakai satu ending sesuai legenda di Chapter 3).

# 19. FINAL CHAPTER 1 DEFINITION

Chapter 1: Kampung Nelayan menceritakan hari terakhir Malin di kampung sebelum merantau.

Pemain:
1. Mengantarkan ikan dari rumah ke pasar.
2. Membantu nelayan memperbaiki jaring dan mendengar tawaran merantau.
2b. Membantu kapten memuat karung dagangan ke kapal.
3. Pulang dan meminta izin kepada Ibu, lalu melewati malam badai.
4. Berangkat keesokan pagi melewati jalan rusak sambil mengumpulkan item dan membantu warga.
5. Berpamitan dengan pedagang ikan, lalu naik kapal di pelabuhan.

Chapter berakhir ketika kapal berlayar membawa Malin meninggalkan kampung halaman.

**Pesan moral utama:** berbakti kepada orang tua, bekerja keras, membantu sesama, dan tidak melupakan keluarga serta kampung halaman.

---

**CATATAN:** Koordinat, jumlah objek, dan nilai poin merupakan spesifikasi awal. Implementasi wajib menyesuaikan struktur proyek, ukuran aset aktual, dan konfigurasi scene yang sudah tersedia. Jangan menghapus atau menulis ulang fitur existing yang sudah berfungsi tanpa kebutuhan dan persetujuan.
