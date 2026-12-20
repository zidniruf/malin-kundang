# Chapter 2 — Audit aset dan prompt dek terbuka

Arahan: Malin melompati muatan di dek bawah yang terbuka, menuju tangga,
naik ke dek kemudi, membantu kapten menghindari karang, kemudian membantu
merapikan barang setelah badai. Dokumen ini menyiapkan aset; belum mengubah
gameplay menjadi konsep baru tersebut.

## Kamera dan bentuk kapal

- Adegan A: kamera di belakang Malin, di dek bawah, menghadap buritan dan
  dua tangga menuju dek kemudi yang lebih tinggi. Langit, tali, pagar, dan
  badan kapal terlihat. Kemudi berada DI ATAS bangunan buritan, di antara
  ujung kedua tangga. Tidak ada kemudi di dinding kabin lantai bawah.
- Adegan B: setelah naik, kamera beralih ke mata Malin di belakang kemudi,
  menghadap KE HALUAN. Kemudi tampak di depan bawah; sepanjang dek, pagar,
  tiang, layar, langit, laut, dan karang di depan kapal terlihat.
- Kedua kamera menghadap arah berlawanan. Gambar A bukan sekadar gambar B
  yang diperbesar. Kapal harus memiliki identitas yang sama pada dua sisi.
- Adegan A memakai gerak dalam perspektif menuju kejauhan, bukan platformer
  tampak samping. Sprite samping tidak cukup untuk hasil final. Posisi kaki,
  skala berdasarkan kedalaman, jalur tangga, serta collider perlu mengikuti
  perspektif pada implementasi berikutnya.

## Audit aset yang sudah dibaca dan diperiksa secara visual

| Kebutuhan | Aset lokal | Hasil audit |
| --- | --- | --- |
| Bentuk kapal keseluruhan | `public/assets/chapter-1/kit/ship-sail.webp` | Ada, tampak samping. Referensi identitas kapal, tidak cocok menjadi dek perspektif. |
| Dek | `public/assets/chapter-2/deck.webp`, 2048×512 | Ada, potongan dek samping. Perlu dek baru untuk kedua kamera. |
| Kabin, tiang, pagar | `public/assets/chapter-2/{cabin,mast,railing}.webp` | Ada, tampak samping. Jadikan referensi material dan warna. |
| Kemudi | `public/assets/chapter-2/helm.webp`, 374×403 | Ada, roda dan dudukan tergabung. Bisa untuk placeholder; butuh roda terpisah agar putarannya tidak memutar dudukan. Ukuran terbatas untuk foreground besar. |
| Tangga | `public/assets/chapter-1/kit/dock-stairs.webp`, 453×282 | Ada, tangga dermaga tampak menyamping, belum sepasang tangga kapal pada perspektif yang diminta. |
| Tali panjat | `public/assets/chapter-1/kit/rope-ladder.webp` | Ada. Berbeda dari tangga kayu menuju dek kemudi. |
| Peti dan tong | `public/assets/chapter-1/kit/obstacle-crate.webp` 94×83; `obstacle-barrel.webp` 84×104; `barrels.webp` 109×97 | Ada. Bisa placeholder jauh; perlu resolusi dan perspektif baru untuk objek dekat kamera. |
| Langit badai | `public/assets/chapter-2/sky-storm.webp`, 1774×887 | Ada. Dapat digunakan kembali sebagai lapisan. |
| Langit cerah | `public/assets/backgrounds/level-1/l1-sky.png`, aset langit opening/cinematic | Ada. Bisa digunakan kembali; perlu penyelarasan gaya, ukuran dan horizon dengan laut. |
| Laut tenang dan badai | `public/assets/chapter-2/ocean-calm.webp`, 2048×1024; `ocean-storm.webp`, 1774×887 | Ada, tetapi komposisi horizon berbeda. Perlu penyesuaian sebelum crossfade; jangan langsung menganggap keduanya pasangan yang sejajar atau seamless. |
| Batu/pulau karang | `public/assets/chapter-1/kit/island-rock.webp`, 235×93; `obstacle-rocks.webp`, 236×125 | Ada. Yang pertama pulau kecil hijau, yang kedua batu darat. Belum karang laut tajam untuk rintangan mendekat. |
| Malin | `public/assets/characters/malin/malin-gameplay-spritesheet.png`, 2240×1400 | Ada idle, jalan, lari dan pose lompat dari samping. Perlu tampak belakang untuk adegan A. |
| Malin memanjat | `public/assets/characters/malin/malin-climb-spritesheet.png`, 2240×280 | Ada 8 frame untuk tali. Tidak sama dengan berjalan naik tangga kayu. |
| Malin mengambil barang | `public/assets/characters/malin/malin-pickup-spritesheet.png` | Ada, untuk keranjang ikan dari samping. Belum adegan merapikan peti di dek perspektif. |
| Kapten dan awak | `public/assets/characters/npc/npc-kapten-kapal.png`, `public/assets/chapter-2/crew.webp` | Kapten memiliki sheet; awak satu pose. Bisa untuk dialog, belum aksi bersama di dek dari belakang. |
| Audio | `public/assets/audio/{wind,rain,surf,creak,thunder}.mp3`, `narration/chapter2-01-pengantar.mp3` | Tersedia. Tidak perlu membuat ulang audio dasar badai/intro. |

## Cara memakai prompt

Gunakan satu hasil untuk satu aset, bukan satu poster berisi semua aset.
Gunakan ilustrasi kapal dari proyek sebagai referensi gaya. Dua foto pengguna
adalah referensi sudut kamera dan susunan dek; jangan meniru gaya foto atau
menambahkan meriam. Untuk setiap aset lanjutan, gunakan hasil dek yang sudah
terpilih sebagai referensi kapal agar material dan susunannya konsisten.

Target ukuran di bawah adalah spesifikasi ekspor. Jika generator tidak
mendukung ukuran persis, gunakan rasio yang sama; ukur dan siapkan ulang saat
impor. Untuk objek terpisah, minta PNG dengan alpha asli, bukan kotak-kotak
transparansi yang digambar. Simpan sumber resolusi tinggi sebelum optimasi.

## 1. Dek bawah dengan dua tangga dan kemudi di atas — wajib

Nama: `ship-lower-deck-structure.png`. Target 2560×1440, 16:9.

```text
Create a production game environment layer for an Indonesian Malin Kundang
adventure. Stylized hand-painted storybook illustration, readable wooden
forms, warm brown timber, restrained red and gold Nusantara ornaments,
cream sails, matching the supplied existing game art. Not photorealistic.

Camera: from the lower open deck, behind where the player character would
stand, looking aft toward a raised stern quarterdeck. Eye-level perspective
with a gently downward view of the walkable floor. Broad lower deck fills
the foreground. Two clearly readable wooden staircases, one on each side,
lead up to the same elevated quarterdeck. The SHIP'S WHEEL IS ON THE UPPER
QUARTERDECK, centered above the cabin roof between the stair landings.
Show only its stationary pedestal/installation location; leave the rotating
wheel as a separate asset. No steering wheel on the lower cabin wall.

Show the cabin facade below, continuous railings, ship sides, spars and
rigging, and clear open areas above the ship silhouette through which the
sky will be visible. Make the climb route easy to understand at a glance.
Keep the central lower-deck travel area empty for separately animated crates.
Keep both stairs and their landing visible, unobstructed and complete.

Ship structure only. Transparent alpha outside the ship, between rigging,
and above the railings for separate sky and sea layers. No baked sky, sea,
weather, loose crates, barrels, characters, UI, text, watermark, cannon or
modern objects. 16:9 landscape composition. Do not crop stair landings.
```

## 2. Pandangan dari dek kemudi menghadap haluan — wajib

Nama: `ship-helm-forward-structure.png`. Target 2560×1440, 16:9.

```text
Create the reverse-view environment layer of the SAME Indonesian wooden
merchant sailing ship as the supplied approved lower-deck reference. Match
its timber, railing design, mast, cream sails, ropes and restrained red/gold
Nusantara decorations exactly. Hand-painted storybook game art, not a photo.

Camera is now on the elevated stern quarterdeck, at the helmsman's eye
height, looking FORWARD toward the bow. Show the foreground steering station
area at bottom center, the lower deck stretching away, the left and right
ship rails, visible ship sides, mast, rigging and partial sails overhead.
The wheel and its pedestal will be composited separately: do not paint them
into this environment. Leave a clear lower-center mounting area for them.

Reserve a broad clear view of the sea ahead beyond the bow, and visible sea
on both sides. Keep a navigable opening to the left and right of the mast so
approaching reefs remain readable. Horizon at approximately 42 percent of
the image height. Match the companion sky/sea layers to this horizon.
The ship occupies the foreground; it must not fill the distant ocean route.

Transparent alpha wherever sky or ocean should be visible, including beyond
the bow and outside the rails. No baked sea, sky, rain, lightning, rocks,
characters, wheel, UI, text or watermark. 16:9 landscape composition.
```

## 3. Roda kemudi dan dudukan terpisah — wajib untuk hasil final

Buat dua gambar terpisah. `helm-wheel.png`: 1024×1024. `helm-pedestal.png`:
1024×1024. Aset lama tetap bisa dipakai sementara pada prototipe.

Prompt roda:

```text
A single isolated wooden ship steering wheel for a stylized Indonesian
storybook adventure game. Match the supplied ship and existing helm art:
polished honey-brown wood, carved spokes, small tasteful brass fittings and
restrained Nusantara ornament. Viewed from the helmsman's position almost
straight-on, with a circular silhouette, not a strongly angled ellipse.
The central axle is exactly at the image center. All handles fit inside the
canvas with equal padding. Clean readable shape suitable for smooth rotation
about its center. Transparent PNG alpha. Wheel and central hub only: no
pedestal, hands, deck, background, shadow plane, letters or watermark.
Target square 1024x1024.
```

Prompt dudukan:

```text
A single isolated stationary steering pedestal for the SAME ship's wheel
as the supplied wheel reference. Match its warm carved timber and brass
hardware. View from the helmsman's position, aligned with the approved
forward-looking quarterdeck scene. Show the sturdy wooden support, small
axle mount and base; leave out the entire circular wheel and its handles.
The wheel mounting point must be unobstructed and easy to align with a
separate rotating wheel layer. Hand-painted storybook game art. Transparent
PNG alpha, generous padding, no hands, deck, sky, sea, text or watermark.
Target square 1024x1024.
```

## 4. Peti dan tong dari sudut dek — wajib resolusi lebih tinggi

Nama: `deck-crate.png`, `deck-barrel.png`. Masing-masing 768×768. Jalankan
prompt sekali untuk peti, sekali untuk tong; jangan membuat atlas otomatis.

```text
Create ONE isolated movable cargo obstacle for the approved Indonesian
wooden ship deck game scene. Object: [a sturdy wooden cargo crate with
cross-braced sides / an upright wooden cargo barrel with dark metal hoops].
Use only one object type per image. Match the supplied lower-deck scene's
hand-painted timber palette and lighting. Seen from the player's rear
chase-camera view looking along the deck, with the front and a little of
the top surface visible. Plausible perspective, not isometric or top-down.

Compact readable silhouette, object standing upright, complete contact edge
at its base, small painted shading within the object. Transparent alpha all
around, no baked cast shadow on a floor; the game adds the ground shadow.
Leave padding so the obstacle can slide and tilt. No ship, floor, people,
rope attached to the scenery, sky, rain, text or watermark. 768x768 square.
```

## 5. Karang laut sebagai rintangan — wajib

Buat `reef-a.png`, `reef-b.png`, `reef-c.png`, masing-masing 1024×1024;
satu batu per gambar, dengan siluet berbeda. Bukan batu di daratan.

```text
Create ONE isolated dangerous exposed ocean reef for a ship-steering game,
seen from an elevated stern helm looking ahead across the sea. A dark wet
jagged rock formation protrudes above the waterline, with a broad readable
base and irregular sharp peak. Hand-painted storybook illustration matching
the supplied Indonesian ship game art. Slightly elevated frontal perspective,
not a side-scrolling land obstacle and not an overhead map icon.

Keep the rock fully visible and recognizable even when scaled small in the
distance. Transparent PNG alpha. Rock only, with a clearly defined waterline
near its lower edge; no rectangular water patch, island vegetation, grass,
ship, background sea, sky, characters or text. Foam and spray will be separate
animated effects. One centered formation, generous padding, square 1024x1024.
Variation for this image: [low wide double peak / tall narrow jagged peak /
asymmetric sloping reef]. Render only the selected variation.
```

## 6. Malin dari belakang: jalan, lompat, naik tangga — wajib untuk kamera A

Gunakan sheet Malin aktif sebagai referensi karakter, bukan `crew.webp`
yang merupakan awak lain. Buat empat strip terpisah: `malin-rear-idle.png`,
`malin-rear-walk.png`, `malin-rear-jump.png`, `malin-rear-stairs.png`.
Target tiap strip 3200×400, 8 sel 400×400, alpha transparan. Periksa jumlah
frame, ukuran dan anchor saat impor; hasil generator belum tentu tepat.

```text
Create an animation strip of the SAME Malin character shown in the supplied
canonical gameplay character reference. Preserve his age, facial identity,
headband, exact clothes, colors, body proportions and barefoot appearance.
Do not substitute the beige-shirted ship crew character.

Rear view from a slightly elevated chase camera behind Malin, matching the
approved ship lower-deck perspective. Full body visible. Hand-painted game
sprite style consistent with the existing character. Character only.

Animation for THIS strip: [IDLE: subtle balanced breathing / WALK: one
complete forward walking cycle away from the camera / JUMP: anticipation,
takeoff, rising pose, apex pose, falling pose, landing and recovery / STAIRS:
one complete cycle stepping upward on a wooden staircase, seen from behind].
Generate only the selected action, in exactly eight ordered frames in a
single horizontal row. Eight equal 400x400 cells, target 3200x400, no margins
between cells. Same character size and horizontal center in every cell;
consistent grounded foot anchor. For jumping, keep the reference anchor
consistent: the game supplies vertical displacement, not a large offset
between cells. For stairs, animate the legs without baking in translation.

Transparent PNG alpha, no ground, stairs, wheel, objects, cast shadow plane,
frame borders, numbers, labels, text or watermark. Keep hands and feet fully
inside every cell. Do not mix front, side and rear camera angles.
```

Jika tahap awal ingin tanpa sprite Malin dari belakang, kamera orang pertama
bisa bergerak dan melompat menyusuri dek. Itu keputusan gameplay berbeda;
jangan menempelkan sprite samping ke latar perspektif untuk menirunya.

## 7. Langit dan laut pasangan tenang/badai — opsional, aset dasar sudah ada

Coba gunakan aset lokal dahulu. Jika perspektif, gaya atau horizon tidak cocok,
buat empat gambar berikut dengan komposisi yang sama. Tidak perlu menggambar
kapal ulang untuk setiap cuaca.

`helm-sky-calm.png` dan `helm-sky-storm.png`, masing-masing 2560×1440:

```text
A sky-only background layer for the approved Indonesian ship-steering game,
hand-painted storybook style. 16:9 landscape, target 2560x1440. The scene's
fixed ocean horizon is at 42 percent of image height; keep camera and scale
identical to the companion sky image. Sky fills the entire canvas, no land
or ocean baked in. Weather for THIS image: [calm tropical sky with scattered
soft clouds / approaching storm with layered dark clouds and a brighter
break near the horizon]. No ship, mast, rope, wheel, characters, lightning
bolt, rocks, text or watermark. Do not change viewpoint between variants.
```

`helm-ocean-calm.png` dan `helm-ocean-storm.png`, masing-masing 2560×1440:

```text
An ocean-only environment layer viewed from the elevated helm of the approved
Indonesian ship game. Hand-painted storybook art. Target 2560x1440, 16:9.
Straight horizon exactly at 42 percent of image height, spanning the full
width. Everything ABOVE the horizon is transparent alpha. Sea fills the
entire lower 58 percent. No transparent holes within the sea.

Wave perspective must recede toward that horizon. Same horizon, camera,
framing and light direction as the companion ocean image. Weather for THIS
image: [calm turquoise tropical water with small waves / stormy deep blue
water with larger readable waves and restrained whitecaps]. Keep the route
ahead readable for separately animated reefs. No ship, wheel, sky, islands,
rocks, characters, UI, text or watermark. Do not claim seamless tiling;
this is a horizon-aligned environment layer for crossfading weather.
```

## 8. Cinematic merapikan dek setelah badai — opsional untuk penutup

Tiga ilustrasi terpisah 2560×1440 cukup untuk cinematic dengan pan/zoom dan
transisi lembut; gambar diam tersebut bukan animasi karakter penuh. Buat
setelah desain dek dan Malin disetujui, menggunakan keduanya sebagai referensi.

```text
A single cinematic storybook illustration for the Malin Kundang ship chapter.
Use the supplied approved ship deck and canonical Malin character references.
Exactly the same ship, upper quarterdeck, two stairs, timber colors, ropes,
cream sails, clothing and character age. Open-air deck, visible sea and sky.
The storm has just passed: damp wood, soft clearing light and calmer waves.

Shot for THIS image: [WIDE: scattered crates and barrels on the lower deck,
Malin and two crew members preparing to help / MEDIUM: Malin and a crew member
lifting one wooden crate together with natural hand contact and convincing
weight / WIDE FINISH: cargo neatly stowed beside the cabin, central route
and stairs clear, Malin with the crew and captain thanking him].

One shot per image, not a collage or comic page. Readable composition with
consistent identities and ship layout between shots. Warm hopeful mood,
hand-painted game illustration, not photorealistic. No text, captions, logos,
UI, watermark, modern equipment or cannon. 16:9, target 2560x1440.
```

## Urutan produksi yang disarankan

1. Setujui gambar dek bawah dan dek kemudi dahulu, sebagai dua pandangan kapal
   yang sama. Pastikan kemudi berada di lantai atas pada gambar A.
2. Buat roda/dudukan, peti/tong, serta karang sebagai objek terpisah.
3. Buat Malin tampak belakang mengikuti kamera dek bawah yang terpilih.
4. Gunakan langit, laut, dan audio lokal untuk prototipe; buat ulang visual
   cuaca hanya jika tidak cocok setelah disusun.
5. Buat tiga gambar cinematic merapikan menggunakan kapal dan karakter final.

Hujan, kilatan, guncangan kamera, bayangan objek, gerak karang mendekat,
pergeseran muatan, dan perubahan skala berdasarkan jarak dapat dibuat melalui
kode. Tidak perlu satu gambar kapal lengkap untuk setiap frame gerakan.
