# Naskah narator — 12 Desember 2026

Daftar teks cerita di luar percakapan yang saat ini ada dalam kode. Kalimat dipertahankan sesuai teks layar. Sepuluh rekaman pengguna dengan nama di bawah sudah diimpor ke `public/assets/audio/narration/` dan dihubungkan ke adegan game; lihat [narasi dalam game](narration-runtime.md).

Versi siap salin dengan pengarahan suara ElevenLabs v4 tersedia di [elevenlabs-v4/README.md](elevenlabs-v4/README.md), beserta 10 file `.txt` terpisah dan manifest rekaman.

| Nama berkas | Adegan | Teks untuk dibacakan |
| --- | --- | --- |
| `intro-01-kampung.mp3` | Intro, teluk | Di sebuah kampung nelayan di pesisir Sumatra Barat, hiduplah seorang pemuda bernama Malin Kundang. |
| `intro-02-kehidupan.mp3` | Intro, dermaga | Malin tinggal sederhana bersama ibunya dan membantu kehidupan sehari-hari di kampung. |
| `intro-03-permulaan.mp3` | Intro, penutup | Hari itu, seperti biasa, Malin membantu ibunya dan warga kampung. Perjalanannya baru saja dimulai. |
| `chapter1-01-pulang.mp3` | Pulang meminta izin | Sore itu, Malin pulang ke rumah… |
| `chapter1-02-badai.mp3` | Malam badai | Malam itu, badai melanda kampung. |
| `chapter1-03-pagi.mp3` | Pagi setelah badai | Pagi pun tiba. |
| `chapter1-04-menuju-kapal.mp3` | Awal keberangkatan | Berbekal restu Ibu, Malin melangkah menuju kapal… |
| `chapter1-05-menoleh.mp3` | Menoleh ke kampung | Malin menoleh sekali lagi ke arah kampung halamannya. |
| `chapter1-06-perjalanan.mp3` | Kapal berangkat | Perjalanan panjang pun dimulai. |
| `chapter2-01-pengantar.mp3` | Kartu pengantar Chapter 2 | Berbekal restu Ibu dan harapan untuk mengubah hidup, Malin meninggalkan kampung halaman. Di seberang lautan, pengalaman baru menantinya. |

Sumber: `src/components/cinematicConfig.js` (`NARRATION`), `src/game/chapter1/Chapter1Story.js` (`cut`), `src/game/scenes/DepartureScene.js` (`caption`), dan `src/components/ChapterTransition.jsx`. Chapter 2 saat ini baru berupa kartu pengantar, belum level yang dapat dimainkan.

## Teks tujuan, bila ingin diberi suara juga

Ini petunjuk gameplay, terpisah dari narasi cerita. Dua tujuan memiliki angka progres dinamis; `{jumlah}` dan `{total}` adalah penanda, bukan kata untuk dibacakan.

1. Temui Ibu di depan rumah.
2. Ambil keranjang ikan di dekat Ibu.
3. Antarkan keranjang ikan ke penjual di pasar.
4. Bantu nelayan di dermaga, di sebelah kanan pasar.
5. Kumpulkan pelampung yang hanyut di dermaga ({jumlah}/{total}).
6. Kembali ke nelayan dan perbaiki jaringnya.
7. Temui kapten kapal dagang di pelabuhan.
8. Naik titian dan masukkan karung ke palka kapal ({jumlah}/{total}).
9. Pulang ke rumah dan minta izin kepada Ibu.
10. Beristirahatlah. Kapal berangkat besok pagi.
11. Berangkat ke pasar lewat jalan kampung. Hati-hati, jalan rusak sesudah badai.
12. Pergi ke pelabuhan dan temui Kapten untuk berangkat.

Tujuan cadangan HUD: “Bantu Ibu mengantarkan hasil tangkapan ke pasar.”

Teks lain di luar percakapan mencakup judul level, petunjuk kontrol, tombol interaksi, notifikasi barang/poin/nyawa, pilihan jawaban, dan ringkasan hasil. Hanya 10 rekaman narasi pada tabel yang diputar; transisi terkait menunggu rekaman selesai.
