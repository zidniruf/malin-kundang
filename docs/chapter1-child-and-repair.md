# Potret Anak Desa dan perbaikan jaring — 12 Desember 2026

Dialog `Anak Desa` pada pengembalian bakul kini memakai
`public/assets/ui/chapter1/child-portrait.png`, bukan potongan spritesheet NPC.
Pemetaan ada di `src/components/hudAssets.js`.

`Chapter1Story.repairNet()` menahan posisi jongkok selama 4.500 ms (sebelumnya
1.100 ms), kemudian Malin berdiri dan menemui nelayan seperti alur sebelumnya.
Suara `net-repair.wav` dimulai ketika Malin tiba di posisi kerja, mengikuti
volume/mute/jeda pemutar audio yang sudah ada, dan dihentikan saat selesai
atau scene shutdown. WAV berdurasi 4,5 detik; animasi berdiri dan berjalan
ke nelayan menambah sedikit waktu sebelum dialog.

Audio dibuat tanpa sampel eksternal. Untuk membangun ulang:

```bash
python3 art-source/tools/build_net_repair_audio.py
```

## Pembuatan gambar

Alat: `image_gen.imagegen` bawaan, `transparent_background: true`.
Referensi gaya: `public/assets/ui/chapter1/malin-portrait.png`.
Output: `public/assets/ui/chapter1/child-portrait.png`, 1254×1254 RGBA.
Prompt lengkap:

> Use case: illustration-story. Create one new transparent PNG game dialogue portrait for Anak Desa, a little village boy aged 6–8 in a traditional coastal Minangkabau village. The attached image is STYLE AND COMPOSITION REFERENCE ONLY, not the same person. Match its polished colorful 2D children's adventure game illustration, bold dark brown outlines, warm amber highlights, soft painterly cel shading, expressive large brown eyes, clean bust silhouette. A noticeably younger child than reference: round cheeks, short tousled dark brown hair, friendly grateful smile, simple teal green village tunic with cream neckline, no headwear and no jewelry. Portrait bust from mid-chest upward, face turned slightly to viewer's right, centered, entire hair and shoulders inside canvas, tight composition with little empty padding, flat base at bottom. Transparent background with real alpha, no backdrop, no frame, no lettering, no basket, no tools, one character only. Deliver a production ready portrait consistent with the reference UI art.

## Verifikasi

- `npm run build`: lulus; peringatan ukuran chunk >500 kB masih ada.
- `npm run lint`: lulus.
- Chrome headless desktop 1280×720: dialog pengembalian bakul menampilkan
  potret Anak Desa yang berhasil dimuat. Bukti:
  `docs/screenshots/chapter1-child-portrait.png`.
- Adegan perbaikan diuji dengan menempatkan Malin di rak dan menyetel progres
  pelampung melalui hook dev: pada sekitar 1,7 detik masih sibuk dan belum
  `netRepaired`; WAV sedang terputar tanpa error decode. Setelah animasi selesai,
  `netRepaired` benar, dialog Pak Nelayan tampil, dan pemutar efek kosong.
- Menjeda scene dan audio selama 300 ms menahan posisi pemutaran efek, lalu
  melanjutkannya. Pengujian ini tidak mencakup perjalanan mengumpulkan pelampung,
  kualitas suara melalui speaker, atau perangkat mobile fisik.
