import AmbientNpc from './AmbientNpc'
import { EventBus } from '../EventBus'
import { motherAsset, npcAssets } from '../npcAssets'
import { preloadAsset } from '../preloadAsset'

// Warga mengikuti urutan baru: rumah → jalan/bukit → pasar → dermaga → pelabuhan.
// Ibu tetap di x610 agar cinematic menyambung; NPC lain berdiri pada lantai dasar y600.
export const FLOOR_Y = 600

export const LEVEL_ONE_NPCS = [
  // Ibu: NPC cerita di ujung jalan setapak rumah, menghadap Malin. Tidak berpatroli.
  { id: 'ibu', asset: motherAsset, x: 610, height: 128, minX: 610, maxX: 610, face: 1, walkChance: 0, actionChance: 0.15, idle: [4, 8] },
  // Nelayan pemberi tugas (Bagian 2): pintu masuk dermaga, di kiri rak jaringnya; NPC pertama yang ditemui.
  { id: 'nelayan', asset: npcAssets.nelayan, x: 5655, height: 138, minX: 5630, maxX: 5680, face: -1, walkChance: 0.3, actionChance: 0.4, walkDistance: [20, 40], speed: 48, actionHold: [0.5, 1.5] },
  // Buruh: ujung dermaga, dilewati dalam perjalanan ke kapten; mengangkat peti di titik kerjanya.
  { id: 'buruh', asset: npcAssets.buruh, x: 6780, height: 134, minX: 6765, maxX: 6830, face: 1, walkChance: 0.4, actionChance: 0.4, walkDistance: [30, 60], speed: 42, actionHold: [1, 2], crate: { spotX: 6780 } },
  // Anak desa: berjalan santai di jalan kampung, sesekali menunjuk.
  { id: 'anak', asset: npcAssets.anak, x: 1760, height: 100, minX: 1710, maxX: 1790, face: -1, walkChance: 0.6, actionChance: 0.2, idle: [1.5, 4], walkDistance: [50, 150], speed: 60 },
  // Kapten kapal dagang: awal pelabuhan, di kiri tumpukan karung dan titian; pemberi tugas muat karung.
  { id: 'kapten', asset: npcAssets.kapten, x: 7130, height: 140, minX: 7110, maxX: 7155, face: -1, walkChance: 0.15, actionChance: 0.15, idle: [3, 6], walkDistance: [20, 50], speed: 35, actionHold: [1, 2] },
  // Penjual ikan: di depan lapak pasar, kebanyakan diam/menawarkan ikan.
  { id: 'penjual', asset: npcAssets.penjual, x: 4860, height: 128, minX: 4820, maxX: 4980, face: -1, walkChance: 0.2, actionChance: 0.45, walkDistance: [20, 50], speed: 32, actionHold: [1, 2.5] },
]

// Sheet NPC dimuat setelah scene siap dan tidak memblokir gameplay: bila gagal dimuat, NPC itu
// dilewati (Ibu memakai gambar statis) dan error dicatat di konsol, bukan layar error game.
export function spawnLevelOneNpcs(scene) {
  const npcs = []
  let active = true
  const load = scene.load
  const assets = [...new Set(LEVEL_ONE_NPCS.map((npc) => npc.asset))]
  const failed = new Set()

  const onError = (file) => {
    failed.add(file.key)
    console.error(`NPC gagal dimuat: ${file.key} (${file.url})`)
    if (file.key === motherAsset.key) preloadAsset(scene, motherAsset.fallback.key, motherAsset.fallback.url)
  }

  const spawn = () => {
    load.off('loaderror', onError)
    if (!active) return
    for (const npc of LEVEL_ONE_NPCS) {
      const { asset } = npc
      if (!failed.has(asset.key) && scene.textures.exists(asset.key)) {
        // Tanpa fade: Ibu dan warga melanjutkan posisi yang sama dengan akhir intro.
        npcs.push(new AmbientNpc(scene, { ...npc, y: FLOOR_Y, seed: npc.id }))
      } else if (npc.id === 'ibu' && scene.textures.exists(motherAsset.fallback.key)) {
        const image = scene.add.image(npc.x, FLOOR_Y, motherAsset.fallback.key).setOrigin(0.5, 1).setDepth(0.5)
        image.setScale(npc.height / image.height)
        npcs.push({ destroy: () => image.destroy() })
      }
    }
    // PhaserGame menunggu sinyal ini sebelum melepas cinematic (Ibu sudah ada di frame).
    EventBus.emit('npcs-ready')
  }

  load.on('loaderror', onError)
  for (const asset of assets) {
    if (!scene.textures.exists(asset.key)) {
      preloadAsset(scene, asset.key, asset.url, { frameWidth: asset.frameWidth, frameHeight: asset.frameHeight })
    }
  }
  load.once('complete', spawn)
  load.start()

  const destroy = () => {
    active = false
    load.off('loaderror', onError)
    load.off('complete', spawn)
    npcs.splice(0).forEach((npc) => npc.destroy())
  }
  scene.events.once('shutdown', destroy)
  return { npcs, destroy }
}
