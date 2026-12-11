# Potret dialog dan transisi ujung tali

11 Desember 2026. Potret dibuat memakai tool bawaan `image_gen`, latar
transparan, dengan potret Ibu sebagai referensi gaya dan sprite NPC masing-masing
sebagai referensi identitas. Hasil PNG disalin tanpa mengubah gambar sumber.

## Berkas dan pemakaian

- `public/assets/ui/chapter1/merchant-portrait.png`: Penjual Ikan / Pedagang.
- `public/assets/ui/chapter1/fisherman-portrait.png`: Pak Nelayan.
- `public/assets/ui/chapter1/captain-portrait.png`: Kapten.

Pemetaan ada di `src/components/hudAssets.js`; semua potret otomatis termasuk
dalam startup preload. Popup memakai komponen yang sama dengan Malin dan Ibu.
Angka HP visual dihapus; bar HP dan nilai aksesibilitas tetap mengikuti HP asli.

## Prompt final

Awalan yang sama untuk ketiga permintaan:

```text
Use case: illustration-story. Asset type: single transparent PNG dialogue bust portrait for Indonesian Malin Kundang game. Reference images: existing mother portrait establishes polished warm storybook cartoon style, expressive large eyes, dark brown ink contours, subtle painterly shading and thin cream sticker edge. NPC sprite sheet establishes the requested character identity and exact clothing. Generate ONE character only, head and shoulders/upper chest, three-quarter view facing LEFT toward dialogue text, friendly speaking expression, all headwear fully visible, clean silhouette centered with small transparent margins, flat bust cutoff, actual transparent background. No text, lettering, UI frame, scenery or extra people. Keep adult proportions, expressive friendly face, culturally consistent historical coastal West Sumatra.
```

Subjek pedagang:

```text
Subject: Penjual Ikan (female fish merchant), adult Indonesian woman, warm tan skin, dark hair in low bun, blue gray headscarf with small gold floral patterns, cream blouse and muted brown embroidered vest, welcoming smile. Match the female fish seller sprite identity, do not dress her as Malin's mother.
```

Subjek nelayan:

```text
Subject: Pak Nelayan, adult Indonesian fisherman, tan sun-warmed skin, short black hair, faint small black mustache, rust-brown patterned cloth headwrap tied behind head, sleeveless off-white rough cotton vest with V neckline, approachable open-mouthed smile. Match fisherman sprite identity and simple working-class clothes. No tools in portrait.
```

Subjek kapten:

```text
Subject: Kapten, mature Indonesian merchant ship captain, warm tan skin, short dark hair graying at temples, prominent tidy dark mustache and small pointed chin beard, red folded Minangkabau headcloth with gold motifs, navy blue long-sleeved tunic with gold piping at standing collar, confident kind speaking smile. Match captain sprite identity. Historical Indonesian seafarer, no European naval cap, no pirate hat, no epaulettes, no weapons.
```

## Gerakan ujung tali

Saat kaki berjarak 42 px dari ujung atas, Malin melepas tali dan mendapat dorongan
vertikal 360 px/detik. Pose naik, puncak, turun, dan mendarat memakai sheet gameplay
yang sudah ada. Physics mengembalikan Malin ke permukaan platform. Tali tidak bisa
ditangkap ulang selama transisi; menahan tombol naik di atas platform tidak memicu
panjat/lompatan berulang. Tombol turun tetap dapat dipakai untuk turun kembali.

## Verifikasi

Lint dan build lulus. Chrome headless menguji transisi ujung ketiga tali:
Malin memakai tekstur gameplay selama lompatan, mendarat pada y=290/280/280,
dan tetap menapak minimal 15 frame saat tombol naik ditahan. Ketiga potret
berhasil dimuat sebagai gambar tersendiri, bukan potongan sprite sheet; label HP
tidak memuat angka. Alpha PNG ketiga potret diperiksa transparan.
