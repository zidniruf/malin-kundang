# Narasi dalam game — 12 Desember 2026

Sepuluh rekaman pengguna di `public/assets/audio/narration/` diputar pada adegan yang sesuai. URL mengikuti `BASE_URL`; konfigurasi aset dan durasi asli ada di `src/audio/narrationAssets.js`. File MP3 tidak dikonversi atau dipercepat.

| Adegan | Rekaman |
| --- | --- |
| Intro teluk dan dermaga | `intro-01-kampung`, `intro-02-kehidupan` |
| Penutup intro di kampung | `intro-03-permulaan` |
| Transisi sore, malam badai, pagi | `chapter1-01-pulang`, `chapter1-02-badai`, `chapter1-03-pagi` |
| Malin naik kapal, menoleh, berlayar | `chapter1-04-menuju-kapal`, `chapter1-05-menoleh`, `chapter1-06-perjalanan` |
| Membuka kartu pengantar Chapter 2 | `chapter2-01-pengantar` |

`BackgroundAudio` mengelola satu narator aktif. Musik dan ambience turun ke 28% gain normal selama narasi; volume/mute memakai pengaturan suara game yang sama. Mute membisukan rekaman tanpa mengubah waktu adegan. Menu jeda, penjaga orientasi gameplay, dan tab tersembunyi menjeda narator. Skip, pembongkaran scene, dan meninggalkan kartu Chapter 2 menghentikan rekaman milik adegan tersebut.

Intro menunggu rekaman sebelum beralih ke cue berikutnya. Penutup kampung menunggu suara selesai sebelum zoom menuju gameplay; narasi transisi sore/badai/pagi menunggu suara selesai dengan waktu baca minimum 2,2 detik. Gerakan naik kapal dan berlayar tetap berjalan, sedangkan pergantian caption menunggu narasi. Subtitle narator bertahan sampai cue berganti. Jika file gagal atau pemutar macet tanpa kemajuan selama delapan detik aktif, handle dilepas agar cerita tetap dapat berlanjut.

Audio dimuat sesuai kebutuhan, bukan ditambahkan ke antrean gambar startup. Dialog karakter tetap berupa teks; rekaman yang tersedia hanya suara narator. Chapter 2 masih berupa kartu pengantar.

## Verifikasi

Build, lint, dan `git diff --check` lulus; build tetap memberi peringatan bundle >500 kB. Chrome headless pada emulasi 800×360 memverifikasi event `ended` kesepuluh rekaman pada adegan terkait: intro penuh sampai gameplay, pulang, badai/pagi, keberangkatan, dan pengantar Chapter 2. Jalur Chapter 1 setelah intro diuji melalui mode dev/titik mulai adegan, bukan memainkan ulang seluruh misi.

Menu jeda menghentikan kemajuan waktu audio dan Lanjutkan Bermain melanjutkannya. Mute membisukan narasi, dan gain musik turun selama narasi. Keluar dari kartu Chapter 2 menghentikan suara; error audio dan stall melepas handle. Skip ketika suara intro sedang berjalan menghentikan narasi lalu masuk gameplay dengan satu canvas. Sepuluh MP3 di build cocok dengan checksum impor. Ini pemeriksaan pemutaran otomatis, bukan penilaian suara melalui pendengaran atau uji HP fisik.

## Chapter 2 dan 3 — 23 Desember 2026

22 rekaman baru (suara Raka, ElevenLabs v4) dari `~/Downloads/asset/suara` diimpor sesuai urutan waktu unduh dan dinamai mengikuti [naskah](elevenlabs-v4/chapter2-3-naskah.md): `chapter2-02…16` dan `chapter3-01…07`. Durasi sudah dicatat di `narrationAssets.js`. Urutan dicocokkan lewat durasi tiap file dengan panjang teksnya; isi suara belum didengarkan manusia.

Pemasangan di `ChapterTwoScene.js`:

- **Kartu** (`showCard` dengan `voiceId`): kartu baru berganti setelah durasi minimum *dan* rekaman selesai (+450 ms). Tombol Lewati menghentikan suara dan menutup kartu.
- **Intro bagian 1**: narasi kabut diputar setelah pengantar selesai (`INTRO.captionSwitch` 9,3 dtk, bagian 1 jadi 14,4 dtk).
- **Haluan tenang**: tiga cue berurutan (`CREW_CUES`), tantangan mulai 18,2 dtk. Badai dan guntur digeser ke cue 2 dan 3.
- **Epilog muatan** 8,9 dtk dan **kapal merapat** (`LANDING` 8,9/10,5 dtk) menyesuaikan panjang rekaman.
