import { EventBus } from '../EventBus'
import { VIRTUE_RULES } from './virtue'

export const MAX_HEALTH = 6

// Progres Chapter 1 (PRD_Chapter1 §10.1). Satu-satunya sumber progres cerita: misi membaca dan
// menulis lewat Chapter1Progress, lalu React menerima salinannya lewat event `chapter1-state`.
// `inventory` dan `virtue` nantinya dibawa ke Chapter 2 dan 3.
export function createChapter1State() {
  return {
    // Bagian 1 — antar ikan
    motherTalked: false,
    fishBasketCollected: false,
    fishDeliveryCompleted: false,

    // Bagian 2–3 — nelayan dan tawaran merantau
    fishermanTalked: false,
    floatsCollected: 0,
    netRepaired: false,
    fishermanQuestCompleted: false,
    merchantOpportunityDiscovered: false,

    // Pelabuhan — kapten menguji Malin: muat 3 karung ke kapal
    captainTalked: false,
    sacksLoaded: 0,
    captainQuestCompleted: false,

    // Bagian 4 — rumah (cinematic)
    motherPermissionGranted: false,
    promiseMade: false,
    stormNightPassed: false, // cinematic malam badai selesai, pagi hari kedua

    // Bagian 5–6 — keberangkatan
    inventory: [], // id STORY_ITEMS di tas (maks. 6 slot); koin satu slot dengan jumlah `coins`
    coins: 0,
    collectedItems: [], // id titik item di jalan yang sudah diambil (tidak muncul lagi)
    returnedItems: [],
    departureRouteCompleted: false,
    fishProvisionReceived: false,
    fishermanFarewellDone: false,

    // Bagian 7
    chapter1Completed: false,

    health: MAX_HEALTH,

    // Skor (Langkah 2)
    virtue: { bakti: 0, peduli: 0, jujur: 0, rendahHati: 0 },
    virtueAwarded: [], // aturan virtue.js yang sudah diberikan (masing-masing sekali)
  }
}

// Titik mulai tiap bagian: state yang dianggap sudah selesai dan posisi Malin.
// Bagian baru ditambahkan bersama fiturnya (rumah, pagi, pasar, pelabuhan).
export const SECTIONS = {
  'antar-ikan': {
    label: 'Bagian 1 — Antar ikan',
    state: {},
    spawn: { x: 700, y: 600, face: -1 }, // = PLAYER_START_X, menyambung akhir intro
  },
  nelayan: {
    label: 'Bagian 2 — Bantu nelayan',
    state: { motherTalked: true, fishBasketCollected: true, fishDeliveryCompleted: true },
    spawn: { x: 4700, y: 600, face: 1 },
  },
  pelabuhan: {
    label: 'Bagian 3 — Membantu di pelabuhan',
    state: {
      motherTalked: true, fishBasketCollected: true, fishDeliveryCompleted: true,
      fishermanTalked: true, floatsCollected: 3, netRepaired: true,
      fishermanQuestCompleted: true, merchantOpportunityDiscovered: true,
    },
    spawn: { x: 6930, y: 600, face: 1 },
  },
  pulang: {
    label: 'Bagian 4 — Pulang dan meminta izin (cinematic)',
    state: {
      motherTalked: true, fishBasketCollected: true, fishDeliveryCompleted: true,
      fishermanTalked: true, floatsCollected: 3, netRepaired: true,
      fishermanQuestCompleted: true, merchantOpportunityDiscovered: true,
      captainTalked: true, sacksLoaded: 3, captainQuestCompleted: true,
    },
    spawn: { x: 7210, y: 600, face: -1 },
  },
  pagi: {
    label: 'Bagian 5 — Berangkat melewati jalan rusak',
    state: {
      motherTalked: true, fishBasketCollected: true, fishDeliveryCompleted: true,
      fishermanTalked: true, floatsCollected: 3, netRepaired: true,
      fishermanQuestCompleted: true, merchantOpportunityDiscovered: true,
      captainTalked: true, sacksLoaded: 3, captainQuestCompleted: true,
      motherPermissionGranted: true, promiseMade: true, stormNightPassed: true,
      inventory: ['selendang'],
    },
    spawn: { x: 705, y: 600, face: 1 },
  },
}

export const DEFAULT_SECTION = 'antar-ikan'

// Fallback untuk simpanan lama/dev yang belum menyimpan kondisi awal hari kedua.
function dayTwoStartState(state) {
  const virtue = { ...state.virtue }
  const dayTwoAwards = ['kembaliCaping', 'kembaliBakul', 'terimaKasihPedagang']
  for (const id of dayTwoAwards) {
    if (!state.virtueAwarded.includes(id)) continue
    for (const [key, points] of Object.entries(VIRTUE_RULES[id].gains)) {
      virtue[key] = Math.max(0, virtue[key] - points)
    }
  }
  return {
    ...structuredClone(state),
    health: MAX_HEALTH,
    inventory: ['selendang'], coins: 0, collectedItems: [], returnedItems: [],
    departureRouteCompleted: false, fishProvisionReceived: false,
    fishermanFarewellDone: false, chapter1Completed: false,
    virtue, virtueAwarded: state.virtueAwarded.filter((id) => !dayTwoAwards.includes(id)),
  }
}

SECTIONS.pamit = {
  label: 'Bagian 6 — Pamit pedagang dan nelayan',
  state: { ...SECTIONS.pagi.state, inventory: ['selendang', 'caping'] },
  spawn: { x: 4760, y: 600, face: 1 },
}
SECTIONS['naik-kapal'] = {
  label: 'Bagian 7 — Berangkat bersama kapten',
  state: {
    ...SECTIONS.pagi.state, departureRouteCompleted: true, fishProvisionReceived: true,
    inventory: ['selendang', 'bekalIkan'],
  },
  spawn: { x: 7050, y: 600, face: 1 },
}

// Hanya mode dev (npm run dev): `?bagian=nelayan` langsung memulai bagian tersebut tanpa
// menu dan intro, supaya bagian akhir bisa diuji tanpa memainkan ulang dari awal.
export function readDevSection() {
  if (!import.meta.env.DEV || typeof window === 'undefined') return null
  const id = new URLSearchParams(window.location.search).get('bagian')
  if (!id) return null
  if (!SECTIONS[id]) {
    console.warn(`Bagian "${id}" tidak dikenal. Pilihan: ${Object.keys(SECTIONS).join(', ')}`)
    return null
  }
  return id
}

export default class Chapter1Progress {
  constructor(sectionId = DEFAULT_SECTION) {
    this.section = SECTIONS[sectionId] ?? SECTIONS[DEFAULT_SECTION]
    this.sectionId = SECTIONS[sectionId] ? sectionId : DEFAULT_SECTION
    this.state = { ...createChapter1State(), ...structuredClone(this.section.state) }
    this.dayStartState = this.state.stormNightPassed ? dayTwoStartState(this.state) : createChapter1State()
  }

  restore(state, dayStartState) {
    this.state = structuredClone(state)
    this.dayStartState = dayStartState
      ? structuredClone(dayStartState)
      : state.stormNightPassed ? dayTwoStartState(state) : createChapter1State()
  }

  get(key) {
    return this.state[key]
  }

  // Ubah sebagian state lalu kirim salinannya ke React. Nilai yang sama tidak dikirim ulang.
  set(patch) {
    const changed = Object.entries(patch).some(([key, value]) => this.state[key] !== value)
    if (!changed) return
    const newDay = !this.state.stormNightPassed && patch.stormNightPassed === true
    this.state = { ...this.state, ...patch }
    if (newDay) {
      this.state.health = MAX_HEALTH
      this.dayStartState = structuredClone(this.state)
    }
    this.emit()
  }

  emit() {
    EventBus.emit('chapter1-state', structuredClone(this.state))
  }
}
