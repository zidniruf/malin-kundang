import Phaser from 'phaser'

// Intro Chapter 2: dua ilustrasi penuh layar dengan gerak kamera pelan (Ken Burns), lalu pandangan haluan.
//   bagian 1  `cin-leave-village`: subuh, kapal menjauh dari kampung (narasi `chapter2-01-pengantar`).
//   bagian 2  `cin-deck-shawl`: Malin dengan selendang Ibu; kapten datang dan mengajaknya mengemudi.
// Supaya tidak terasa diam, ilustrasi diberi unsur hidup yang ditumpuk di atasnya:
//   bagian 1: sinar dan kilau matahari (aditif), jejak air di buritan, buih yang melintas, camar bersayap
//             mengepak, kilau di air, kabut pagi.
//   bagian 2: sinar dari sudut kiri atas dan debu cahaya keemasan.
// Semua lapisan mengikuti zoom dan geser ilustrasi (koordinat gambar -> layar), jadi tetap menempel pada
// matahari dan kapal. Prompt pembuatan: docs/chapter2-asset-prompts/06 dan 07, dan 28 untuk lapisan tambahan.
export const INTRO = {
  leaveDuration: 14400, // bagian 1: pengantar (8,8 dtk) lalu narasi kabut (4,5 dtk)
  dialogAt: 2500, // bagian 2: dialog kapten dimulai setelah jeda singkat
  captionSwitch: 9300, // bagian 1: teks kedua tampil setelah narasi pengantar selesai
}
const STILL = { 1: 'c2-cin-leave-village-bg', 2: 'c2-cin-deck-shawl' } // bagian 1: latar tanpa kapal; kapal adalah sprite terpisah
const IMAGE = { w: 2560, h: 1440 }
// Titik penting pada ilustrasi bagian 1 (piksel kanvas 2560×1440).
const SUN = { x: 998, y: 607 }
const STERN = { x: 1536, y: 935 } // ujung belakang lambung di garis air
const BOW = { x: 2335, y: 944 } // ujung haluan di garis air
const SMOKES = [{ x: 330, y: 700 }, { x: 208, y: 748 }] // atap rumah kampung (asap dapur)
// Sprite kapal (`cin-leave-ship`) dipotong dari ilustrasi asli dan latar sudah dibersihkan dari kapal, sehingga kapal bisa
// berlayar sendiri. Kapal mulai dari kiri-tengah dan melaju ke posisi aslinya di kanan.
const SHIP_SPRITE = { x: 1100, y: 380, w: 1340, h: 595 } // posisi sprite di kanvas ilustrasi
const SHIP_PIVOT = { x: 1850, y: 944 } // titik ayun di garis air
const SHIP_TRAVEL = 650 // jarak awal ke kiri (piksel ilustrasi)
const FISH_EVERY = 9000 // ikan melompat sekali per siklus
const FISH_FRAMES = 12
const FLARE_ORIGIN = { x: 243 / 1024, y: 286 / 1024 } // titik matahari di dalam gambar fx-flare
const SPARKLES = 26
const BIRDS = 3
const FOAMS = 4
const MOTES = 22

const frac = (v) => v - Math.floor(v)

export function buildIntroView(scene) {
  const view = { part: 1, clock: 0 }
  const add = (object) => { object.setScrollFactor(0); scene.decor.add(object); return object }
  const additive = (object) => object.setBlendMode(Phaser.BlendModes.ADD)
  view.still = add(scene.add.image(0, 0, STILL[1]).setOrigin(0.5, 0.5))
  view.ship = add(scene.add.image(0, 0, 'c2-cin-leave-ship').setOrigin((SHIP_PIVOT.x - SHIP_SPRITE.x) / SHIP_SPRITE.w, (SHIP_PIVOT.y - SHIP_SPRITE.y) / SHIP_SPRITE.h))
  view.hullFoams = Array.from({ length: 6 }, () => add(scene.add.image(0, 0, 'c2-fx-buih').setOrigin(0.5, 0.5)))
  view.mist = add(scene.add.rectangle(0, 0, 10, 10, 0xffe3d4, 0.14).setOrigin(0, 0))
  view.rays = additive(add(scene.add.image(0, 0, 'c2-fx-sinar').setOrigin(0, 0)))
  view.flare = additive(add(scene.add.image(0, 0, 'c2-fx-flare').setOrigin(FLARE_ORIGIN.x, FLARE_ORIGIN.y)))
  view.wake = add(scene.add.image(0, 0, 'c2-ship-wake').setOrigin(1, 0.5))
  view.foams = Array.from({ length: FOAMS }, () => add(scene.add.image(0, 0, 'c2-fx-buih').setOrigin(0.5, 0.5)))
  view.sparkles = Array.from({ length: SPARKLES }, () => add(scene.add.ellipse(0, 0, 12, 3, 0xfff4d0, 0.8).setVisible(false)))
  view.birds = Array.from({ length: BIRDS }, () => {
    const gull = add(scene.add.sprite(0, 0, 'c2-pov-camar').setOrigin(0.5, 0.5).setFlipX(true))
    if (scene.anims.exists('pov-camar')) gull.play({ key: 'pov-camar', startFrame: Math.floor(Math.random() * 8) })
    return gull
  })
  view.splash = add(scene.add.sprite(0, 0, 'c2-fx-percik-haluan').setOrigin(0.95, 0.74).setFlipX(true)) // garis air percik ada di ±74% tinggi bingkai
  if (scene.anims.exists('intro-percik')) view.splash.play('intro-percik')
  view.smokes = SMOKES.map((_, i) => {
    const smoke = add(scene.add.sprite(0, 0, 'c2-fx-asap').setOrigin(0.5, 0.92))
    if (scene.anims.exists('intro-asap')) smoke.play({ key: 'intro-asap', startFrame: i * 3 })
    return smoke
  })
  view.fish = add(scene.add.sprite(0, 0, 'c2-fx-ikan-lompat', 0).setOrigin(0.5, 0.8).setVisible(false))
  // dua salinan yang bergeser (bukan tileSprite): tepi atas tileSprite menyambung ke dasar tekstur dan memunculkan garis tipis.
  view.waves = [0, 1].map(() => add(scene.add.image(0, 0, 'c2-fx-ombak-depan').setOrigin(0, 1)))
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
  // Bagian 1: kampung dan laut diam (hanya mendekat), kapal sendiri yang mengayun. Bagian 2: seluruh adegan bergoyang.
  const dawnPart = part === 1
  const sway = calm || dawnPart ? 0 : Math.sin(t / 1300) * 0.004
  const bob = calm || dawnPart ? 0 : Math.sin(t / 900) * H * 0.006
  const cx = W / 2 + driftX
  const cy = H / 2 + bob
  view.still.setTexture(STILL[part]).setScale(zoom).setPosition(cx, cy).setRotation(sway)
  // Koordinat kanvas ilustrasi -> layar (mengikuti zoom dan geser).
  const at = (x, y) => [cx + (x - IMAGE.w / 2) * zoom, cy + (y - IMAGE.h / 2) * zoom]
  // Kapal melaju ke kanan sambil mengayun pelan (angguk di ombak) di sekitar garis airnya.
  const shipX = calm ? 0 : -SHIP_TRAVEL * (1 - progress)
  const roll = calm ? 0 : Math.sin(t / 1250) * 0.0075 + Math.sin(t / 530) * 0.0025
  const heave = calm ? 0 : (Math.sin(t / 1250 + 0.6) * 5 + Math.sin(t / 530) * 1.5) * zoom
  view.ship.setVisible(dawnPart).setScale(zoom).setPosition(...at(SHIP_PIVOT.x + shipX, SHIP_PIVOT.y)).setRotation(roll)
  view.ship.y += heave
  // Buih kecil menyusuri lambung ke buritan: kapal terasa melaju di air.
  view.hullFoams.forEach((foam, i) => {
    foam.setVisible(dawnPart && !calm)
    if (!foam.visible) return
    const phase = frac(t / 2600 + i / view.hullFoams.length)
    const [fx, fy] = at(BOW.x + shipX - 40 - phase * (BOW.x - STERN.x + 60), 952 + (i % 3) * 7)
    foam.setPosition(fx, fy + Math.sin(t / 400 + i) * 2).setScale(zoom * 0.2 * (0.8 + (i % 3) * 0.2)).setAlpha(Math.sin(Math.PI * phase) * 0.75)
  })

  const dawn = part === 1
  // Kabut pagi yang bergeser pelan di atas kampung (bagian 1).
  view.mist.setVisible(dawn && !calm).setSize(W * 1.4, H * 0.22).setPosition(-W * 0.2 + Math.sin(t / 4200) * W * 0.06, H * 0.38).setAlpha(0.12 + Math.sin(t / 2500) * 0.04)

  // Sinar matahari yang berdenyut pelan (bagian 1: dari matahari, bagian 2: dari sudut kiri atas) dan kilau lensa.
  const pulse = calm ? 0 : Math.sin(t / 2200)
  if (dawn) view.rays.setPosition(...at(SUN.x, SUN.y)).setRotation(-0.1 + pulse * 0.02).setScale(zoom * 0.9)
  else view.rays.setPosition(W * -0.02, H * -0.04).setRotation(0).setScale(Math.max(W / IMAGE.w, H / IMAGE.h) * 1.05)
  view.rays.setAlpha((dawn ? 0.28 : 0.2) + pulse * 0.06)
  view.flare.setVisible(dawn).setPosition(...at(SUN.x, SUN.y)).setScale((W * 0.55) / 1024).setAlpha(0.42 + pulse * 0.1)

  // Jejak air di buritan kapal: memanjang ke belakang dan bergetar halus (bagian 1).
  const wakeWidth = 1000 * zoom
  view.wake.setVisible(dawn).setPosition(...at(STERN.x + shipX, STERN.y)).setScale(wakeWidth / 1024 * (1 + (calm ? 0 : Math.sin(t / 700) * 0.04)))
    .setAlpha(0.7 + (calm ? 0 : Math.sin(t / 500) * 0.15))

  // Buih melintas di permukaan air ke arah kampung, karena kapal melaju menjauh (bagian 1).
  view.foams.forEach((foam, i) => {
    foam.setVisible(dawn && !calm)
    if (!foam.visible) return
    const phase = frac(t / (11000 + i * 2200) + i * 0.27)
    const x = W * (1.15 - phase * 1.45)
    const y = H * (0.68 + i * 0.075)
    foam.setPosition(x, y).setScale((W * (0.2 + i * 0.04)) / 1024).setAlpha(Math.sin(Math.PI * phase) * 0.8)
  })

  // Percik di ujung haluan (menghadap kanan, jadi dibalik) dan asap dapur dari atap kampung (bagian 1).
  view.splash.setVisible(dawn).setPosition(...at(BOW.x + shipX, BOW.y)).setScale(zoom * 0.3)
  if (calm) view.splash.anims.pause()
  else if (view.splash.anims.isPaused) view.splash.anims.resume()
  view.smokes.forEach((smoke, i) => {
    smoke.setVisible(dawn).setPosition(...at(SMOKES[i].x, SMOKES[i].y)).setScale(zoom * (0.9 - i * 0.25)).setAlpha(0.85)
    if (calm) smoke.anims.pause()
    else if (smoke.anims.isPaused) smoke.anims.resume()
  })

  // Ikan terbang melompat sekali tiap siklus, di tempat berbeda di air yang jauh dari kapal, dekat garis cakrawala (bagian 1).
  const cycle = Math.floor(t / FISH_EVERY)
  const leap = (t % FISH_EVERY) / 2400 // 2,4 detik satu lompatan
  const showFish = dawn && !calm && leap < 1
  view.fish.setVisible(showFish)
  if (showFish) {
    view.fish.setFrame(Math.min(FISH_FRAMES - 1, Math.floor(leap * FISH_FRAMES)))
      .setPosition(W * (0.28 + frac(cycle * 0.618) * 0.3), H * (0.64 + frac(cycle * 0.37) * 0.04))
      .setScale((W / 1280) * 0.34)
  }

  // Gelombang depan: pita ombak di dasar layar, bergeser pelan dan naik-turun sehingga ada kedalaman (bagian 1).
  const waveScale = (W / 2560) * 1.05
  const waveW = 2560 * waveScale
  const waveShift = calm ? 0 : (t * 0.03 * waveScale) % waveW
  const waveY = H + 6 * waveScale + (calm ? 0 : Math.sin(t / 1100) * H * 0.008)
  view.waves.forEach((wave, i) => wave.setVisible(dawn).setScale(waveScale).setPosition(-waveShift + i * (waveW - 1), waveY).setAlpha(0.92))

  // Kilau matahari di permukaan air: berkelip di separuh bawah layar (bagian 1).
  view.sparkles.forEach((spark, i) => {
    if (!dawn || calm) { spark.setVisible(false); return }
    const phase = frac(t / 1800 + i * 0.173)
    const x = W * (0.12 + frac(i * 0.618) * 0.6)
    const y = H * (0.56 + frac(i * 0.37) * 0.38)
    spark.setPosition(x, y).setSize(10 + 26 * frac(i * 0.29), 3).setAlpha(Math.sin(Math.PI * phase) * 0.8).setVisible(true)
  })

  // Burung camar terbang melintas ke arah kampung dengan sayap mengepak (bagian 1).
  view.birds.forEach((bird, i) => {
    const show = dawn && !calm
    bird.setVisible(show)
    if (!show) return
    const x = W * (1.1 - frac(t / (16000 + i * 2500) + i * 0.33) * 1.3)
    const y = H * (0.16 + i * 0.07) + Math.sin(t / 1400 + i) * H * 0.015
    bird.setPosition(x, y).setScale((W / 1280) * (0.2 + i * 0.04))
  })

  // Debu cahaya keemasan yang naik pelan (bagian 2).
  view.motes.forEach((mote, i) => {
    if (dawn || calm) { mote.setVisible(false); return }
    const phase = frac(t / (9000 + (i % 5) * 1200) + i * 0.137)
    mote.setPosition(W * (0.15 + frac(i * 0.7071) * 0.7) + Math.sin(t / 1700 + i) * 18, H * (1.02 - phase * 0.9))
      .setRadius(2 + (i % 3)).setAlpha(Math.sin(Math.PI * phase) * 0.6).setVisible(true)
  })
}
