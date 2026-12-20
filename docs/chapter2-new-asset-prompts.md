# Prompt aset Chapter 2 (alur baru)

> Digantikan oleh folder [chapter2-asset-prompts/](chapter2-asset-prompts/README.md) (prompt bertahap, satu file per elemen). Prompt B1–B4 di bawah hanya tersisa sebagai catatan lama.

Aset bersifat opsional: game sudah berjalan dengan placeholder. Tambahkan aset
bila waktu cukup. Setiap prompt menghasilkan satu PNG transparan tanpa teks,
latar, bayangan jatuh, atau watermark. Gaya: lukisan tangan 2D hangat, garis
tepi lembut, sama dengan karakter dan objek Chapter 1 (referensi: sprite Malin
dan peti kayu di `public/assets/chapter-1/`). Lampirkan referensi itu.

## Langkah 1 — Babak A (pelayaran dari haluan)

Babak A kini memakai lukisan haluan `public/assets/chapter-2/sail-bow.webp` (1200×800) sebagai satu
gambar penuh, dan karang digambar dengan canvas sebagai pengganti (`src/game/chapter2/sailing.js`).
Game sudah bisa dimainkan; aset di bawah meningkatkan tampilannya dan bersifat opsional.
Karena haluan dan laut masih satu gambar, karang memudar saat sampai di haluan. Dengan lapisan
terpisah (B1 + B2), karang dapat lewat di bawah lambung kapal.

### B1 — Laut dan langit tanpa kapal (latar)

Simpan sebagai `sail-sea.webp`, rasio 3:2, minimal 2400×1600, tanpa transparansi.

```text
A dramatic painted open-sea view at sunset, camera at sea level looking straight ahead at the horizon.
Same hand-painted style, palette and lighting as the attached reference image (orange and crimson
clouds, low setting sun on the left, dark blue-teal waves with white foam). The horizon is at 36%
of the image height. IMPORTANT: no ship, no ropes, no railing, no hull, no people, no text. Only sky
and sea, with large rolling waves. Keep the lower third calm enough that a ship bow can be placed
over it.
```

### B2 — Haluan kapal (lapisan depan transparan)

Simpan sebagai `sail-bow.png` (alpha asli), ukuran dan sudut kamera sama dengan referensi.

```text
Use the attached reference image as the exact layout. Create ONLY the foreground ship bow layer:
the wooden deck, balustrade railing, bowsprit, rigging ropes and the rope net, exactly where they are
in the reference, same canvas size and perspective. Everything that is sea or sky must be fully
transparent (true alpha, no checkerboard, no black or white background). No people, no text, no
watermark. Keep the painted style, warm sunset light and wood texture of the reference.
```

### B3 — Malin dari belakang memegang kemudi (opsional)

Simpan sebagai `malin-helm.png` (alpha asli), tinggi ±700 px.

```text
Malin, a Minangkabau fisherman boy (the same character as the attached Malin reference: red patterned
headband, light vest, brown trousers, bare feet), seen from BEHIND at three-quarter angle as he stands
on a ship's deck gripping a wooden steering wheel with both hands, leaning slightly as he steers
through a storm. Warm sunset rim light from the front-left. Hand-painted style matching the reference.
Transparent background (true alpha), no shadow on the ground, no text.
```

### B4 — Tiga karang (opsional, menggantikan karang canvas)

Simpan sebagai `rock-0.png`, `rock-1.png`, `rock-2.png` (alpha asli, ±512×400, masing-masing satu file).

```text
A single jagged sea rock rising out of water, painted in the same hand-painted style as the attached
sunset-sea reference. Dark grey-brown stone with wet highlights, orange sunset rim light on the top
left, a ring of white foam at the waterline. View from the front at sea level. Transparent background
(true alpha), no shadow, no text, one object centered. Variation <1/2/3>: <tall and narrow / wide and
low / split in two peaks>.
```
