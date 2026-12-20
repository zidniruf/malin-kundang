const base = `${import.meta.env.BASE_URL}assets/chapter-2/`

// Loaded only when the Chapter 2 opening is visited.
export const CHAPTER_TWO_ASSETS = Object.fromEntries([
  'deck', 'cabin', 'mast', 'helm', 'railing', 'ocean-calm',
  'sky-storm', 'ocean-storm', 'crew', 'harbor', 'success', 'sail-sea', 'rock-0', 'rock-1', 'rock-2', 'fx-splash', 'h-kapal-depan', 'h-layar', 'h-roda', 'fx-ombak-0', 'fx-ombak-1', 'fx-ombak-2', 'fx-riak-kiri', 'fx-riak-kanan', 'h-tangan-kiri-tangan', 'h-tangan-kiri-lengan', 'h-tangan-kanan-tangan', 'h-tangan-kanan-lengan',
  'cin-leave-village', 'cin-deck-shawl', 'cin-arrive-port', 'cin-disembark', 'stall-bg', 'stall-mat', 'ikan-ikat', 'keranjang-ikan', 'pov-stall-bg', 'pov-stall-meja', 'pov-stall-tangan', 'pov-lapak-t2', 'pov-lapak-t3', 'pov-camar', 'pov-kucing', 'pov-g-ibu-masuk', 'pov-g-ibu-bicara', 'pov-g-ibu-pergi', 'pov-g-pelaut-masuk', 'pov-g-pelaut-bicara', 'pov-g-pelaut-pergi', 'pov-g-licik-masuk', 'pov-g-licik-bicara', 'pov-g-licik-pergi', 'pov-g-anak-masuk', 'pov-g-anak-bicara', 'pov-g-anak-pergi', 'pov-g-perahu-masuk', 'pov-g-perahu-bicara', 'pov-g-perahu-pergi',
].map((name) => [name, `${base}${name}.webp`]))
