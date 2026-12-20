# Pemasangan visual Chapter 2

Tombol **Lanjut ke Chapter 2** pada ringkasan Chapter 1 langsung membuka
cinematic kapal. Popup pengantar dengan tab pratinjau dan tombol
**Mulai Perjalanan** tidak lagi digunakan dalam alur bermain. Narasi pengantar
diputar pada cinematic, bukan pada popup. Komponen pratinjau lama tetap ada
sebagai referensi visual, tetapi tidak dipasang oleh `ChapterTransition`.

Aset sumber tersedia di `art-source/chapter-2/`; WebP runtime tersedia di
`public/assets/chapter-2/`. Aset muatan memakai peti dari kit Chapter 1.
Interior pada pratinjau dibuat dengan CSS, sedangkan interior yang bisa
dimainkan di geladak kapal Chapter 1 yang sama (`src/game/chapter2/shipDeck.js`, kit `ship-sail`, palka, dan karung Chapter 1). Interior vektor lama dihapus.
Interior mencakup dinding dan lantai kayu, jendela bundar, lampu, rak, serta
tangga. Tidak diperlukan unduhan aset atau layanan eksternal tambahan.

Tombol pratinjau menggunakan status pilihan untuk pembaca layar dan caption
HTML. Animasi pratinjau dimatikan saat `prefers-reduced-motion`. Kartu dapat
digulir pada layar pendek. Kegagalan pemuatan gambar latar menampilkan pesan
untuk mencoba memuat ulang.

Alur serta validasi gameplay dijelaskan di [chapter2-gameplay.md](chapter2-gameplay.md).
Screenshot interior terbaru memakai nama `docs/screenshots/chapter2-hold-*.png`.
Screenshot `chapter2-{sailing,storm,harbor,success,mobile}.png` merekam
pratinjau lama sebelum interior diperbarui.
