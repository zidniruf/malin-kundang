# Aset Chapter 2

Sebelas PNG diberikan pengguna melalui `/home/makrupp123/Downloads/asset` dan
diimpor pada 13 Desember 2026. Gambar asli disimpan tanpa perubahan di folder ini.
Nama sumber, dimensi aktual, mode warna, SHA-256 sumber, dan lokasi runtime
tercatat di `manifest.json`. Penyedia generator dan lisensi tidak disertakan.

Versi runtime berada di `public/assets/chapter-2/`, dalam format WebP quality 88,
method 6, dengan dimensi dan alpha sumber dipertahankan. Total sekitar 2,2 MB,
dibanding sekitar 17,9 MB PNG sumber. Tidak ada gambar yang digenerasi ulang.

## Kesesuaian

- Gaya lukisan, warna kayu, aksen merah/emas, dan layar krem cocok dengan Chapter 1.
- Dek, kabin, tiang layar, kemudi, pagar, dan awak memiliki alpha transparan.
- Laut tenang memiliki ruang transparan di atas horizon. Sumber laut badai
  memiliki komposisi horizon berbeda; keduanya digunakan sebagai gambar utuh
  dalam pratinjau, belum sebagai tile berulang.
- Langit badai sebenarnya 1774×887, bukan ukuran target 2048×1024.
- Awak masih satu pose. Gambar 1024×1024 memiliki ruang transparan lebar di sisi
  kiri/kanan; jangan memperlakukannya sebagai spritesheet animasi.
- Gambar pelabuhan dan cinematic adalah background opak 2560×1440.
- Pasar perantauan, saudagar sebagai sprite terpisah, animasi awak, dan Malin
  dewasa untuk gameplay belum tersedia dalam paket ini.

## Pemasangan

`src/game/chapter2/assets.js` mendefinisikan URL sesuai BASE_URL aplikasi.
`ChapterTwoPreview` menyusun objek kapal sebagai layer terpisah dan memakai
background pelabuhan/cinematic untuk empat pilihan suasana dalam pembuka
Chapter 2. Gambar baru dimuat ketika pratinjau terkait dibuka, tidak ditambahkan
ke antrean startup Chapter 1.

Sejak 14 Desember 2026, `ChapterTwoScene` juga memakai aset ini untuk gameplay,
dengan collider dek terpisah, misi kapal/pelabuhan, dan penyimpanan Chapter 2.
Awak baru tetap menggunakan satu pose; kapten, pedagang, pembeli, dermaga,
peti, dan rak kain memakai aset Chapter 1. Pemilihan pratinjau tidak mengubah
inventory atau nilai kebajikan Chapter 1. Lihat `docs/chapter2-gameplay.md`.
