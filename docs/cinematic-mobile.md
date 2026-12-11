# Penyesuaian cinematic mobile — 12 Desember 2026

Pada perangkat sentuh, bilah cinematic atas dan bawah kini setinggi 10% area cinematic, dibatasi 28–64 px. Ini menggantikan bilah 12 px pada HP landscape. Framing kamera, posisi tanah, dan ukuran bilah desktop tetap mengikuti pengaturan sebelumnya. Bilah tetap ditarik keluar saat transisi ke gameplay; panel dialog tetap mendapat ruang di bawah.

Tombol Skip selalu berada di kanan atas dengan margin aman layar, termasuk adegan kampung. Narasi kampung pada HP ditempatkan di bawah bilah atas. Tombol Lanjut dihapus dari seluruh narasi; narasi dan pergantian adegan berjalan otomatis. Percakapan Ibu/Malin tetap menggunakan panel dialog dengan tombol Lanjut dan pintasan E.

Implementasi: `src/components/OpeningCinematic.jsx` dan `OpeningCinematic.css`.

Validasi: build, lint, dan `git diff --check` lulus. Build masih memberi peringatan bundle JavaScript >500 kB. Chrome headless menguji alur menu → teluk → dermaga → dialog Ibu → dialog Malin → narasi penutup pada emulasi HP 800×360: Skip tetap di y=10 px, bilah atas/bawah masing-masing 36 px, dan narasi tanpa tombol Lanjut. Dialog tetap muncul pada cue Ibu/Malin. Pada adegan penutup, resize ke desktop 1280×720 mempertahankan bilah 54 px; HP 568×320 memakai bilah 32 px. Skip berhasil menuju gameplay dengan satu canvas aktif. Bukti visual: `docs/screenshots/cinematic-mobile-letterbox.png`. Belum diuji di perangkat fisik.
