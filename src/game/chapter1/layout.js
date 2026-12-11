// Layout world map Chapter 1, disusun dari elemen modular (kit.json, dibangun oleh
// art-source/tools/build_chapter1_kit.py). File ini BOLEH diedit manual: ubah, tambah, atau ulangi
// elemen di mana saja. Setiap elemen hanya dimuat sekali walau dipakai berkali-kali.
//
// Koordinat dunia: lantai utama y=600 (FLOOR_Y), skala karakter tetap (Malin ±135 px).
// Helper:
//   walk(piece, x, { y, flip, s })   lantai/dermaga: x = tepi kiri, y = garis pijakan (default FLOOR_Y).
//                                    Collider dibuat otomatis dari `surface` elemen di kit.json.
//   run(piece, x0, x1, opts)         ulangi `piece` sambung-menyambung dari x0 sampai minimal x1.
//   ground(type, x0, x1, opts)       tanah menerus x0..x1 (satu jenis per daratan): ujung kiri + tengah
//                                    diulang + ujung kanan, permukaan dan garis bawah selalu satu baris.
//                                    type: ground-grass | ground-grass-flower | ground-sand |
//                                    ground-rocky | ground-dirt. opts: y, capLeft/capRight: false,
//                                    fill: false untuk platform menggantung (tanpa isian tanah bawah).
//   put(piece, x, y, opts)           objek biasa: x = tengah, y = dasar (titik berdiri).
//      opts: layer ('back' | 'prop' | 'front' | 'far'), s (skala tambahan), flip, sf (parallax),
//            sway: { anchor, amp, speed, breathe } (bergoyang di tempat, lihat Sway.js),
//            solid (sisi atas bisa dipijak, untuk elemen yang punya `surface`), alpha.

export const FLOOR_Y = 600
export const HORIZON_Y = 455
export const COAST_START = 5600
export const WORLD_WIDTH = 8900
export const WORLD_HEIGHT = 849
// Rentang vertikal yang selalu tertutup gambar (dipakai framing kamera, levelFraming.js).
export const VIEW = { top: 77.4, bottom: 847.5 }
export const WALK_BOUNDS = { left: 120, right: 8880 }

// Rumah → jalur tanah → pasar → dermaga kayu → pelabuhan.
export const AREAS = [
  { id: 'area-01-rumah-malin', name: 'Rumah Malin', x0: 0, x1: 1280 },
  { id: 'area-02-jalan-kampung', name: 'Jalan Kampung', x0: 1280, x1: 2350 },
  { id: 'area-03-jalur-bukit', name: 'Jalur Bukit', x0: 2350, x1: 4350 },
  { id: 'area-04-pasar-ikan', name: 'Pasar Ikan', x0: 4350, x1: 5600 },
  { id: 'area-05-dermaga-nelayan', name: 'Dermaga Nelayan', x0: 5600, x1: 7050 },
  { id: 'area-06-pelabuhan', name: 'Pelabuhan', x0: 7050, x1: WORLD_WIDTH },
]

// Lapisan jauh (parallax). sf = scroll factor (0 = diam, 1 = ikut dunia).
// Strip diulang otomatis sepanjang dunia; `bottom` = garis dasar strip.
export const BACKDROP = {
  sky: { top: '#5fa8e2', bottom: '#d9f0f8' },
  strips: [
    { strip: 'mountain-far', bottom: HORIZON_Y + 6, sf: 0.1, alpha: 0.9 },
    { strip: 'mountain-mid', bottom: HORIZON_Y + 8, sf: 0.18 },
    { strip: 'mountain-near', bottom: HORIZON_Y + 12, sf: 0.28 },
    // Laut di DEPAN hutan jauh: kaki hutan tertutup air sehingga di atas laut hutan tampak
    // sebagai pantai seberang di cakrawala, bukan pohon yang tumbuh di dalam air.
    { strip: 'forest-back', bottom: HORIZON_Y + 22, sf: 0.42 },
    { strip: 'ocean', top: HORIZON_Y - 4, sf: 1, drift: 6, x0: COAST_START, x1: WORLD_WIDTH + 2500 },
  ],
  // Awan: x = posisi saat kamera berada di x itu (dihitung ulang untuk parallax).
  clouds: [
    ['cloud-large-01', 260, 210], ['cloud-small-01', 820, 130], ['cloud-medium-02', 1350, 250],
    ['cloud-wisp-01', 1900, 150], ['cloud-large-02', 2500, 200], ['cloud-small-02', 3050, 120],
    ['cloud-medium-01', 3600, 230], ['cloud-wisp-02', 4150, 175], ['cloud-large-01', 4750, 190],
    ['cloud-small-01', 5300, 140], ['cloud-medium-02', 5900, 240], ['cloud-wisp-01', 6450, 140],
    ['cloud-large-02', 7050, 215], ['cloud-small-02', 7600, 120], ['cloud-medium-01', 8150, 220], ['cloud-wisp-02', 8700, 160],
  ],
  cloudSf: 0.12,
}

const placements = []
const walk = (piece, x, opts = {}) => placements.push({ piece, x, layer: 'walk', y: opts.y ?? FLOOR_Y, ...opts, walk: true })
const put = (piece, x, y, opts = {}) => placements.push({ piece, x, y, layer: 'prop', ...opts })
// Ulangi elemen lantai. `step` = lebar elemen dikurangi tumpang-tindih (diisi world.js dari kit).
const runs = []
const grounds = []
const ground = (type, x0, x1, opts = {}) => grounds.push({ type, x0, x1, y: opts.y ?? FLOOR_Y, ...opts, index: grounds.length })
const run = (piece, x0, x1, opts = {}) => runs.push({ piece, x0, x1, opts })

// Hutan daratan dan lembah sampai pantai; ujung horizontal/vertikal memudar antar lapisan.
// Dasar objek 'back' (titik berdiri). Ubah di sini untuk menaikkan/menurunkan semua bangunan sekaligus.
//   LAND_BASE: bangunan/pohon di daratan, tertanam di pita rumput (tepi belakang rumput y≈573).
//   DECK_BASE: bangunan di atas dermaga, tiang berakhir di belakang tepi belakang papan dek (y≈585).
export const LAND_BASE = 586
export const DECK_BASE = 615
export const LAND_FOREST = [
  { strip: 'forest-front', x0: -2500, x1: COAST_START + 60, fade: 0, bottom: 1000, fadeBottom: true, tint: 0x63836a, offsetX: 420 },
  { strip: 'forest-front', x0: -2500, x1: COAST_START + 60, fade: 0, bottom: 825, fadeBottom: true, tint: 0x78947a, offsetX: 1260 },
  { strip: 'forest-front', x0: -2500, x1: COAST_START + 60, fade: 0, bottom: 650, fadeBottom: true, tint: 0x9eb49a, offsetX: 720 },
  { strip: 'forest-front', x0: -2500, x1: COAST_START + 60, fade: 0, bottom: 578, fadeBottom: true, tint: 0xb8c8b0 },
]

// Area 1 — Rumah Malin. Posisi rumah/Ibu/Malin tetap cocok dengan cinematic.
put('tree-shade-a', -60, LAND_BASE, { layer: 'back' })
put('hut-thatch', 170, LAND_BASE, { layer: 'back', flip: true })
put('tree-coconut-a', 430, LAND_BASE, { layer: 'back', s: 0.78 })
put('drying-rack', 560, LAND_BASE, { layer: 'back' })
put('plant-hibiscus', 395, LAND_BASE + 10, { layer: 'back' })
put('tree-coconut-small', 900, LAND_BASE, { layer: 'back', flip: true, s: 0.78 })
ground('trail-grass', -150, 2250)
put('basket-fish', 520, 606, { s: 0.55 }) // keranjang Misi 1 (Chapter1Story), disembunyikan saat dibawa
put('mats', 770, 604, { s: 0.8 })
put('tree-shade-b', 1200, LAND_BASE, { layer: 'back', s: 0.68 })
put('fg-plant-coastal-01', 60, 880, { layer: 'front' })
put('fg-rocks-01', 560, 860, { layer: 'front' })

// Area 2 — Hybrid aman: tanah bawah menerus, jalur atas opsional melewati duri.
// Permukaan atas 310 px di atas tanah; akar pulau menyisakan ±203 px untuk berjalan.
put('tree-coconut-b', 1715, LAND_BASE, { layer: 'back', s: 0.65 })
walk('trail-island', 1810, { y: 290, s: 0.85 })

// Area 3 — Bukit: kenaikan 60 px, pulau tanah berakar terpisah (tanpa jembatan akar menyamping).
ground('trail-grass', 2250, 2450, { y: 540, fill: false })
ground('trail-grass', 2450, 2860, { y: 480, fill: false })
// Penyeberangan wajib: lembah kosong x2860–3210, tali pada kedua tepinya.
// Pulau menyentuh bibir bukit hanya 20 px; tidak menumpuk di atas jalur bawah.
walk('trail-island-flower', 2840, { y: 280, s: 0.85 })
walk('trail-island', 3120, { y: 280, s: 0.65 })
ground('trail-grass', 3210, 3500, { y: 480, fill: false })
ground('trail-grass', 3500, 3840, { y: 540, fill: false }) // pijakan rendah tetap menggantung
put('tree-shade-b', 3430, LAND_BASE - 120, { layer: 'back', s: 0.65 })

// Jeda sebelum pasar: jalan tanah rumput menerus (tanpa rintangan/lapak) dari kaki bukit.
// Ujung kanan masuk ke belakang pasir (tanpa cap) agar sambungan tidak berlubang atau memotong daun.
ground('trail-grass', 3840, 4740, { capRight: false })
put('tree-coconut-b', 4010, LAND_BASE, { layer: 'back', s: 0.65 })
put('tree-shade-b', 4320, LAND_BASE, { layer: 'back', s: 0.65 })

// Area 4 — Pasar tetap di daratan. Dermaga baru dimulai sesudah batas pasar x=5600.
ground('trail-sand', 4540, 5630)
// Ujung hutan daratan dipotong tegas (tanpa gradasi ke laut); garis potongnya ditutup pohon
// rindang dan semak pantai di depannya.
put('tree-shade-a', COAST_START + 40, LAND_BASE, { layer: 'back', s: 0.72 })
put('plant-pandan', COAST_START + 75, LAND_BASE + 6, { layer: 'back', s: 0.9 })
put('bush-a', COAST_START + 20, LAND_BASE + 8, { layer: 'back' })
put('stall-thatch', 4730, LAND_BASE, { layer: 'back', s: 0.72 })
put('stall-large', 5110, LAND_BASE, { layer: 'back', s: 0.68 })
put('stall-canopy', 5460, LAND_BASE, { layer: 'back', s: 0.7 })
put('fish-table', 4720, 606, { s: 0.65 })
put('fish-basket-blue', 5060, 606, { s: 0.8 })
put('fish-basket-red', 5160, 606, { s: 0.8 })
put('crate-stack', 5310, 604, { s: 0.65 })
put('table-baskets', 5480, 606, { s: 0.65 })

// Area 5 — Dermaga Nelayan: papan kayu, perahu dan tempat membantu nelayan.
run('dock-long', 5600, 6940)
put('boat-row', 5750, 548, { layer: 'back', s: 0.6 })
put('hut-fisher', 6050, DECK_BASE, { layer: 'back' })
put('boat-fishing', 6460, 552, { layer: 'back', s: 0.6 })
put('hut-fisher', 6820, DECK_BASE, { layer: 'back', flip: true, s: 0.92 })
// Urutan dari pasar: nelayan pemberi tugas di pintu masuk dermaga (x 5630–5680) dengan rak
// jaringnya di kanan, sebelum tangga rumah panggung (5840); perlengkapan nelayan di tengah;
// buruh dan peti di ujung dermaga, dilewati Malin dalam perjalanan ke kapten di pelabuhan.
put('net-stand', 5760, 606)
put('drying-rack', 6200, 604)
put('barrels', 6330, 604)
put('fish-traps', 6440, 604)
put('floats', 6525, 604)
put('rope-coil', 6600, 604)
put('crates', 6690, 604)
put('oars', 6975, 606)
put('fg-pier-post-near', 6140, 905, { layer: 'front' })

// Area 6 — Pelabuhan kapal dagang.
walk('dock-long', 7000)
walk('dock-rope', 7740)
walk('dock-short', 8070)
walk('dock-long', 8440)
put('boat-fishing', 7180, 552, { layer: 'back', flip: true, s: 0.6 })
// Laut antara perahu nelayan dan kapal dagang: perahu kecil makin jauh makin kecil dan tinggi.
put('boat-fishing', 7480, 486, { layer: 'back', s: 0.26, bob: 1.5 })
put('boat-canoe', 7600, 512, { layer: 'back', s: 0.38, flip: true, bob: 2 })
put('boat-row', 7760, 548, { layer: 'back', s: 0.5, bob: 3 })
// Kapal dagang bersandar dengan dek (y≈540) lebih tinggi dari dermaga. Titian dari x≈7680 naik ke
// dek dan palka di x 8250 dipasang ShipDeck.js; tinggi dek di sana harus sama dengan gambar ini.
put('ship-sail', 8220, 632, { layer: 'back' })
put('sacks', 7230, 604) // tumpukan karung muatan (Chapter1Story SACK_PILE_X)
put('anchor', 6905, 604)
// Jalur angkut karung dari tumpukan ke kaki titian.
put('barrels', 7400, 604)
put('rope-coil', 7470, 604)
put('crate-stack', 7560, 604, { s: 0.8 })
// Dermaga di bawah dek sengaja kosong: benda di sana menutupi kaki Malin saat berdiri di dek.
// Ujung dermaga sesudah kapal: tiang tambat buritan, perahu-perahu kecil di air, karang di laut.
put('island-rock', 8700, 478, { layer: 'far', s: 0.7 })
put('boat-canoe', 8800, 520, { layer: 'back', s: 0.45, bob: 2 })
put('boat-row', 8700, 552, { layer: 'back', s: 0.62, flip: true, bob: 3 })
put('pier-post-rope', 8540, 606, { s: 0.75 })
put('obstacle-net-pile', 8600, 606, { s: 0.7 })
put('buoys', 8665, 604)
put('fish-traps', 8735, 604, { s: 0.85 })
put('crates', 8800, 604)
put('flag', 8865, 604)
put('fg-pier-post-near', 7520, 910, { layer: 'front' })
put('fg-pier-post-near', 8640, 910, { layer: 'front' })

// top/bottom = batas pijakan saat memanjat. Gambar boleh menggantung lebih panjang.
export const CLIMBABLE_ROPES = [
  { id: 'akar-jalan', x: 1900, top: 284, bottom: 600, visualBottom: 606, piece: 'trail-vine-leaf' },
  { id: 'akar-bukit', x: 2855, top: 274, bottom: 480, visualBottom: 486, piece: 'trail-vine' },
  { id: 'akar-seberang', x: 3260, top: 274, bottom: 480, visualBottom: 486, piece: 'trail-vine-leaf' },
]
for (const rope of CLIMBABLE_ROPES) {
  put(rope.piece, rope.x, rope.visualBottom, {
    displayHeight: rope.visualBottom - rope.top, layer: 'prop',
    // Tertiup angin; titik panjat (rope.x) tetap, dan tali menenang saat sedang dipanjat.
    sway: { anchor: 'top', amp: 11, speed: 1.5, ropeId: rope.id },
  })
}

// Duri statis: cukup disentuh untuk kembali ke pijakan aman; nyawa berkurang melalui LevelOneScene.respawn().
export const TRAIL_HAZARDS = [
  { x: 1120, y: FLOOR_Y, width: 78, height: 27 },
  { x: 2145, y: FLOOR_Y, width: 78, height: 27 },
  { x: 2690, y: 480, width: 72, height: 27 },
]
for (const hazard of TRAIL_HAZARDS) {
  put('trail-thorns', hazard.x, hazard.y + 2, { sway: { anchor: 'bottom', amp: 6, speed: 2.6, breathe: 0.11 } })
}

// Tanaman penembak biji, dapat diinjak 3 kali (SeedShooter.js). face = arah tembak,
// range = jarak terbang biji, sight = jarak mulai mengumpulkan energi (pelari ikut tertembak).
export const SEED_SHOOTERS = [
  { x: 1480, y: FLOOR_Y, face: -1, range: 310, sight: 460 }, // awal Jalan Kampung
  // Anak tangga pertama bukit: biji melengkung turun (drop) ke jalan bawah agar bisa dilompati.
  // near besar: tidak menembak bila Malin sudah dekat duri x2145, supaya keduanya bisa dilewati satu lompatan.
  { x: 2343, y: 540, face: -1, range: 380, sight: 640, near: 400, drop: 60, dropFrom: 60 },
  { x: 3770, y: 540, face: -1, range: 260, sight: 450 }, // anak tangga terakhir bukit
  { x: 4400, y: FLOOR_Y, face: -1, range: 370, sight: 520 }, // jalan rumput sebelum pasar
]

// Checkpoint hanya aktif setelah Malin benar-benar mencapai lantai pada ketinggian ini.
export const TRAIL_CHECKPOINTS = [
  { x: 700, y: 600 }, { x: 1750, y: 600 }, { x: 2520, y: 480 },
  { x: 3360, y: 480 }, { x: 3950, y: 600 }, { x: 4700, y: 600 }, { x: 6000, y: 600 }, { x: 7200, y: 600 },
]

export const PLACEMENTS = placements
export const RUNS = runs
export const GROUNDS = grounds
