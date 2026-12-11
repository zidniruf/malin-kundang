# Menu jeda dan simpanan — 11 Desember 2026

Tombol burger kanan atas menggantikan Kembali ke Menu. Warna kayu, bingkai
emas, dan panel krem mengikuti HUD. Esc membuka menu dan menutupnya kembali.
Dialog modal membatasi fokus keyboard; permainan, physics, NPC, dan timer scene
berhenti selama menu terbuka. Menutup menu saat portrait tidak melanjutkan scene
hingga perangkat kembali landscape.

## Tombol

- Lanjutkan Bermain: tutup menu dan lanjutkan scene yang dijeda.
- Simpan Permainan: tulis satu slot `malin-kundang.chapter1.save.v1` ke
  localStorage. Ada konfirmasi berhasil atau pesan gagal bila penyimpanan diblokir.
- Muat Simpanan: mulai ulang scene dengan progres yang disimpan. Perubahan
  setelah penyimpanan terakhir digantikan oleh simpanan tersebut.
- Petunjuk Kontrol: tampilkan kontrol keyboard dan panduan tombol HP.
- Pengaturan Suara: panel nyala/mati suara latar dan slider volume yang
  berbagi pengaturan dengan menu utama. Suara tetap dijeda selama menu terbuka.
- Keluar ke Menu Utama: hentikan instance game, kembali ke menu, dan lepaskan
  fullscreen/kunci orientasi. Menu utama menyediakan Lanjutkan Simpanan jika ada.

Simpanan berisi posisi/arah, checkpoint, semua flag misi, poin kebajikan beserta
aturan yang sudah diberikan, koin, isi tas, collectible yang diambil/dikembalikan,
dan karung yang sedang dibawa. Keranjang ikan dipulihkan dari flag misi.
Simpan hanya tersedia saat berdiri di pijakan dan percakapan/animasi cerita selesai.
Alasan tombol dinonaktifkan terlihat dalam panel. Menu burger disembunyikan pada
cinematic dan layar hasil mengikuti perilaku HUD sebelumnya.

Simpanan disimpan di browser dan origin yang sama, bukan akun/cloud. Mulai
Petualangan tetap memulai permainan baru; simpanan lama bertahan sampai ditimpa
oleh Simpan Permainan. Format rusak/versi tidak dikenal diabaikan. Tidak ada autosave
atau penyimpanan layar ringkasan Chapter 1/Chapter 2.

## Pengujian

- Lint dan build lulus (peringatan ukuran bundle lama masih ada).
- Chrome headless desktop: menu menghentikan waktu scene dan posisi; simpan
  menulis data; ubah posisi/koin lalu Muat mengembalikan posisi, koin, poin,
  inventory dan daftar collectible yang disimpan.
- Keluar ke menu lalu refresh halaman: Lanjutkan Simpanan membuka progres
  tersimpan tanpa intro cerita, dengan tepat satu canvas.
- Petunjuk terbuka; Esc membuka/menutup modal; menyimpan saat dialog dinonaktifkan
  dan menutup menu mempertahankan dialog yang sedang berlangsung.
- Ukuran 800×360: panel berada di dalam viewport, tombol minimal 46px;
  panel dapat digulir bila konten melebihi tinggi layar. Bukan uji HP fisik.
- Format JSON rusak dan versi simpanan tidak dikenal ditolak tanpa crash.
- Menu utama 800×360 dengan lima tombol: semua tombol berada dalam viewport;
  layout dengan simpanan menempatkan Pengaturan/Tentang Game berdampingan.
