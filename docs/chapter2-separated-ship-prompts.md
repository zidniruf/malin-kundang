# Prompt pemisahan elemen kapal Chapter 2

Gunakan gambar kapal dua tangga yang dikirim pengguna sebagai gambar referensi
pada SETIAP prompt. Ini pekerjaan memisahkan lapisan dari desain yang sama,
bukan mendesain ulang kapal. Paket ini untuk kamera dek bawah menghadap
buritan; pandangan mengemudi ke arah haluan tetap memerlukan paket lain.

## Aturan untuk semua hasil

- Setiap PNG memakai ukuran kanvas, rasio, posisi kamera, perspektif, skala,
  dan koordinat yang sama dengan gambar referensi. Gunakan ukuran asli
  gambar yang diunduh, bukan ukuran thumbnail pada percakapan.
- Area di luar elemen adalah alpha transparan asli. Jangan menggambar latar
  hitam, putih, pola kotak-kotak, atau checkerboard sebagai pengganti alpha.
- Jangan auto-crop atau memusatkan ulang objek. Kanvas transparan yang lebar
  sengaja dipertahankan agar semua lapisan dapat ditumpuk pada koordinat 0,0.
- Satu prompt menghasilkan satu PNG. Jangan buat collage, atlas, judul,
  nomor lapisan, teks, panah, atau watermark di dalam gambar.
- Bagian yang semula tertutup perlu digambar lengkap pada lapisan belakang,
  agar tidak muncul lubang saat objek di depan bergerak.
- PNG hasil generator belum tentu tepat sejajar atau memiliki alpha asli;
  lakukan pemeriksaan dan registrasi lapisan sebelum diimpor ke game.
- Pertahankan gaya lukisan, kayu cokelat keemasan, ukiran merah/emas, dan
  pencahayaan gambar referensi. Cuaca, hujan, dan kilatan dibuat terpisah.

Semua prompt di bawah sudah menyertakan aturan inti. Lampirkan referensinya
setiap kali menyalin prompt. Nama file diberikan sebagai nama penyimpanan,
bukan tulisan yang harus dimasukkan ke gambar.

## 01 — Struktur kapal tanpa bagian bergerak

Simpan sebagai `ship-base.png`.

```text
Use the attached wooden ship image as the exact layout and style reference.
Create ONLY its static architectural base layer, preserving the original
canvas dimensions, camera, perspective, scale and object coordinates.

Keep the lower-deck floor, cabin facade and door, upper quarterdeck floor,
both complete wooden staircases with their steps and fixed supports, and
fixed outer hull structures. Keep the existing warm carved timber and
red-and-gold ornament. Preserve both staircases intact and usable.

Remove the sail cloth, sail yard, main mast, every rope and rope ladder,
blocks and pulleys, steering wheel and steering pedestal. Remove the upper
balustrade and the front stair handrails/posts, which will be separate
foreground layers. Reconstruct all architectural surfaces hidden behind
those removed objects: continuous wooden floorboards, cabin timber and
upper-deck surfaces. Do not leave object-shaped holes in the wood.

The space above and outside the ship silhouette must be genuine transparent
alpha. Do not replace it with sky, sea, black or a checkerboard pattern.
No people, loose cargo, weather, cast shadows from removed moving objects,
text or watermark. Do not redesign, crop, zoom or recenter the ship.
Return one full-canvas transparent PNG, not a sprite sheet.
```

## 02 — Pagar dek atas sebagai foreground

Simpan sebagai `ship-upper-railing.png`.

```text
Using the attached ship image, isolate ONLY the upper quarterdeck's front
balustrade: its horizontal rails, carved vertical balusters, attached fixed
ornamental front fascia and end posts. Preserve their exact original screen
positions, perspective, scale, timber, red-and-gold carving and lighting.

This is a foreground occlusion layer, so a character standing on the upper
deck can be composited behind the railing. Keep visible spaces between the
balusters genuinely transparent. Include no floor, cabin, stairs, mast,
wheel, sail, rigging, sky or sea. Do not add new rails across stair openings.

Use the exact original full canvas size, with genuine transparent alpha
elsewhere. No cropping, recentering, labels, text, watermark or checkerboard.
Return one PNG. Do not change the layout.
```

## 03–04 — Tayangan depan pagar tangga kiri dan kanan

Buat dua file terpisah. Gunakan prompt ini dua kali dengan pilihan sisi
berbeda: `ship-stair-left-front.png`, `ship-stair-right-front.png`.

```text
Using the attached ship image, isolate ONLY the [LEFT / RIGHT] staircase's
near-facing front handrail and its attached decorative posts. Choose the
side as seen by the viewer. Keep their exact original canvas coordinates,
perspective, scale, red-and-gold carving, timber texture and lighting.

These parts will cover the lower portion of a character climbing BEHIND
them. Include the complete selected handrail and its attached front posts,
but no stair steps, far-side railing, floor, cabin, other staircase, mast,
wheel, sails or ropes. Do not connect a post to a newly invented structure.

Keep the full original canvas with genuine transparent alpha everywhere
else, including all openings. No cropping, recentering, background, text,
watermark, labels or checkerboard. Return one PNG for the selected side.
```

## 05 — Tiang utama

Simpan sebagai `ship-main-mast.png`.

```text
Using the attached ship image, isolate ONLY the rigid main vertical mast,
including fixed rope lashings wrapped tightly around the mast. Preserve
its exact position, scale, perspective, wood grain and lighting. Complete
its shape where it was hidden by the steering wheel, railing, sail cloth
or crossing ropes, so the mast exists as one continuous wooden structure.

Do not include the horizontal sail yard, sail cloth, hanging ropes, rope
ladders, wheel, pedestal, deck, cabin or sky. Wrapped mast lashings stay on
the mast; loose rope lengths belong to separate layers.

Keep the exact original full canvas size and object coordinates. Genuine
transparent alpha elsewhere. No recentering, cropping, text, watermark or
checkerboard. Return one PNG.
```

## 06 — Palang layar yang kaku

Simpan sebagai `ship-sail-yard.png`.

Jika palang berada di luar batas atas gambar, hanya pertahankan bagian yang
masuk kanvas. Jangan mengecilkan atau menggeser layar agar palang terlihat.

```text
Using the attached ship image, extract ONLY the rigid wooden sail yard or
horizontal spar supporting the visible cream sail. Keep all visible parts
at their exact original scale, angle and screen coordinates. If the spar
is outside the original canvas, do not invent a new spar within the frame
or move the sail; preserve the original framing.

Include the rigid spar and tightly attached fixed bindings only. Exclude
all sail cloth, vertical mast, loose ropes, rope ladders, deck and scenery.
Keep the original full canvas dimensions with genuine transparent alpha
elsewhere. No auto-crop, recentering, sky, text, watermark or checkerboard.
Return one PNG. If no part of the spar exists within the original frame,
report that limitation instead of adding a new design.
```

## 07 — Kain layar untuk deformasi

Simpan sebagai `ship-sail-cloth.png`.

```text
Using the attached ship image, isolate ONLY the visible cream sail fabric.
Match its exact outline, original screen position, scale, painted folds,
seams, color and warm lighting. Reconstruct cloth that was hidden by the
mast, rigging or ropes, preserving a continuous fabric surface.

The sail will be animated with a deformation mesh. Keep its painted folds,
but exclude all rigid wooden parts, vertical mast, sail yard, hanging ropes,
rope ladders, pulley blocks and attached scenery. Do not paint dark cast
shadows of removed ropes or mast onto the cloth. Keep the original top-edge
crop and attachment positions; do not shrink the sail to fit extra fabric.

Use the exact original full canvas, genuine transparent alpha outside the
cloth, no auto-cropping or recentering. No sky, sea, characters, weather,
text, watermark or checkerboard. Return one PNG.
```

## 08–09 — Tangga tali kiri dan kanan

Buat dua file: `ship-rope-ladder-left.png`, `ship-rope-ladder-right.png`.

```text
Using the attached ship image, isolate ONLY the [LEFT / RIGHT] rigging rope
ladder as seen by the viewer, including its two supporting side ropes,
rope rungs, visible knots and fixed small lashings. Match the exact original
screen position, scale, perspective, texture and lighting. Complete short
segments hidden by overlapping objects without changing the ladder route.

Exclude sail fabric, mast, wooden deck stairs, railings, wheel, hull, sky,
sea and unrelated crossing ropes. All openings between rungs must be genuine
transparent alpha, not painted dark fill. Keep the original full canvas
size with the ladder in its original coordinates. No recentering, cropping,
labels, text, watermark or checkerboard. Return one PNG for this side only.
```

## 10–13 — Tali gantung dan katrol, satu jalur per lapisan

Buat empat file awal: `ship-rope-left-outer.png`,
`ship-rope-right-outer.png`, `ship-rope-left-inner.png`,
`ship-rope-right-inner.png`. Satu file untuk satu jalur tali yang saling
terhubung; jangan menyatukan dua tali dengan titik gantung berbeda.
Jika satu pilihan tidak ada pada referensi, lewati, jangan menciptakan tali baru.

```text
Use the attached ship image as the exact reference. Isolate ONE connected
rigging rope assembly: [the outermost rope on the viewer's left / the
outermost rope on the viewer's right / the inner hanging rope on the
viewer's left / the inner hanging rope on the viewer's right]. Include
only that selected rope path, its own knots and any pulley block attached
to that same assembly. If no matching rope exists, do not invent a new one.

Keep its original upper and lower attachment coordinates, curvature, scale,
texture and lighting. Restore parts hidden behind crossing ropes without
including those other ropes. Keep thin rope edges crisp and readable.
Do not include rope ladders, tightly wrapped mast lashings, cloth, wooden
spars, mast, deck, rails, people, sky or sea.

Return one PNG on the exact original full canvas with genuine transparent
alpha everywhere except the selected rope assembly. Do not crop, recenter,
straighten, change attachment points, add labels, watermark or checkerboard.
```

## 14 — Roda kemudi tanpa dudukan

Simpan sebagai `ship-helm-wheel.png`.

```text
Using the attached ship image, isolate ONLY the rotating ship's wheel on
the UPPER quarterdeck: the complete rim, spokes, handles and central hub.
Preserve its exact original size, angle, carved wood, brass details and
screen position. Reconstruct any parts hidden behind the front railing,
so the entire wheel exists and can rotate behind that railing.

Exclude the stationary pedestal, vertical mast, railings, deck, sail and
ropes. Keep the central axle in its original screen coordinate; do not
move it to the center of the canvas. Leave open spaces between spokes as
genuine transparent alpha. Full original canvas, no auto-crop, recentering,
background, characters, text, watermark or checkerboard. Return one PNG.
```

## 15 — Dudukan kemudi tanpa roda

Simpan sebagai `ship-helm-pedestal.png`.

```text
Using the attached ship image, isolate ONLY the stationary wooden pedestal
and axle support holding the upper-deck steering wheel. Keep their original
position, size, perspective, carved timber and lighting. Reconstruct the
support where the rotating wheel or railing originally covered it. Match
the original wheel's mounting coordinate exactly.

Do not include any part of the rotating wheel, handles, spokes, mast,
railing, deck, sails or ropes. Do not add a second steering station or move
this one to the lower deck. Full original canvas, genuine transparent alpha
elsewhere. No cropping, recentering, text, watermark or checkerboard.
Return one PNG.
```

## 16–17 — Peti dan tong bergerak

Bukan ekstraksi: objek ini belum ada pada gambar dek kosong. Buat sebagai
sprite baru mengikuti perspektif dek. Masing-masing kanvas 1024×1024.
Gunakan prompt sekali untuk `cargo-crate.png`, sekali untuk `cargo-barrel.png`.

```text
Create ONE isolated [wooden cargo crate with cross-braced sides / upright
wooden barrel with dark metal hoops] for the attached ship-deck game scene.
Match that scene's hand-painted style, warm timber palette, light direction
and view from the lower deck looking toward the raised stern quarterdeck.
Show the front face and a modest amount of the top surface; not isometric.

The object will slide and tilt across the lower deck. Give it a compact
readable silhouette, complete edges and a clear base contact point. No
ropes attached to scenery. Center the object with generous padding on a
1024x1024 transparent-alpha canvas. Object only: no floor or baked cast
shadow, ship, stairs, people, weather, text, watermark or checkerboard.
Return one PNG for the selected object, not a collection or sheet.
```

## 18 — Peti penghalang tangga kanan

Gunakan `cargo-crate.png` yang sama beberapa kali di dalam game untuk membentuk
penghalang. Tidak perlu membuat ulang tangga sebagai tangga rusak, dan jangan
menggabungkan penghalang ke `ship-base.png`. Dengan begitu, peti bisa meluncur
menutup jalur saat badai dan dipindahkan saat cinematic membersihkan.

Jika butuh peti miring di tumpukan, buat satu variasi sprite terpisah:

```text
Using the attached cargo-crate sprite and ship-deck scene as references,
create ONE matching crate tilted slightly onto one lower edge, as if it has
slid against other cargo during a storm. Preserve its design, material,
lighting and perspective. Complete the whole object. No other crates,
staircase, floor, rope attached to scenery, or baked cast shadow. Center
with generous padding on a 1024x1024 genuine transparent-alpha canvas.
No background, text, watermark or checkerboard. Return one PNG.
```

## Lapisan langit dan laut

Gunakan aset langit dan laut proyek dahulu. Jangan memasukkannya kembali ke
aset kapal. Jika perlu pasangan cuaca yang baru, gunakan prompt langit/laut
di `chapter2-open-deck-asset-prompts.md`, dengan horizon disesuaikan terhadap
komposisi kamera ini. Horizon kamera dek bawah tidak wajib sama dengan kamera
kemudi; pasangan tenang/badai DALAM kamera yang sama harus sejajar.

## Catatan animasi untuk implementasi berikutnya

- Struktur, tiang dan tangga mengikuti transformasi induk kapal yang sama.
  Jangan membuat tiang bergoyang bebas sampai terlepas dari dek.
- Kain layar memakai deformasi mesh dengan tepi/titik ikat ditahan; bagian
  bebas beriak. Saat badai, amplitudo dan frekuensi meningkat bertahap.
- Tali yang terikat di dua ujung memakai kurva atau mesh dengan KEDUA titik
  ikat tetap. Jangan diputar seperti bandul sehingga ujung bawah lepas.
- Ujung tali yang benar-benar bebas bisa berayun dari satu titik gantung.
- Gerak badai memakai embusan yang berubah-ubah; layar dan semua tali tidak
  bergerak serempak dengan gelombang sinus yang sama.
- Roda diputar pada pusat porosnya, dudukan tetap. Roda boleh berada di
  belakang pagar dek atas, sesuai referensi.
- Foreground pagar dan pagar tangga digambar di depan karakter pada bagian
  lintasan yang tepat. Urutan gambar karakter mengikuti posisi pijakan dan
  kedalaman; satu urutan layer tetap tidak selalu cukup selama naik tangga.
- Peti/tong diberi bayangan kontak dan collider oleh game. Penghalang tangga
  kanan merupakan objek terpisah, bukan bagian permanen arsitektur.

## Pemeriksaan sebelum dipakai

Tumpuk semua hasil pada koordinat yang sama di editor gambar. Periksa apakah
kapal menyerupai referensi, roda tepat pada poros, tangga utuh, tali bertemu
titik ikat, serta tidak ada bagian ganda atau lubang di belakang layar/tali.
Simpan master resolusi tinggi. Trim dan pivot dapat ditentukan setelah
registrasi selesai untuk menghemat memori runtime; jangan membuang informasi
offset posisi setiap hasil trim.
