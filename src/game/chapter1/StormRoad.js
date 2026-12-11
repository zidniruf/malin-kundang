import { preloadAsset } from '../preloadAsset'
import { WORLD_DEPTH } from './world'

const ASSETS = ['mud', 'debris', 'fallen-tree'].map((id) => ({
  id, key: `c1-storm-${id}`, url: `${import.meta.env.BASE_URL}assets/chapter-1/storm/${id}.webp`,
}))

export const MUD_PATCHES = [
  { x: 1580, y: 600, width: 130 }, // setelah penembak, sebelum area jalan Anak Desa
  { x: 3570, y: 540, width: 110 }, // jauh dari caping dan tanaman penembak
  { x: 4540, y: 600, width: 120 }, // jeda sebelum lapak pasar
]
const TREES = [
  // Segmen kosong setelah duri pertama, bukan di depan rumah/tikar.
  { x: 1300, y: 600, width: 180, bodyWidth: 110, bodyHeight: 18, offsetY: 0 },
  // Jeda antara kelapa x4010 dan pohon rindang x4320, jauh dari checkpoint x3950.
  { x: 4190, y: 600, width: 180, bodyWidth: 110, bodyHeight: 18, offsetY: 0 },
]
const DEBRIS = [
  { x: 2015, y: 600, width: 95 }, // tidak bertumpuk dengan batang pertama
  { x: 2590, y: 480, width: 85 },
  { x: 3335, y: 480, width: 70 },
  { x: 3670, y: 540, width: 65 },
  { x: 3930, y: 600, width: 70 },
]

export function preloadStormRoad(scene) {
  for (const { key, url } of ASSETS) preloadAsset(scene, key, url)
}

// One-time activation also handles the dev entry ?bagian=pagi.
export default class StormRoad {
  constructor(scene, player, progress) {
    this.scene = scene
    this.player = player
    this.progress = progress
    this.active = false
    this.update()
  }

  image(id, spot, depth) {
    const asset = ASSETS.find((entry) => entry.id === id)
    const image = this.scene.add.image(spot.x, spot.y + (spot.offsetY ?? 5), asset.key)
      .setOrigin(0.5, 1).setDepth(depth)
    image.setScale(spot.width / image.width)
    return image
  }

  update() {
    if (this.active || !this.progress.get('stormNightPassed')) return
    this.active = true
    for (const spot of MUD_PATCHES) this.image('mud', spot, WORLD_DEPTH.prop)
    for (const spot of DEBRIS) this.image('debris', spot, WORLD_DEPTH.prop + 0.01)
    const obstacles = this.scene.physics.add.staticGroup()
    for (const spot of TREES) {
      this.image('fallen-tree', spot, WORLD_DEPTH.prop + 0.02)
      // Solid trunk only: foliage is decorative. Malin can land on the trunk.
      const trunk = this.scene.add.zone(spot.x - 15, spot.y - spot.bodyHeight / 2, spot.bodyWidth, spot.bodyHeight)
      obstacles.add(trunk)
    }
    this.scene.physics.add.collider(this.player, obstacles, undefined, () => !this.scene.ropeClimber?.rope)
  }

  speedMultiplier() {
    if (!this.active) return 1
    const { body } = this.player
    const inMud = MUD_PATCHES.some((spot) =>
      body.right > spot.x - spot.width / 2 && body.left < spot.x + spot.width / 2
      && Math.abs(body.bottom - spot.y) < 8
      && (body.blocked.down || body.touching.down))
    return inMud ? 0.55 : 1
  }
}
