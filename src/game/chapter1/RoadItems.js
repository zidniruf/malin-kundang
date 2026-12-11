import { preloadAsset } from '../preloadAsset'
import { STORY_ITEMS } from './items'
import { notify } from './virtue'

// Item di jalan pagi sesudah badai (PRD §5.5): koin di jalur atas dan tempat tersembunyi, serta
// barang warga yang tercecer. Diambil dengan menyentuhnya; yang sudah diambil tidak muncul lagi
// (`collectedItems`), termasuk sesudah kembali ke checkpoint.
export const BAG_SLOTS = 6

// y = sisi bawah item, bukan lantai. Hadiah digantung di jalur panjat/lompatan;
// tinggi relatif pijakan 160–200 px, di atas kepala Malin saat hanya berjalan.
export const ROAD_ITEMS = [
  { id: 'koin-jalan-atas', item: 'koin', x: 1900, y: 380 }, // panjat tali pertama
  { id: 'bakul-jalan', item: 'bakul', x: 2000, y: 115 }, // panjat, lalu lompat dari pulau y290
  { id: 'koin-bukit-1', item: 'koin', x: 2960, y: 100 }, // lompat di pulau kiri y280
  { id: 'koin-bukit-2', item: 'koin', x: 3260, y: 320 }, // tali seberang, di atas pijakan y480
  { id: 'koin-celah', item: 'koin', x: 3090, y: 135 }, // busur lompat antar pulau y280, bebas dari tajuk pohon/HUD
  { id: 'caping-bukit', item: 'caping', x: 3220, y: 100 }, // naik tali seberang, lompat di pulau y280
  { id: 'koin-pasar', item: 'koin', x: 4190, y: 390 }, // hadiah lompat di atas tengah batang tumbang
]
const SCALE = { koin: 0.4, bakul: 0.5, caping: 0.55 }
const PICKUP_MARGIN = 6

export function preloadRoadItems(scene) {
  for (const id of new Set(ROAD_ITEMS.map((spot) => spot.item))) {
    preloadAsset(scene, STORY_ITEMS[id].key, STORY_ITEMS[id].url)
  }
}

// Isi tas untuk HUD: item cerita (satu slot per id) + koin sebagai satu slot berjumlah.
export function bagSlots(state) {
  const slots = (state.inventory ?? []).map((id) => ({ id, ...STORY_ITEMS[id], count: 1 }))
  if (state.coins > 0) slots.unshift({ id: 'koin', ...STORY_ITEMS.koin, count: state.coins })
  return slots.slice(0, BAG_SLOTS)
}

export default class RoadItems {
  constructor(scene, player, progress, depth) {
    this.scene = scene
    this.player = player
    this.progress = progress
    this.depth = depth
    this.spots = []
  }

  show() {
    if (this.spots.length > 0) return
    const taken = this.progress.state.collectedItems ?? []
    for (const spot of ROAD_ITEMS) {
      const asset = STORY_ITEMS[spot.item]
      if (taken.includes(spot.id) || !this.scene.textures.exists(asset.key)) continue
      const image = this.scene.add.image(spot.x, spot.y + 2, asset.key)
        .setOrigin(0.5, 1).setScale(SCALE[spot.item] ?? asset.scale).setDepth(this.depth)
      // Koin berkilau; barang warga menggantung di jalur atas sesudah badai.
      if (spot.item === 'koin') {
        this.scene.tweens.add({ targets: image, y: image.y - 6, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.InOut' })
      }
      this.spots.push({ spot, image })
    }
  }

  bagFull(item) {
    const { inventory = [], coins = 0 } = this.progress.state
    if (item === 'koin' && coins > 0) return false
    return inventory.length + (coins > 0 ? 1 : 0) >= BAG_SLOTS
  }

  update() {
    const { body } = this.player
    for (const entry of this.spots) {
      if (entry.taken) continue
      const { spot, image } = entry
      // Harus menyentuh gambar, agar hadiah di atas kepala perlu lompat/panjat.
      const halfWidth = image.displayWidth / 2
      if (image.x + halfWidth < body.left - PICKUP_MARGIN || image.x - halfWidth > body.right + PICKUP_MARGIN) continue
      if (image.y < body.top - PICKUP_MARGIN || image.y - image.displayHeight > body.bottom + PICKUP_MARGIN) continue
      if (this.bagFull(spot.item)) continue
      entry.taken = true
      this.collect(spot)
      this.scene.tweens.add({
        targets: image, y: body.top, alpha: 0, scale: image.scale * 0.6, duration: 320, ease: 'Quad.In',
        onComplete: () => image.destroy(),
      })
    }
  }

  collect(spot) {
    const { state } = this.progress
    const collectedItems = [...(state.collectedItems ?? []), spot.id]
    const asset = STORY_ITEMS[spot.item]
    if (spot.item === 'koin') {
      this.progress.set({ collectedItems, coins: (state.coins ?? 0) + 1 })
      notify('+1 Koin', asset.url)
      return
    }
    this.progress.set({ collectedItems, inventory: [...(state.inventory ?? []), spot.item] })
    notify(`${asset.label} masuk ke tas`, asset.url)
  }

  destroy() {
    for (const { image } of this.spots) image.destroy()
    this.spots = []
  }
}
