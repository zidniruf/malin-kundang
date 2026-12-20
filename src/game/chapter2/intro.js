import Phaser from 'phaser'

// Intro Chapter 2: dua ilustrasi penuh layar dengan gerak kamera pelan (Ken Burns), lalu pandangan haluan.
//   bagian 1  `cin-leave-village`: subuh, kapal menjauh dari kampung (narasi `chapter2-01-pengantar`).
//   bagian 2  `cin-deck-shawl`: Malin dengan selendang Ibu; kapten datang dan mengajaknya mengemudi.
// Supaya tidak terasa diam, ilustrasi diberi unsur hidup dari kode: goyangan ombak, burung camar, kabut
// pagi yang bergeser, kilau di permukaan air (bagian 1), serta debu cahaya keemasan (bagian 2).
// Prompt pembuatan: docs/chapter2-asset-prompts/06 dan 07.
export const INTRO = {
  leaveDuration: 12000, // bagian 1
  dialogAt: 2500, // bagian 2: dialog kapten dimulai setelah jeda singkat
  captionSwitch: 6500, // bagian 1: teks kedua tampil
}
const STILL = { 1: 'c2-cin-leave-village', 2: 'c2-cin-deck-shawl' }
const IMAGE = { w: 2560, h: 1440 }
const SPARKLES = 26
const BIRDS = 3
const MOTES = 22

const frac = (v) => v - Math.floor(v)

export function buildIntroView(scene) {
  const view = { part: 1, clock: 0 }
  const add = (object) => { object.setScrollFactor(0); scene.decor.add(object); return object }
  view.still = add(scene.add.image(0, 0, STILL[1]).setOrigin(0.5, 0.5))
  view.mist = add(scene.add.rectangle(0, 0, 10, 10, 0xffe3d4, 0.14).setOrigin(0, 0))
  view.sparkles = Array.from({ length: SPARKLES }, () => add(scene.add.ellipse(0, 0, 12, 3, 0xfff4d0, 0.8).setVisible(false)))
  view.birds = Array.from({ length: BIRDS }, () => ({
    left: add(scene.add.rectangle(0, 0, 26, 3, 0x3a2b3d, 0.85).setOrigin(1, 0.5)),
    right: add(scene.add.rectangle(0, 0, 26, 3, 0x3a2b3d, 0.85).setOrigin(0, 0.5)),
  }))
  view.motes = Array.from({ length: MOTES }, () => add(scene.add.circle(0, 0, 3, 0xffe6a8, 0.6).setVisible(false)))
  scene.intro = view
  return view
}

export function renderIntroView(scene) {
  const view = scene.intro
  if (!view) return
  const W = scene.scale.width
  const H = scene.scale.height
  const { part, clock } = view
  const t = scene.shipClock // waktu ambient: tetap berjalan saat dialog
  const calm = scene.reducedMotion
  const span = part === 1 ? INTRO.leaveDuration : 14000
  const progress = calm ? 0 : Phaser.Math.Clamp(clock / span, 0, 1)
  // Bagian 1: perlahan mendekat ke kapal. Bagian 2: mendekat ke Malin dan kapten.
  const zoom = Math.max(W / IMAGE.w, H / IMAGE.h) * (1.04 + progress * (part === 1 ? 0.1 : 0.07))
  const driftX = (part === 1 ? 0.5 : -0.5) * progress * IMAGE.w * 0.02 * zoom
  const sway = calm ? 0 : Math.sin(t / 1300) * 0.004
  const bob = calm ? 0 : Math.sin(t / 900) * H * 0.006
  view.still.setTexture(STILL[part]).setScale(zoom).setPosition(W / 2 + driftX, H / 2 + bob).setRotation(sway)

  const dawn = part === 1
  // Kabut pagi yang bergeser pelan di atas kampung (bagian 1).
  view.mist.setVisible(dawn && !calm).setSize(W * 1.4, H * 0.22).setPosition(-W * 0.2 + Math.sin(t / 4200) * W * 0.06, H * 0.38).setAlpha(0.12 + Math.sin(t / 2500) * 0.04)

  // Kilau matahari di permukaan air: berkelip di separuh bawah layar (bagian 1).
  view.sparkles.forEach((spark, i) => {
    if (!dawn || calm) { spark.setVisible(false); return }
    const phase = frac(t / 1800 + i * 0.173)
    const x = W * (0.12 + frac(i * 0.618) * 0.6)
    const y = H * (0.56 + frac(i * 0.37) * 0.38)
    spark.setPosition(x, y).setSize(10 + 26 * frac(i * 0.29), 3).setAlpha(Math.sin(Math.PI * phase) * 0.8).setVisible(true)
  })

  // Burung camar terbang melintas dengan sayap mengepak (bagian 1).
  view.birds.forEach((bird, i) => {
    const show = dawn && !calm
    bird.left.setVisible(show)
    bird.right.setVisible(show)
    if (!show) return
    const x = W * (1.1 - frac(t / (16000 + i * 2500) + i * 0.33) * 1.3)
    const y = H * (0.16 + i * 0.07) + Math.sin(t / 1400 + i) * H * 0.015
    const flap = Math.sin(t / 150 + i * 2) * 0.5
    bird.left.setPosition(x, y).setRotation(0.3 + flap).setScale(1 + i * 0.15)
    bird.right.setPosition(x, y).setRotation(-0.3 - flap).setScale(1 + i * 0.15)
  })

  // Debu cahaya keemasan yang naik pelan (bagian 2).
  view.motes.forEach((mote, i) => {
    if (dawn || calm) { mote.setVisible(false); return }
    const phase = frac(t / (9000 + (i % 5) * 1200) + i * 0.137)
    mote.setPosition(W * (0.15 + frac(i * 0.7071) * 0.7) + Math.sin(t / 1700 + i) * 18, H * (1.02 - phase * 0.9))
      .setRadius(2 + (i % 3)).setAlpha(Math.sin(Math.PI * phase) * 0.6).setVisible(true)
  })
}
