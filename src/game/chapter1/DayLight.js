import Phaser from 'phaser'
import { FLOOR_Y, HORIZON_Y, WORLD_HEIGHT, WORLD_WIDTH } from './layout'
import { WORLD_DEPTH } from './world'

// Waktu hari Chapter 1 mengikuti progres misi: pagi saat mengantar ikan, siang di dermaga nelayan,
// dan sore tepat ketika karung terakhir masuk palka kapal. Perubahannya berjalan pelan (beberapa
// detik per langkah), bukan melompat.
//
// Tiga lapisan, semuanya hanya diatur alpha-nya:
//   - langit sore (gradien) di atas langit pagi;
//   - cahaya matahari rendah di cakrawala, di belakang gunung dan awan;
//   - filter warna kamera (ColorMatrix) yang menghangatkan seluruh dunia, termasuk Malin dan warga.
//     Filter hanya aktif setelah siang, jadi pagi tidak membayar biaya render tambahan.
const SKY_SORE = [
  [0, '#6d86c2'],
  [0.45, '#d99a86'],
  [0.66, '#f7c48a'],
  [1, '#f7c48a'],
]
// Pengali per kanal (merah tetap, hijau dan biru diredam) + sedikit lebih jenuh: cahaya sore.
const GRADE = {
  matrix: [
    1.08, 0.06, 0, 0, 6,
    0.03, 0.85, 0, 0, 0,
    0, 0.04, 0.6, 0, 0,
    0, 0, 0, 1, 0,
  ],
  strength: 1,
}
const SUN = { radius: 300, screenX: 0.8, y: HORIZON_Y - 175, alpha: 0.9 }
const RATE = 0.06 // bagian hari per detik: satu langkah misi (±0,15) berubah dalam ±2,5 detik

const SKY_KEY = 'c1-sky-sore'
const SUN_KEY = 'c1-sun-glow'

// 0 = pagi, 1 = sore. Karung dimuat menyumbang langkah terakhir: karung ketiga = sore penuh.
export function dayProgress(state) {
  if (state.stormNightPassed) return 0 // pagi sesudah badai
  if (state.captainQuestCompleted) return 1
  if (state.captainTalked) return 0.45 + Math.min(3, state.sacksLoaded ?? 0) * (0.55 / 3)
  if (state.fishermanQuestCompleted) return 0.36
  if (state.netRepaired) return 0.3
  if (state.fishDeliveryCompleted) return 0.12 + Math.min(3, state.floatsCollected ?? 0) * 0.05
  return 0
}

function gradientTexture(scene, key, height, draw) {
  if (scene.textures.exists(key)) return
  const canvas = scene.textures.createCanvas(key, draw.width, height)
  draw(canvas.context)
  canvas.refresh()
}

export default class DayLight {
  constructor(scene, progress) {
    this.scene = scene
    this.progress = progress
    // Mulai di tengah cerita (mode dev `?bagian=`): langsung di waktu yang sesuai, tanpa transisi.
    this.value = dayProgress(progress.state)

    const skyHeight = WORLD_HEIGHT + 180
    const sky = (ctx) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, 256)
      const horizon = FLOOR_Y / skyHeight
      for (const [stop, color] of SKY_SORE) gradient.addColorStop(Math.min(1, stop * horizon / 0.66), color)
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 4, 256)
    }
    sky.width = 4
    gradientTexture(scene, SKY_KEY, 256, sky)
    const margin = 3000
    this.sky = scene.add.image(-margin, 0, SKY_KEY).setOrigin(0, 0)
      .setDisplaySize(WORLD_WIDTH + margin * 2, skyHeight)
      .setScrollFactor(0, 1)
      .setDepth(WORLD_DEPTH.sky + 0.01)

    const size = SUN.radius * 2
    const sun = (ctx) => {
      const r = SUN.radius
      const gradient = ctx.createRadialGradient(r, r, 0, r, r, r)
      gradient.addColorStop(0, 'rgba(255, 246, 214, 1)')
      gradient.addColorStop(0.1, 'rgba(255, 228, 160, 0.95)')
      gradient.addColorStop(0.3, 'rgba(255, 190, 120, 0.45)')
      gradient.addColorStop(1, 'rgba(255, 170, 110, 0)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, size, size)
    }
    sun.width = size
    gradientTexture(scene, SUN_KEY, size, sun)
    this.sun = scene.add.image(0, SUN.y, SUN_KEY).setScrollFactor(0, 1).setDepth(WORLD_DEPTH.sky + 0.02)

    this.grade = scene.cameras.main.filters.internal.addColorMatrix()
    this.grade.colorMatrix.set(GRADE.matrix)

    this.apply()
  }

  // Langsung ke waktu sekarang tanpa transisi (dipakai saat layar gelap di antara adegan).
  snap() {
    this.value = dayProgress(this.progress.state)
    this.apply()
  }

  // Adegan interior (malam badai): filter warna dan langit sore tidak dipakai.
  suspend(suspended) {
    this.suspended = suspended
    this.apply()
  }

  update(delta) {
    const target = dayProgress(this.progress.state)
    if (target !== this.value) {
      const step = (RATE * delta) / 1000
      this.value = target > this.value ? Math.min(target, this.value + step) : Math.max(target, this.value - step)
    }
    // Matahari diam di layar (sangat jauh): posisi kamera-ruang dihitung ulang terhadap zoom.
    const camera = this.scene.cameras.main
    this.sun.x = camera.width / 2 + (SUN.screenX - 0.5) * camera.width / camera.zoom
    this.apply()
  }

  apply() {
    const t = this.value
    // Langit berubah lebih dulu, warna dunia menyusul (siang belum terasa jingga).
    const late = Phaser.Math.Clamp((t - 0.3) / 0.7, 0, 1)
    this.sky.setAlpha(Phaser.Math.Easing.Sine.InOut(t))
    this.sun.setAlpha(SUN.alpha * late * late)
    this.grade.colorMatrix.alpha = GRADE.strength * Phaser.Math.Easing.Sine.In(late)
    this.grade.active = late > 0 && !this.suspended
    this.sky.setVisible(t > 0)
    this.sun.setVisible(late > 0)
  }
}
