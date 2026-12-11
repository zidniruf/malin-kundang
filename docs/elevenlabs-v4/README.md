# Naskah ElevenLabs v4 — Malin Kundang

Disiapkan 11 Desember 2026. Teks bersumber dari game saat ini; belum menghasilkan audio atau mengubah pemutar suara.

## Cakupan dan alur

Kampung pesisir diperkenalkan → Ibu meminta bantuan → Malin menyanggupi → pemain masuk Chapter 1 → narasi transisi sore, badai, dan pagi → kapal berangkat → narasi pembuka Chapter 2.

Paket berisi **12 klip: 10 Narator, 1 Ibu, 1 Malin**. Semua percakapan Chapter 1 dikecualikan, termasuk percakapan misi warga/kapten, meminta izin, menyerahkan selendang, dan pamitan. Narasi transisi yang berada di file Chapter 1 tetap disertakan karena bukan percakapan tokoh.

Menu, tombol, tujuan misi, poin, isi tas, tulisan “Chapter 2 segera hadir”, dan judul chapter tetap visual. Belum ada naskah percakapan Chapter 2–3 di implementasi saat ini.

## Pengarahan suara

- **Narator → pemain:** pencerita dewasa yang hangat, artikulasi Indonesia jelas, tempo sedang. Konsisten dari intro sampai keberangkatan; emosi berubah secukupnya mengikuti adegan. Pilih satu voice dan pertahankan.
- **Ibu → Malin:** perempuan dewasa, hangat, lembut, meminta bantuan dari dekat. Tidak dibuat tua renta atau seperti pembawa acara.
- **Malin → Ibu:** laki-laki muda, sederhana, sopan, siap membantu. Suara muda yang wajar.
- Tiga peran sebaiknya memakai voice berbeda. Pilih voice yang cocok berbahasa Indonesia; pilihan voice belum dikunci. Cek pelafalan “Malin Kundang” dan “Sumatra Barat”.

## Cara memakai

1. Pilih **Eleven v4** dan voice sesuai tokoh. ID model API bila diperlukan: `eleven_v4`.
2. Tempel **isi satu file .txt** per proses generasi. File hanya berisi tag dan ucapan. Jangan ikut menempel judul, nama tokoh, nomor urut, cue, atau arahan produksi.
3. Tag pendek dalam kurung siku adalah arahan ekspresi; hasilnya bergantung pada voice. Dengarkan tiap hasil. Bila tag tidak cocok, sederhanakan atau hilangkan; pertahankan maksud akting pada tabel.
4. Gunakan koma dan titik untuk jeda wajar. Elipsis cukup menandai akhir yang lembut; tidak menetapkan lama jeda. **Jangan pakai SSML `<break>` untuk v4.** Jeda antaradegan ditambahkan saat integrasi.
5. Unduh WAV atau MP3 dengan nama dasar persis seperti file teks, misalnya `intro-03-ibu.wav`. Simpan rekaman bersih tanpa musik, ombak, hujan, reverb, atau efek lain; latar sudah disediakan game.
6. Jangan mempercepat ucapan untuk mengejar cue visual. Durasi baru bisa diukur setelah rekaman tersedia; penyesuaian timing subtitle/animasi dilakukan saat integrasi.

Manifest mencatat teks subtitle asli, teks TTS bertag, tokoh, cue, dan sumber. Urutan di bawah adalah urutan cerita; produksi boleh dikelompokkan per voice selama nama klip tetap cocok.

## Naskah siap tempel

### 01. intro-01-narator-teluk — Narator

**Arah baca:** Hangat dan mengundang rasa ingin tahu; mengenalkan tempat dan Malin kepada pemain. Tempo sedang, jeda ringan setelah “Sumatra Barat”.

**Sumber/cue:** `src/components/cinematicConfig.js` · `bay`

```text
[storytelling] Di sebuah kampung nelayan di pesisir Sumatra Barat, hiduplah seorang pemuda bernama Malin Kundang.
```

### 02. intro-02-narator-kampung — Narator

**Arah baca:** Akrab dan tenang; menggambarkan keseharian Malin kepada pemain. Tempo sedang, penekanan ringan pada “bersama ibunya”.

**Sumber/cue:** `src/components/cinematicConfig.js` · `approach`

```text
[warmly] Malin tinggal sederhana bersama ibunya dan membantu kehidupan sehari-hari di kampung.
```

### 03. intro-03-ibu — Ibu

**Arah baca:** Ibu berbicara kepada Malin dari dekat. Meminta bantuan dengan lembut dan wajar; jeda kecil setelah “Malin”, akhir kalimat hangat. Bukan memerintah atau berteriak.

**Sumber/cue:** `src/components/cinematicConfig.js` · `ibu`

```text
[gentle] Malin, bantu Ibu mengantar ikan ke pasar, ya, Nak.
```

### 04. intro-04-malin — Malin

**Arah baca:** Pemuda berbicara kepada ibunya. Siap membantu, sopan dan ringan; tempo percakapan biasa, jangan dibuat seperti anak kecil atau jawaban militer.

**Sumber/cue:** `src/components/cinematicConfig.js` · `malin`

```text
[warmly] Baik, Bu.
```

### 05. intro-05-narator-penutup — Narator

**Arah baca:** Hangat lalu sedikit penuh harapan pada kalimat terakhir. Tempo sedang; beri jeda alami di titik, tanpa nada trailer yang megah.

**Sumber/cue:** `src/components/cinematicConfig.js` · `penutup`

```text
[storytelling] Hari itu, seperti biasa, Malin membantu ibunya dan warga kampung. Perjalanannya baru saja dimulai.
```

### 06. transisi-01-narator-pulang — Narator

**Arah baca:** Tenang, suasana sore menuju pertemuan keluarga. Tempo agak pelan; akhir lembut, bukan bisikan.

**Sumber/cue:** `src/game/chapter1/Chapter1Story.js` · `goHome/cut`

```text
[softly] Sore itu, Malin pulang ke rumah…
```

### 07. transisi-02-narator-badai — Narator

**Arah baca:** Sedikit lebih berat untuk menandai perubahan cuaca. Tempo sedang, tekanan ringan pada “badai”; suara tetap jelas tanpa berteriak.

**Sumber/cue:** `src/game/chapter1/Chapter1Story.js` · `stormNight/cut`

```text
[serious] Malam itu, badai melanda kampung.
```

### 08. transisi-03-narator-pagi — Narator

**Arah baca:** Tenang dan sedikit lega setelah badai. Pendek, alami, jangan menarik tiap suku kata.

**Sumber/cue:** `src/game/chapter1/Chapter1Story.js` · `stormNight/morning`

```text
[gently] Pagi pun tiba.
```

### 09. keberangkatan-01-narator-restu — Narator

**Arah baca:** Penuh harapan dengan perasaan berat meninggalkan rumah. Tempo sedang, jeda ringan setelah “Ibu”; tidak perlu menangis.

**Sumber/cue:** `src/game/scenes/DepartureScene.js` · `DepartureScene/create`

```text
[warmly] Berbekal restu Ibu, Malin melangkah menuju kapal…
```

### 10. keberangkatan-02-narator-menoleh — Narator

**Arah baca:** Lembut dan reflektif, menyampaikan keterikatan pada rumah. Tempo sedang-pelan; tetap diucapkan jelas.

**Sumber/cue:** `src/game/scenes/DepartureScene.js` · `DepartureScene/farewell`

```text
[softly] Malin menoleh sekali lagi ke arah kampung halamannya.
```

### 11. keberangkatan-03-narator-perjalanan — Narator

**Arah baca:** Harapan mulai menguat saat kapal bergerak. Tempo sedang, akhir mantap tanpa seruan.

**Sumber/cue:** `src/game/scenes/DepartureScene.js` · `DepartureScene/sailing`

```text
[hopeful] Perjalanan panjang pun dimulai.
```

### 12. chapter2-01-narator-pembuka — Narator

**Arah baca:** Membuka babak baru dengan rasa ingin tahu dan harapan. Tempo sedang; jeda alami antarkalimat, penekanan ringan pada “di seberang lautan”.

**Sumber/cue:** `src/components/ChapterTransition.jsx` · `ChapterTransition/opening`

```text
[storytelling] Berbekal restu Ibu dan harapan untuk mengubah hidup, Malin meninggalkan kampung halaman. Di seberang lautan, pengalaman baru menantinya.
```

## Catatan timing sebelum integrasi

- Narasi teluk mulai pada 4,6 detik, lalu cue dermaga 10,8 detik pada jam babak pertama. Teks teluk cukup panjang; cek hasil rekaman terhadap jarak cue ini.
- Dialog Ibu mulai pada detik 8 babak kampung, Malin 11,8, penutup 14,4, dan teks dilepas pada 21. Ini jam babak kampung, bukan jam global intro.
- Caption transisi memakai hold bawaan 2,2 detik di luar fade. Beberapa ucapan dapat membutuhkan waktu lebih panjang.
- Caption kapal pertama saat scene dimulai; kedua setelah rangkaian jalan 1,5 + 2,1 detik; ketiga 2,2 detik berikutnya. Cocokkan lagi setelah audio diukur.
- Pembuka Chapter 2 sekarang berupa layar teks, belum gameplay Chapter 2.
- Timing tersebut diambil dari kode, bukan hasil pengukuran rekaman. Saat dipasang, tombol Lanjut/Lewati, pause, dan pergantian scene perlu menghentikan atau mengalihkan ucapan agar tidak bertumpuk.

## Ketentuan yang dirujuk

Mengikuti [panduan dialog Remotion](/home/makrupp123/Development/remotion-video/docs/panduan-dialog-cerita.md) dan contoh paket [ElevenLabs v4 Syukurlah](/home/makrupp123/Development/remotion-video/projects/zafavie/syukurlah/elevenlabs-v4/README.md): peran/lawan bicara jelas, emosi dan tempo per ucapan, pengarahan terpisah dari teks TTS, nama berkas konsisten, dan timing tidak dianggap terukur sebelum audio ada.

Format v4 diverifikasi 11 Desember 2026 melalui [audio tags resmi](https://elevenlabs.io/docs/help-center/product/core-capabilities/text-to-speech/how-do-audio-tags-work-with-eleven-v3-and-v4) dan [best practices resmi](https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices): instruksi dalam kurung siku, pengaruh voice terhadap hasil, serta tanpa SSML break pada v4.
