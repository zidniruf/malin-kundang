import { preloadAsset } from '../preloadAsset'
import cargo from './cargo.json'
import { WORLD_DEPTH } from './world'

// Kapal dagang di pelabuhan (misi kapten): titian dari dermaga ke dek, dek yang bisa dipijak, dan
// palka tempat karung dimasukkan. Gambar dari art-source/tools/build_chapter1_cargo.py.
//
// Arcade physics tidak punya bidang miring, jadi titian ditangani sendiri: selama Malin berada di
// rentang titian dan kakinya dekat garis pijakan (tidak sedang melompat naik), kakinya ditempelkan
// ke garis itu. Dari dermaga, Malin naik hanya lewat kaki titian; di bawah bagian titian yang
// tinggi ia tetap berjalan di dermaga.
const base = import.meta.env.BASE_URL
const DOCK_Y = 604 // dasar papan titian bertumpu di permukaan dermaga (lantai pijakan y=600)
export const DECK = { x0: 7555, x1: 8140, y: 540 } // gambar kapal 'ship-sail' di layout.js
const GANGWAY_TOP_X = 7600 // ujung atas garis pijakan titian, sudah di atas dek
export const HATCH = { x: 7900, y: DECK.y + 3, width: 150 }
const SNAP_ABOVE = 10 // px kaki di atas garis titian yang masih ditempelkan (menuruni titian, mendarat)
const SNAP_BELOW = 6 // px kaki di bawah garis saat mendarat dari lompatan
const HOLD = 24 // px dari garis yang masih ditahan bila frame sebelumnya sudah di titian
const FOOT_ZONE = 40 // px pertama titian: dari dermaga Malin langsung naik (langkah ±16 px)
const SURFACE_THICKNESS = 32

const GANGWAY_KEY = 'c1-cargo-gangway'
const hatchKey = (state) => `c1-cargo-hatch-${state}`

export function preloadShipDeck(scene) {
  preloadAsset(scene, GANGWAY_KEY, `${base}${cargo.gangway.url}`)
  for (const [state, url] of Object.entries(cargo.hatch.urls)) preloadAsset(scene, hatchKey(state), `${base}${url}`)
}

// Garis pijakan titian di dunia, dihitung dari tinggi dek: skala gambar = beda tinggi / beda tekstur.
function gangwayGeometry() {
  const { foot, base: footBase } = cargo.gangway
  const [[lx, ly], [rx, ry]] = foot
  const scale = (DOCK_Y - DECK.y) / (footBase[1] - ry)
  const x1 = GANGWAY_TOP_X
  const x0 = x1 - (rx - lx) * scale
  const left = x0 - lx * scale
  const top = DOCK_Y - footBase[1] * scale
  return { scale, left, top, x0, x1, y0: top + ly * scale, y1: top + ry * scale }
}

export const GANGWAY = gangwayGeometry()

export default class ShipDeck {
  constructor(scene, player, sacksLoaded = 0) {
    this.scene = scene
    this.player = player
    this.onRamp = false
    scene.add.image(GANGWAY.left, GANGWAY.top, GANGWAY_KEY)
      .setOrigin(0, 0).setScale(GANGWAY.scale).setDepth(WORLD_DEPTH.prop - 0.05)
    this.hatch = scene.add.image(HATCH.x, HATCH.y, hatchKey('kosong'))
      .setOrigin(0.5, 1).setScale(HATCH.width / cargo.hatch.frameW).setDepth(WORLD_DEPTH.prop)
    this.setFill(sacksLoaded, 0)

    // Dek: pijakan satu arah seperti platform lain (world.js), bisa dilompati dari dermaga.
    const width = DECK.x1 - DECK.x0
    const zone = scene.add.zone(DECK.x0 + width / 2, DECK.y + SURFACE_THICKNESS / 2, width, SURFACE_THICKNESS)
    scene.physics.add.existing(zone, true)
    zone.body.checkCollision.down = false
    zone.body.checkCollision.left = false
    zone.body.checkCollision.right = false
    scene.physics.add.collider(player, zone)
  }

  // Keadaan palka menurut jumlah karung: kosong → isi → tertutup setelah karung terakhir.
  setFill(count, goal) {
    const state = count <= 0 ? 'kosong' : goal > 0 && count >= goal ? 'tutup' : 'isi'
    this.hatch.setTexture(hatchKey(state))
  }

  // Panggil di awal update scene, sebelum logika gerak dan misi membaca status pijakan.
  update() {
    const { player } = this
    const { body } = player
    const wasOnRamp = this.onRamp
    const lastX = this.lastX ?? player.x
    this.lastX = player.x
    this.onRamp = false
    if (player.x < GANGWAY.x0 || player.x > GANGWAY.x1 || body.velocity.y < 0) return
    const t = (player.x - GANGWAY.x0) / (GANGWAY.x1 - GANGWAY.x0)
    const lineY = GANGWAY.y0 + (GANGWAY.y1 - GANGWAY.y0) * t
    const gap = lineY - body.bottom
    // Frame bisa melompati beberapa px (HP lambat): batas bawah longgar di kaki titian dan selama
    // Malin sudah berada di titian; di bagian lain hanya mendarat dari atas.
    // Kaki titian: berada di zona kaki, atau baru saja melewatinya dari kiri (frame panjang).
    const atFoot = Math.min(player.x, lastX) <= GANGWAY.x0 + FOOT_ZONE && body.bottom <= DOCK_Y + 1
    const above = wasOnRamp ? HOLD : SNAP_ABOVE
    const below = wasOnRamp ? HOLD : atFoot ? DOCK_Y + 1 - lineY : SNAP_BELOW
    if (gap > above || gap < -below) return
    // Hanya sprite: body membaca posisinya di langkah physics berikut. Mengubah body juga akan
    // ditambahkan lagi ke sprite oleh postUpdate Arcade (geser ganda).
    player.y += gap
    player.setVelocityY(0)
    this.onRamp = true
  }

  standingOnDeck() {
    const { body } = this.player
    return Math.abs(body.bottom - DECK.y) < 4 && this.player.x >= DECK.x0 && this.player.x <= DECK.x1
  }
}
