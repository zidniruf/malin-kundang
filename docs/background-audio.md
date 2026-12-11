# Musik dan ambience cinematic — 11 Desember 2026

## Cakupan

| Bagian | Audio |
| --- | --- |
| Intro menu/menu utama | Musik petik dan ombak pelan |
| Prolog teluk/dermaga/kampung | Musik, ombak, angin |
| Pulang dan meminta izin Ibu | Musik lebih pelan dan angin |
| Malam badai | Hujan, angin, guntur pada dua cue kilat |
| Kapal berangkat | Musik, ombak, angin, derit kapal |
| Ringkasan dan pembuka Chapter 2 | Musik dan ombak lebih pelan |
| Gameplay Chapter 1 (hari pertama dan kedua) | Musik petik, ombak, dan angin |

`src/audio/backgroundAudio.js` adalah satu pemutar bersama untuk adegan React
dan Phaser, sehingga musik tidak berlapis saat handoff prolog menuju gameplay.
Track loop memakai HTMLAudio dan perubahan gain halus. Guntur memakai klip
sekali putar mengikuti cue `StormNight.strike()`. File MP3 disajikan bersama
game; server Remotion tidak diperlukan.

Keluaran seluruh trek dan efek dinaikkan 25% (sekitar +1,9 dB) dari campuran
sebelumnya, dibatasi ke rentang volume HTMLAudio. Slider dan pilihan mute
yang tersimpan tetap berlaku. Profil Chapter 1 aktif sejak masuk gameplay
(termasuk lanjut dari simpanan), dan kembali setelah pamit Ibu di hari kedua.

Suara menunggu klik/ketukan/keyboard pertama sesuai pembatasan autoplay browser.
Pemutar mencoba kembali pada interaksi berikutnya bila playback ditolak.
Menu jeda, orientasi portrait perangkat sentuh, dan tab tersembunyi menjeda
suara. Volume dan nyala/mati tersimpan di localStorage serta dibagikan oleh
pengaturan menu utama dan Pengaturan Suara dalam menu burger.

Versi pengaturan 2 mengaktifkan suara secara default. Versi sebelumnya belum
memiliki aset suara dan selalu menulis default mati; nilai itu dimigrasi ketika
dibaca. Pilihan mati yang dibuat pada versi 2 tetap dipertahankan.

Sumber/konversi tercatat di ASSET_PROVENANCE.md. Enam klip berjumlah sekitar
705 kB; dipersiapkan saat diperlukan dan tidak menahan loading gambar startup.
Dialog/subtitle tidak diubah dan rekaman karakter belum ditambahkan.

## Verifikasi

- `npm run lint` dan `npm run build` lulus, dengan peringatan ukuran bundle
  yang sudah ada sebelumnya.
- Chrome headless: sebelum klik trek diam; setelah klik musik/ombak berjalan
  dan waktu playback bertambah, tanpa error decoding.
- Pengaturan menu mematikan/mengaktifkan trek dan slider mengubah volume;
  menu jeda menghentikan audio dan perubahan mute berlaku setelah lanjut.
- Pilihan suara mati tetap berlaku setelah halaman menu dimuat ulang; klik
  pertama tidak mengaktifkannya sampai sakelar dinyalakan kembali.
- Prolog menambah angin; gameplay Chapter 1 memakai musik, ombak, dan angin.
- Titik dev pulang memulai musik pamit; malam badai memulai hujan/angin dan
  cue guntur membuat efek sekali putar. Kapal memulai musik/ombak/angin/derit,
  hujan berhenti; ringkasan dan kembali ke menu mengganti profil tanpa musik ganda.
- Uji memakai pemeriksaan HTMLAudio/currentTime di browser headless; belum
  merupakan penilaian kualitas dengar melalui speaker/HP fisik.
