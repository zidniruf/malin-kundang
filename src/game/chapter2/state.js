import { createChapter1State, MAX_HEALTH } from '../chapter1/chapter1State'
import { VIRTUE_MAX } from '../chapter1/virtue'

// 'storm', 'settling', 'cleanup' hanya dikenali agar simpanan lama tetap terbaca (dipetakan ke 'aftermath').
export const CHAPTER_TWO_STAGES = ['intro', 'crew', 'sail', 'aftermath', 'storm', 'settling', 'cleanup', 'arrival', 'work', 'trade', 'landing', 'sell', 'years', 'shawl', 'origin', 'letter', 'closing', 'complete', 'c3sail', 'c3beach', 'c3curse', 'c3done']
export const STAGE_LABELS = { intro: 'Meninggalkan kampung', crew: 'Di atas kapal', sail: 'Mengemudikan kapal', aftermath: 'Badai berlalu', storm: 'Mengemudikan kapal', settling: 'Badai berlalu', cleanup: 'Badai berlalu', arrival: 'Tiba di perantauan', work: 'Bekerja di pelabuhan', trade: 'Belajar berdagang', landing: 'Tiba di perantauan', sell: 'Berjualan ikan asin', years: 'Tahun-tahun berlalu', shawl: 'Selendang Ibu', origin: 'Anak orang mana?', letter: 'Surat untuk Ibu', closing: 'Layar terpasang', c3sail: 'Pelayaran pulang', c3beach: 'Kembali ke kampung', c3curse: 'Kutukan', c3done: 'Batu Malin Kundang', complete: 'Keberhasilan pertama' }
export const SAIL_DURATION = 40000 // lama tantangan mengemudi (ms); disimpan di `stormElapsed`
export const ORDERS = [
  { id: 'cloth', label: 'Kain', customer: 'Pembeli Kain', x: 1100, color: 0xbc534b },
  { id: 'spice', label: 'Rempah', customer: 'Pembeli Rempah', x: 1810, color: 0xc99839 },
  { id: 'pottery', label: 'Tembikar', customer: 'Pembeli Tembikar', x: 2530, color: 0x9f633f },
]
// Aturan poin Chapter 2 (alur baru, docs/alur-chapter2-3.md). Maksimum 70 poin: Peduli 30, Jujur 10, Bakti 20, Rendah Hati 10.
const CURRENT_RULES = {
  crewFirst: { peduli: 10 }, // Babak A: menolong awak lebih dulu
  shareFood: { peduli: 10 }, // Babak B: memberi ikan pada anak lapar
  honesty: { jujur: 10 }, // Babak B: mengembalikan kelebihan bayar pelaut
  sendCoins: { bakti: 10 }, // Babak B: menitip koin untuk Ibu
  keepShawl: { bakti: 10 }, // Babak C: menjaga selendang
  honestOrigin: { rendahHati: 10 }, // Babak C: jujur soal asal-usul
  sendLetter: { peduli: 10 }, // Babak C: mengirim surat
}
// Chapter 3 (kembali ke kampung): poin terpisah dari Chapter 2 supaya layar hasil Chapter 2 tetap 70.
const CHAPTER_THREE_RULES = {
  thankFisherman: { rendahHati: 10 }, // berterima kasih pada Pak Nelayan yang menjaga Ibu
  giveChild: { peduli: 10 }, // memberi koin pada anak desa
}
export const CHAPTER_THREE_GOALS = {
  thankFisherman: 'Berterima kasih pada Pak Nelayan yang menjaga Ibu',
  giveChild: 'Memberi koin pada anak desa dengan tersenyum',
}
// Hanya agar simpanan lama tetap valid; tidak dihitung ke poin maksimum.
const LEGACY_RULES = {
  provisions: { peduli: 10 }, cargo: { peduli: 10 }, work: { rendahHati: 5 }, remember: { bakti: 10 },
}
// Untuk ringkasan akhir: apa yang membuat bintang naik.
export const CHAPTER_TWO_GOALS = {
  crewFirst: 'Menolong awak kapal lebih dulu, baru bekal sendiri',
  shareFood: 'Berbagi ikan dengan anak yang kelaparan',
  honesty: 'Mengembalikan kelebihan bayar dari pelaut',
  sendCoins: 'Menitipkan koin dan salam untuk Ibu',
  keepShawl: 'Menjaga selendang Ibu di tengah kemewahan',
  honestOrigin: 'Mengakui asal-usul sebagai anak nelayan',
  sendLetter: 'Mengirim surat untuk Ibu tanpa menunda',
}
export const CHAPTER_TWO_RULES = { ...CURRENT_RULES, ...CHAPTER_THREE_RULES, ...LEGACY_RULES }
export const SHAWL_STATES = ['dijaga', 'disimpan', 'disembunyikan']
export const CHAPTER_TWO_POINTS = Object.values(CURRENT_RULES).flatMap(Object.values).reduce((a, b) => a + b, 0)
export const CHAPTER_THREE_POINTS = Object.values(CHAPTER_THREE_RULES).flatMap(Object.values).reduce((a, b) => a + b, 0)
export const TOTAL_VIRTUE_MAX = VIRTUE_MAX + CHAPTER_TWO_POINTS + CHAPTER_THREE_POINTS

export function createChapterTwoState(previous) {
  const state = structuredClone(previous ?? createChapter1State())
  return {
    ...state, chapter1Completed: true, health: MAX_HEALTH,
    chapter2: {
      stage: 'intro', sharedProvisions: false, securedCargo: [], deliveredOrders: [],
      stormElapsed: 0, carryingCargo: null,
      crewChoice: null, // 'crew' | 'own' setelah pilihan di ruang muatan
      shareChoice: null, // 'share' | 'eat' saat pengemis anak meminta bekal (Babak B)
      coinChoice: null, // 'send' | 'later' saat pelaut menawarkan titipan untuk Ibu (Babak B)
      shawl: 'dijaga', remember: 0, // penanda hati Malin (dipakai di Chapter 3)
      originChoice: null, // 'honest' | 'lie' (Babak C, jamuan)
      describeChoice: null, // 'warm' | 'cold' (Chapter 3, cerita tentang kampung)
      meetChoice: null, // 'call' | 'deny' (Chapter 3, pertemuan dengan Ibu)
      c3Start: null, // keadaan awal Chapter 3 (untuk mengulang)
      letterChoice: null, // 'send' | 'later' (Babak C, surat untuk Ibu)
      carryingOrder: null, honestyResolved: false, returnedChange: false,
      stock: 6, buyerIndex: 0, sellStarted: false, rentPaid: false, restocked: false, lapakLevel: 1, // Babak B (lapakLevel 1–3: lapak bertambah ramai): berjualan ikan asin
      awards: [], startingCoins: state.coins, startingInventory: structuredClone(state.inventory), startingVirtue: structuredClone(state.virtue),
    },
  }
}

export function validChapterTwoSave(save) {
  if (save?.version !== 1 || save.chapter !== 2 || !Number.isFinite(save.savedAt)
    || !save.state || !save.player || !Number.isFinite(save.player.x)
    || save.player.x < 70 || save.player.x > 2930 || save.player.y !== 600
    || ![-1, 1].includes(save.player.face)) return false
  const state = save.state
  const defaults = createChapter1State()
  for (const [key, value] of Object.entries(defaults)) {
    const stored = state[key]
    if (Array.isArray(value)) {
      if (!Array.isArray(stored) || stored.some(item => typeof item !== 'string')) return false
    } else if (key === 'virtue') {
      if (!stored || Object.keys(value).some(k => !Number.isFinite(stored[k]) || stored[k] < 0)) return false
    } else if (typeof stored !== typeof value || (typeof value === 'number' && (!Number.isFinite(stored) || stored < 0))) return false
  }
  if (!state.chapter1Completed || !Number.isInteger(state.health) || state.health < 1 || state.health > MAX_HEALTH || !Number.isInteger(state.coins)) return false
  const c = state.chapter2
  const uniqueSubset = (list, ids) => Array.isArray(list) && new Set(list).size === list.length && list.every(id => ids.includes(id))
  if (!c || !CHAPTER_TWO_STAGES.includes(c.stage)
    || !uniqueSubset(c.securedCargo, [0, 1, 2]) || !uniqueSubset(c.deliveredOrders, ORDERS.map(o => o.id))
    || !uniqueSubset(c.awards, Object.keys(CHAPTER_TWO_RULES))
    || !(c.carryingOrder === null || ORDERS.some(o => o.id === c.carryingOrder && !c.deliveredOrders.includes(o.id)))
    || ['sharedProvisions', 'honestyResolved', 'returnedChange'].some(k => typeof c[k] !== 'boolean')
    || !Number.isInteger(c.startingCoins) || c.startingCoins < 0
    || !c.startingVirtue || Object.keys(defaults.virtue).some(k => !Number.isFinite(c.startingVirtue[k]) || c.startingVirtue[k] < 0 || c.startingVirtue[k] > state.virtue[k])) return false
  // Optional fields keep older Chapter 2 saves readable.
  if (c.stormElapsed !== undefined && (!Number.isFinite(c.stormElapsed) || c.stormElapsed < 0 || c.stormElapsed > SAIL_DURATION)) return false
  if (c.shareChoice !== undefined && ![null, 'share', 'eat'].includes(c.shareChoice)) return false
  if (c.coinChoice !== undefined && ![null, 'send', 'later'].includes(c.coinChoice)) return false
  if (c.crewChoice !== undefined && ![null, 'crew', 'own'].includes(c.crewChoice)) return false
  if (c.originChoice !== undefined && ![null, 'honest', 'lie'].includes(c.originChoice)) return false
  if (c.letterChoice !== undefined && ![null, 'send', 'later'].includes(c.letterChoice)) return false
  if (c.describeChoice !== undefined && ![null, 'warm', 'cold'].includes(c.describeChoice)) return false
  if (c.meetChoice !== undefined && ![null, 'call', 'deny'].includes(c.meetChoice)) return false
  if (c.shawl !== undefined && !SHAWL_STATES.includes(c.shawl)) return false
  if (c.remember !== undefined && (!Number.isInteger(c.remember) || c.remember < 0 || c.remember > 3)) return false
  if (c.carryingCargo !== undefined && c.carryingCargo !== null
    && (c.stage !== 'work' || ![0, 1, 2].includes(c.carryingCargo) || c.securedCargo.includes(c.carryingCargo))) return false
  if (c.lapakLevel !== undefined && (!Number.isInteger(c.lapakLevel) || c.lapakLevel < 1 || c.lapakLevel > 3)) return false
  if (c.startingInventory !== undefined && (!Array.isArray(c.startingInventory) || c.startingInventory.some(item => typeof item !== 'string'))) return false
  if (c.stock !== undefined && (!Number.isInteger(c.stock) || c.stock < 0 || c.stock > 12)) return false
  if (c.buyerIndex !== undefined && (!Number.isInteger(c.buyerIndex) || c.buyerIndex < 0 || c.buyerIndex > 5)) return false
  if (c.stage === 'complete' && (!c.honestyResolved || !(c.coinChoice || c.awards.includes('remember')))) return false
  if (c.returnedChange && !c.honestyResolved) return false
  return true
}

// Direct entry for development only; never exposed in the production menu.
// `?chapter=2&tahap=landing|sail|sell` langsung memulai tahap tersebut (arrival/work/trade lama dipetakan ke sell).
export function readDevChapterTwoSave() {
  if (!import.meta.env.DEV || new URLSearchParams(window.location.search).get('chapter') !== '2') return null
  const previous = { ...createChapter1State(), inventory: ['selendang', 'bekalIkan'], coins: 0 }
  const state = createChapterTwoState(previous)
  const tahap = new URLSearchParams(window.location.search).get('tahap')
  if (['landing', 'sell', 'arrival', 'work', 'trade', 'sail', 'years', 'shawl', 'origin', 'letter', 'closing', 'c3sail', 'c3beach', 'c3curse'].includes(tahap)) state.chapter2.stage = ['landing', 'sail', 'years', 'shawl', 'origin', 'letter', 'closing', 'c3sail', 'c3beach', 'c3curse'].includes(tahap) ? tahap : 'sell'
  const lapak = Number(new URLSearchParams(window.location.search).get('lapak'))
  if ([2, 3].includes(lapak)) state.chapter2.lapakLevel = lapak
  return { version: 1, chapter: 2, savedAt: Date.now(), state, player: { x: 520, y: 600, face: 1 } }
}

// Bahan untuk mengulang Chapter 2 dari awal: keadaan akhir Chapter 1 (kebajikan, koin, tas) sebelum bermain.
export function chapterTwoRestartProgress(state) {
  const c = state.chapter2
  const inventory = c.startingInventory ?? Array.from(new Set([...state.inventory, 'bekalIkan']))
  return { ...state, virtue: structuredClone(c.startingVirtue), coins: c.startingCoins, inventory: structuredClone(inventory) }
}

// Bahan untuk memulai Chapter 3 dari keadaan akhir Chapter 2 (juga dipakai untuk mengulang Chapter 3).
// Keadaan awal Chapter 3 disimpan di `c3Start` agar "Ulangi Chapter 3" tidak menghitung ganda poinnya.
export function chapterThreeStartSave(state) {
  const next = structuredClone(state)
  const c = next.chapter2
  if (c.c3Start) {
    next.virtue = structuredClone(c.c3Start.virtue)
    next.coins = c.c3Start.coins
    next.inventory = structuredClone(c.c3Start.inventory)
    c.remember = c.c3Start.remember
    c.awards = c.awards.filter(id => !(id in CHAPTER_THREE_RULES))
  } else {
    c.c3Start = { virtue: structuredClone(next.virtue), coins: next.coins, inventory: structuredClone(next.inventory), remember: c.remember }
  }
  Object.assign(c, { stage: 'c3sail', describeChoice: null, meetChoice: null })
  return { version: 1, chapter: 2, savedAt: Date.now(), state: next, player: { x: 520, y: 600, face: 1 } }
}
