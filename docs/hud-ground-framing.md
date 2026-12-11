# HUD desktop dan posisi tanah — 12 Desember 2026

`src/components/ChapterOne.css` memperbesar petunjuk, tujuan, dan tombol
interaksi menjadi 18–22 px pada desktop (pointer fine/none). Notifikasi menjadi
17–21 px. Area petunjuk dibatasi lebar panel pemain di kiri dan tombol jeda
di kanan, dengan jarak 28 px. Notifikasi ditempatkan lebih rendah agar terpisah
dari tujuan dan tombol interaksi. Aturan pointer coarse tetap memakai ukuran
HUD mobile sebelumnya.

Penyempurnaan berikutnya: area tujuan desktop dipusatkan tepat terhadap layar,
dengan ruang kosong simetris di kiri dan kanan sebesar panel pemain ditambah
28 px. Lebar dibatasi 900 px; pada layar sempit teks membungkus di dalam area
aman. Ini menggantikan penempatan di tengah ruang sisa yang sebelumnya membuat
tujuan tampak bergeser ke kanan. Pusat tujuan dan prompt diverifikasi dengan
selisih maksimal 1 px pada empat ukuran desktop di bawah.

Bilah sinematik bawah di `OpeningCinematic.css` tetap tampil di belakang panel
percakapan. Aturan yang mengubah opacity bilah menjadi nol ketika ada dialog
dihapus. Kontrol sentuh dan logika penarikan bilah pada akhir intro tetap sama.

`src/game/levelFraming.js` mengubah jangkar kaki dari maksimum 82% menjadi 86%
tinggi kamera. Batas yang dahulu menyisakan 112 px untuk popup di layar pendek
dihapus. Semua rasio layar memakai jangkar yang sama; dialog boleh menutupi
sebagian karakter. Collider, koordinat lantai y=600, dan posisi objek dunia
tetap selaras. Kamera masih mengikuti pemain di jalur tinggi.

`OpeningVillageScene` memakai fungsi framing yang sama untuk transisi dari
intro ke gameplay.

Verifikasi:

- Build dan lint lulus; peringatan bundle >500 kB tetap ada.
- Chrome headless desktop: 1920×1080, 1366×768, 1024×768, 800×600.
  Teks tujuan terukur 18–22 px. Bounding box tujuan dan tombol interaksi tidak
  bertumpuk dengan panel pemain, tombol jeda, atau area notifikasi.
- Emulasi touch: 844×390, 568×320, 1024×768. Font tujuan dibandingkan dengan
  CSS sebelum perubahan dan identik pada ketiga ukuran.
- Garis lantai y=600 terukur pada 86% tinggi kamera untuk semua ukuran tersebut.
  Membuka dialog pada ukuran tablet juga mempertahankan posisi yang sama.
- Bukti visual: `docs/screenshots/hud-ground-desktop.png` dan
  `docs/screenshots/hud-ground-mobile.png`. Pesan dan notifikasi contoh dipicu
  melalui EventBus untuk menguji layout; screenshot mobile menampilkan beberapa
  notifikasi contoh sekaligus. Belum diuji pada perangkat fisik.
- Intro asli diuji sampai cue `ibu`: pada 1280×720 dan emulasi sentuh 844×390,
  bilah bawah tetap opacity 1, menempel di tepi bawah, dan tidak ada kontrol
  sentuh. Bukti: `docs/screenshots/intro-dialog-letterbox-desktop.png` dan
  `docs/screenshots/intro-dialog-letterbox-mobile.png`.
