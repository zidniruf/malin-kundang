# Naskah ElevenLabs v4 — Narator Malin Kundang

Disiapkan 12 Desember 2026. Sepuluh narasi mengikuti teks game saat ini, tanpa percakapan atau petunjuk kontrol.

## Pengarahan suara

Narator dewasa sedang bercerita kepada pemain remaja. Gunakan satu voice berbahasa Indonesia yang konsisten, hangat, jelas, dengan tempo sedang. Suasana berkembang dari keseharian kampung, malam badai, hingga harapan saat keberangkatan. Pengarahan setiap adegan ada di luar kotak salin; tag di dalam kotak hanya mengarahkan suara.

## Cara memakai

1. Pilih model Eleven v4 dan voice narator yang sama untuk semua rekaman.
2. Salin hanya isi satu kotak teks atau satu file `.txt`, termasuk tag di kurung siku. Nama file, judul adegan, dan catatan arah baca tidak ikut ditempel.
3. Dengarkan hasilnya. Tag adalah arahan, bukan jaminan akting seragam pada semua voice. Bila terdengar tidak sesuai atau ikut dibacakan, coba kalimat polos tanpa tag.
4. Unduh satu rekaman per kotak dengan basename yang sama, misalnya `intro-01-kampung.mp3` atau `.wav`.
5. Pertahankan ucapan alami. Durasi baru diukur setelah audio tersedia; timer game kemudian perlu disesuaikan dengan rekaman.

Tidak menggunakan SSML `<break>`. Jeda mengikuti tanda baca dan ucapan alami.

## Rekaman yang sudah diimpor

Sepuluh rekaman MP3 dari pengguna sudah disalin utuh ke `public/assets/audio/narration/` pada 12 Desember 2026. Semua nama cocok dengan naskah. Checksum sumber/tujuan cocok dan seluruh file lolos decoding FFmpeg. Detail durasi, format, dan checksum tersedia di [audio-import.json](audio-import.json); jalur audio dan durasi juga ditambahkan ke manifest rekaman.

Audio sudah dihubungkan ke adegan game. Transisi menunggu rekaman selesai agar narasi yang lebih panjang dari timer visual tidak terpotong. Pemutaran dan jeda mengikuti pengaturan suara game. Detail implementasi dan verifikasi ada di [narasi dalam game](../narration-runtime.md). Penilaian kualitas akting melalui pendengaran belum dilakukan.

## Teks siap salin

### intro-01-kampung

Adegan: Intro, teluk.

Arah baca: Hangat dan jelas, mengenalkan kampung serta tokoh kepada pemain. Tempo sedang.

```text
[Warm, steady narration] Di sebuah kampung nelayan di pesisir Sumatra Barat, hiduplah seorang pemuda bernama Malin Kundang.
```

### intro-02-kehidupan

Adegan: Intro, dermaga.

Arah baca: Lembut dan akrab, menggambarkan keseharian Malin bersama Ibu. Tempo sedang.

```text
[Gentle, conversational narration] Malin tinggal sederhana bersama ibunya dan membantu kehidupan sehari-hari di kampung.
```

### intro-03-permulaan

Adegan: Intro, penutup.

Arah baca: Hangat, sedikit lebih bersemangat saat perjalanan dimulai. Jeda alami di antara dua kalimat.

```text
[Warm, hopeful narration] Hari itu, seperti biasa, Malin membantu ibunya dan warga kampung. Perjalanannya baru saja dimulai.
```

### chapter1-01-pulang

Adegan: Pulang meminta izin.

Arah baca: Tenang dan reflektif saat Malin pulang pada sore hari. Sedikit melambat di akhir.

```text
[Quiet, reflective narration] Sore itu, Malin pulang ke rumah…
```

### chapter1-02-badai

Adegan: Malam badai.

Arah baca: Suara lebih serius, tempo terukur untuk perubahan suasana menuju badai.

```text
[Serious, measured narration] Malam itu, badai melanda kampung.
```

### chapter1-03-pagi

Adegan: Pagi setelah badai.

Arah baca: Lembut dan lega saat pagi datang setelah badai.

```text
[Gentle, relieved narration] Pagi pun tiba.
```

### chapter1-04-menuju-kapal

Adegan: Awal keberangkatan.

Arah baca: Hangat dan penuh makna saat menyebut restu Ibu. Tempo sedang, akhir lembut.

```text
[Warm, thoughtful narration] Berbekal restu Ibu, Malin melangkah menuju kapal…
```

### chapter1-05-menoleh

Adegan: Menoleh ke kampung.

Arah baca: Lembut dan reflektif saat Malin mengenang kampung halaman. Beri ruang pada akhir kalimat.

```text
[Soft, reflective narration] Malin menoleh sekali lagi ke arah kampung halamannya.
```

### chapter1-06-perjalanan

Adegan: Kapal berangkat.

Arah baca: Penuh harapan, tegas namun tetap hangat sebagai awal perjalanan baru.

```text
[Hopeful, steady narration] Perjalanan panjang pun dimulai.
```

### chapter2-01-pengantar

Adegan: Kartu pengantar Chapter 2.

Arah baca: Hangat, membuka petualangan berikutnya. Jeda alami setelah kalimat pertama.

```text
[Warm, hopeful narration] Berbekal restu Ibu dan harapan untuk mengubah hidup, Malin meninggalkan kampung halaman. Di seberang lautan, pengalaman baru menantinya.
```

## Referensi

Format mengikuti `remotion-video/projects/zafavie/syukurlah/elevenlabs-v4/README.md` serta `remotion-video/docs/panduan-dialog-cerita.md`. Proyek Remotion tidak diubah.

- [Audio tags Eleven v3/v4 — dokumentasi resmi](https://elevenlabs.io/docs/help-center/product/core-capabilities/text-to-speech/how-do-audio-tags-work-with-eleven-v3-and-v4)
- [Prompting dan jeda — dokumentasi resmi](https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices)
- [Daftar narasi dan tujuan game](../naskah-narator.md)
