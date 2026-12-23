const base = `${import.meta.env.BASE_URL}assets/chapter-2/`

// Babak C (naik kelas): ilustrasi cinematic dan adegan godaan. Dimuat saat dibutuhkan (lihat ChapterTwoScene.loadBabakC).
export const BABAK_C_ASSETS = [
  'cin-c0-years', 'cin-c1-warehouse', 'cin-c2-lead', 'cin-c3-wedding', 'cin-c4-ownship',
  'cin-c5-shawl', 'cin-c5-kept', 'cin-c5-stored', 'cin-c5-hidden',
  'cin-c6-origin', 'cin-c6-honest', 'cin-c6-lie', 'cin-c7-letter', 'cin-c7-sent', 'cin-c7-delayed', 'cin-c8-sail-home',
]
// Chapter 3 (kembali ke kampung): ilustrasi cinematic. Panel pembuka memakai `cin-c8-sail-home` dari Babak C.
export const CHAPTER_THREE_ASSETS = [
  'cin-d1-deck', 'cin-d2-captain-shawl', 'cin-d2-captain-noshawl', 'cin-d3-coast', 'cin-d4-landing',
  'cin-d5-villagers', 'cin-d6-mother-comes', 'cin-d7-meet-kept', 'cin-d7-meet-stored', 'cin-d7-meet-hidden',
  'cin-d8-step', 'cin-d8-cold', 'cin-d9-deny', 'cin-d10-prayer', 'cin-d11-storm', 'cin-d12-wreck', 'cin-d13-turning', 'cin-d14-stone',
]
// Dipakai layar hasil (React), bukan Phaser.
export const BABAK_C_UI = ['result-bg-ch2', 'result-bg-final', 'icon-shawl-kept', 'icon-shawl-stored', 'icon-shawl-hidden']

// Loaded only when the Chapter 2 opening is visited.
export const CHAPTER_TWO_ASSETS = Object.fromEntries([
  'success', 'sail-sea', 'rock-0', 'rock-1', 'rock-2', 'fx-splash', 'h-kapal-depan', 'h-layar', 'h-roda', 'fx-ombak-0', 'fx-ombak-1', 'fx-ombak-2', 'fx-riak-kiri', 'fx-riak-kanan', 'h-tangan-kiri-tangan', 'h-tangan-kiri-lengan', 'h-tangan-kanan-tangan', 'h-tangan-kanan-lengan',
  'cin-leave-village', 'cin-leave-village-bg', 'cin-leave-ship', 'cin-deck-shawl', 'cin-arrive-port', 'cin-disembark', 'pov-stall-bg', 'pov-stall-meja', 'pov-stall-tangan', 'fx-sinar', 'fx-flare', 'ship-wake', 'fx-buih', 'fx-ombak-depan', 'fx-percik-haluan', 'fx-asap', 'fx-ikan-lompat', 'pov-lapak-t2', 'pov-lapak-t3', 'pov-camar', 'pov-kucing', 'pov-g-ibu-masuk', 'pov-g-ibu-bicara', 'pov-g-ibu-pergi', 'pov-g-pelaut-masuk', 'pov-g-pelaut-bicara', 'pov-g-pelaut-pergi', 'pov-g-licik-masuk', 'pov-g-licik-bicara', 'pov-g-licik-pergi', 'pov-g-anak-masuk', 'pov-g-anak-bicara', 'pov-g-anak-pergi', 'pov-g-perahu-masuk', 'pov-g-perahu-bicara', 'pov-g-perahu-pergi',
  ...BABAK_C_ASSETS, ...CHAPTER_THREE_ASSETS, ...BABAK_C_UI,
].map((name) => [name, `${base}${name}.webp`]))

// Pembagian unduhan latar belakang: Chapter 2 diunduh saat Chapter 1 dimainkan, Chapter 3 saat Chapter 2 dimainkan.
const CHAPTER_THREE_ONLY = new Set([...CHAPTER_THREE_ASSETS, 'result-bg-final'])
export const CHAPTER_TWO_PREFETCH = Object.keys(CHAPTER_TWO_ASSETS).filter((name) => !CHAPTER_THREE_ONLY.has(name))
export const CHAPTER_THREE_PREFETCH = [...CHAPTER_THREE_ONLY]
