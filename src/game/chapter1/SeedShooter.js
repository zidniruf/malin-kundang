import { preloadAsset } from '../preloadAsset'
import { shooterPlantAsset } from '../npcAssets'
import { SEED_SHOOTERS } from './layout'

// Tanaman penembak (kantong semar): mengumpulkan energi, lalu meludahkan biji berduri ke arah Malin.
//   - Biji dihindari dengan melompat; terkena = kembali ke checkpoint (sama seperti duri).
//   - Menginjak dari atas: 1–2 kali membuatnya penyet dan pusing, ke-3 membuatnya gepeng dan hilang.
//   - Sentuhan dari samping tidak melukai, dan ia tidak menembak bila Malin di dekat/di belakangnya,
//     supaya jalur selalu bisa dilewati.
const { key: PLANT_KEY, frameWidth, frameHeight, floorY, figureHeight } = shooterPlantAsset
const HEIGHT = 80 // px dunia; harus di bawah tinggi lompatan Malin (±92) agar bisa diinjak
const SCALE = HEIGHT / figureHeight
const MOUTH = { x: 27, y: 47 } // dari tengah dasar tanaman (frame menembak)
const SEED_KEY = 'c1-seed'
const SEED_RADIUS = 10
const SEED_SPEED = 190
const INTERVAL = 2600 // ms antar-tembakan
const WINDUP = 800 // ms mengumpulkan energi (tanda bagi pemain)
const SHOOT_FRAMES = [[8, 90], [9, 190], [10, 170], [11, 200]] // [frame, ms]
const SAFE_NEAR = 160 // px: lebih dekat dari ini tidak menembak (biji tidak sempat dihindari)
const DROP_LENGTH = 110 // px mendatar untuk lengkungan turun (config.drop)
const DROP = 12 // biji turun sedikit agar nyaman dilompati

// Injakan
const STOMPS = [
  { frame: 12, dazed: 900, top: 46, bounce: 330 },
  { frame: 13, dazed: 1400, top: 36, bounce: 330 },
  { frame: 14, dazed: 0, top: 0, bounce: 260 },
]
const STAND_TOP = 62 // tinggi titik injak saat berdiri (sedikit di bawah daun tutup)
const STOMP_HALF = 34 // setengah lebar area injak
const STOMP_GAP = 250 // ms minimal antar-injakan

export function preloadSeedShooters(scene) {
  preloadAsset(scene, PLANT_KEY, shooterPlantAsset.url, { frameWidth, frameHeight })
}

function makeSeedTexture(scene) {
  if (scene.textures.exists(SEED_KEY)) return
  const size = 64
  const texture = scene.textures.createCanvas(SEED_KEY, size, size)
  const c = texture.context
  c.translate(size / 2, size / 2)
  c.lineJoin = 'round'
  c.strokeStyle = '#3a230f'
  c.lineWidth = 3
  // Duri pendek mengelilingi biji.
  c.fillStyle = '#d9a05c'
  for (let i = 0; i < 8; i += 1) {
    c.save()
    c.rotate((i * Math.PI) / 4)
    c.beginPath()
    c.moveTo(-6, -18)
    c.lineTo(0, -30)
    c.lineTo(6, -18)
    c.closePath()
    c.fill()
    c.stroke()
    c.restore()
  }
  const fill = c.createRadialGradient(-7, -8, 2, 0, 0, 22)
  fill.addColorStop(0, '#d8e86a')
  fill.addColorStop(0.5, '#86ad2c')
  fill.addColorStop(1, '#4a6b17')
  c.fillStyle = fill
  c.beginPath()
  c.arc(0, 0, 21, 0, Math.PI * 2)
  c.fill()
  c.stroke()
  texture.refresh()
}

class Shooter {
  constructor(scene, config, depth) {
    this.scene = scene
    this.config = config // { x, y, face (-1 kiri | 1 kanan), range, sight, near?, drop?, dropFrom? }
    this.sprite = scene.add.sprite(config.x, config.y + 4, PLANT_KEY, 0)
      .setOrigin(0.5, floorY / frameHeight)
      .setScale(SCALE)
      .setDepth(depth)
      .setFlipX(config.face > 0)
    this.mouth = { x: config.x + config.face * MOUTH.x, y: config.y + 4 - MOUTH.y }
    this.wait = INTERVAL / 2
    this.shootTime = -1 // ms sejak mulai menembak; -1 = tidak menembak
    this.stomps = 0
    this.dazed = 0
    this.stompGap = 0
    this.dead = false
    this.prevBottom = null
    this.seeds = []
  }

  sees(player) {
    const ahead = (player.x - this.config.x) * this.config.face
    return ahead > (this.config.near ?? SAFE_NEAR) && ahead < this.config.sight && Math.abs(player.body.bottom - this.config.y) < 130
  }

  // true bila biji mengenai Malin.
  update(delta, player, climbing) {
    const step = Math.min(delta, 50)
    this.checkStomp(player, delta, climbing)
    if (!this.dead) this.think(step, player, climbing)
    return this.moveSeeds(step, player)
  }

  think(step, player, climbing) {
    const { sprite } = this
    if (this.dazed > 0) {
      this.dazed -= step
      sprite.setFrame(STOMPS[this.stomps - 1].frame)
      return
    }
    if (this.shootTime >= 0) {
      const before = this.shootTime
      this.shootTime += step
      let end = 0
      let frame = -1
      for (const [index, duration] of SHOOT_FRAMES) {
        // Biji keluar tepat saat mulut terbuka penuh (frame kedua).
        if (index === SHOOT_FRAMES[1][0] && before < end && this.shootTime >= end) this.spit()
        end += duration
        if (frame < 0 && this.shootTime < end) frame = index
      }
      if (frame >= 0) {
        sprite.setFrame(frame)
        return
      }
      this.shootTime = -1
    }
    // Tanpa target, hitungan berhenti sebelum mengumpulkan energi: tembakan selalu bertanda.
    // Malin yang sedang memanjat tidak ditembak (tidak bisa menghindar).
    this.wait = !climbing && this.sees(player) ? this.wait - step : Math.max(this.wait - step, WINDUP + 50)
    // Tunggu Malin mendarat: tidak menembak orang yang sedang melayang dan tidak bisa menghindar.
    const grounded = player.body.blocked.down || player.body.touching.down
    if (this.wait <= 0 && !grounded) this.wait = 1
    if (this.wait <= 0) {
      this.wait = INTERVAL
      this.shootTime = 0
      sprite.setFrame(SHOOT_FRAMES[0][0])
    } else if (this.wait < WINDUP) {
      sprite.setFrame(4 + Math.min(3, Math.floor((1 - this.wait / WINDUP) * 4)))
    } else {
      sprite.setFrame(Math.floor(this.scene.time.now / 260) % 4)
    }
  }

  // Injakan = kaki Malin melewati garis atas tanaman dari atas ke bawah pada frame ini.
  checkStomp(player, delta, climbing) {
    const { body } = player
    const previous = this.prevBottom
    this.prevBottom = body.bottom
    this.stompGap -= delta
    if (this.dead || climbing || previous === null || this.stompGap > 0) return
    const top = this.config.y - (this.dazed > 0 ? STOMPS[this.stomps - 1].top : STAND_TOP)
    const above = previous <= top + 4 && body.bottom > top && body.bottom > previous
    const fell = body.bottom - previous < 120 // bukan perpindahan seketika (checkpoint)
    if (!above || !fell || Math.abs(player.x - this.config.x) > STOMP_HALF + body.width / 2) return
    const stomp = STOMPS[this.stomps]
    this.stomps += 1
    this.stompGap = STOMP_GAP
    this.dazed = stomp.dazed
    this.shootTime = -1
    this.wait = INTERVAL
    this.sprite.setFrame(stomp.frame)
    player.setVelocityY(-stomp.bounce)
    player.play('malin-jump', true)
    if (this.stomps >= STOMPS.length) this.die()
  }

  die() {
    this.dead = true
    const { scene, sprite } = this
    scene.time.delayedCall(550, () => {
      sprite.setFrame(15)
      scene.tweens.add({ targets: sprite, alpha: 0, delay: 500, duration: 700, onComplete: () => sprite.setVisible(false) })
    })
  }

  moveSeeds(step, player) {
    const { config } = this
    let hit = false
    for (const seed of [...this.seeds]) {
      seed.travel += (SEED_SPEED * step) / 1000
      // Tanaman di pijakan tinggi: setelah melewati tepi pijakan, biji turun ke jalan di bawahnya.
      const fall = Math.min(1, Math.max(0, (seed.travel - (config.dropFrom ?? 0)) / DROP_LENGTH))
      const drop = (config.drop ?? 0) * fall * fall * (3 - 2 * fall)
      seed.image.setPosition(this.mouth.x + config.face * seed.travel, this.mouth.y + Math.min(DROP, seed.travel * 0.13) + drop)
      const pulse = 1 + 0.08 * Math.sin(seed.travel * 0.12)
      seed.image.setScale((SEED_RADIUS * 2 * pulse) / 42)
      const left = config.range + 40 - seed.travel
      seed.image.setAlpha(Math.min(1, Math.max(0, left / 50)))
      if (left <= 0) {
        this.remove(seed)
        continue
      }
      const { body } = player
      const { x, y } = seed.image
      const r = SEED_RADIUS * 0.8 // sedikit lebih kecil dari gambar: adil bagi pemain
      if (left > 30 && body.right > x - r && body.left < x + r && body.bottom > y - r && body.top < y + r) {
        this.remove(seed)
        hit = true
      }
    }
    return hit
  }

  spit() {
    const image = this.scene.add.image(this.mouth.x, this.mouth.y, SEED_KEY).setDepth(1.1).setScale(0)
    this.seeds.push({ image, travel: 0 })
  }

  remove(seed) {
    this.seeds = this.seeds.filter((other) => other !== seed)
    const { image } = seed
    this.scene.tweens.add({ targets: image, alpha: 0, scale: image.scale * 1.6, duration: 160, onComplete: () => image.destroy() })
  }

  clear() {
    for (const seed of [...this.seeds]) this.remove(seed)
    this.wait = INTERVAL
    this.shootTime = -1
    this.prevBottom = null
  }
}

export default class SeedShooters {
  constructor(scene, player, depth) {
    this.player = player
    makeSeedTexture(scene)
    this.shooters = scene.textures.exists(PLANT_KEY) ? SEED_SHOOTERS.map((config) => new Shooter(scene, config, depth)) : []
  }

  update(delta, climbing) {
    let hit = false
    for (const shooter of this.shooters) hit = shooter.update(delta, this.player, climbing) || hit
    return hit
  }

  // Dipanggil saat Malin kembali ke checkpoint: tidak langsung ditembak lagi.
  clear() {
    for (const shooter of this.shooters) shooter.clear()
  }
}
