// Malin GAMEPLAY (tanpa bawaan di punggung). Dipakai LevelOneScene.
// Sheet 8×5, sel 280×280, dibangun oleh art-source/tools/build_malin_sheets.py: setiap frame
// dijangkar ulang (pusat kepala x=140, pijakan kaki y=264) sehingga cocok dengan PLAYER_SCALE (LevelOneScene) dan
// body collision 100×252 offset (90, 12) di LevelOneScene tanpa mengubah scene.
// Juga dipakai adegan keseharian di cinematic (OpeningVillageScene) agar Malin sebelum merantau
// sama dengan Chapter 1. Malin ber-buntalan (keberangkatan) ada di malinOpeningAssets.js.
export const malinAsset = {
  key: 'malin',
  url: `${import.meta.env.BASE_URL}assets/characters/malin/malin-gameplay-spritesheet.png`,
  frameWidth: 280,
  frameHeight: 280,
}

// Malin MEMANJAT tali: 8 frame 280×280 dari art-source/tools/build_malin_climb_sheet.py.
// Garis genggaman tali di x=140 (tengah sel). Frame dipilih RopeClimber dari jarak panjat,
// bukan dari timer, sehingga diam = berhenti dan turun = gerakan terbalik.
export const malinClimbAsset = {
  key: 'malin-climb',
  url: `${import.meta.env.BASE_URL}assets/characters/malin/malin-climb-spritesheet.png`,
  frameWidth: 280,
  frameHeight: 280,
  frameCount: 8,
}

// Malin MENGAMBIL keranjang ikan (Misi 1): 8 frame, diputar terbalik untuk menaruh.
// Dibangun art-source/tools/build_malin_carry_assets.py; tumit sama dengan frame idle.
export const malinPickupAsset = {
  key: 'malin-pickup',
  url: `${import.meta.env.BASE_URL}assets/characters/malin/malin-pickup-spritesheet.png`,
  frameWidth: 280,
  frameHeight: 280,
  basketX: 205, // tengah keranjang di lantai pada frame 0
}

// Keranjang di punggung: gambar terpisah di belakang Malin (posisi per frame: basketAnchors.json).
export const fishBasketAsset = {
  key: 'fish-basket-back',
  url: `${import.meta.env.BASE_URL}assets/characters/malin/fish-basket-back.png`,
  frameWidth: 128,
  frameHeight: 128, // 5 frame kemiringan, titik tempel di tengah sel
}

// Karung dagangan di punggung (muat karung di pelabuhan): format dan anchor sama dengan keranjang.
export const sackBackAsset = {
  key: 'sack-back',
  url: `${import.meta.env.BASE_URL}assets/characters/malin/sack-back.png`,
  frameWidth: 128,
  frameHeight: 128,
}

const range = (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i)

// Nama `malin-idle`, `malin-walk`, `malin-jump` dipakai LevelOneScene; jangan diganti.
// `run`, `crouch`, dan `talk` sudah terdaftar untuk fitur gameplay berikutnya.
export const malinAnimations = [
  { key: 'malin-idle', frames: range(0, 7), frameRate: 6, repeat: -1 },
  { key: 'malin-walk', frames: range(8, 15), frameRate: 11, repeat: -1 }, // langkah ±83 px per 4 frame pada 230 px/s: kaki tidak meluncur
  { key: 'malin-run', frames: range(16, 23), frameRate: 13, repeat: -1 },
  // Pose naik (frame 26); pose di udara berikutnya dipilih LevelOneScene dari kecepatan vertikal.
  { key: 'malin-jump', frames: [26], frameRate: 10, repeat: 0 },
  { key: 'malin-crouch', frames: range(32, 35), frameRate: 8, repeat: 0 },
  { key: 'malin-talk', frames: range(36, 39), frameRate: 6, repeat: -1 },
]
