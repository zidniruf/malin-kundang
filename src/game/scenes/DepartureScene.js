import Phaser from 'phaser'
import { EventBus } from '../EventBus'
import { preloadAsset } from '../preloadAsset'
import { malinOpeningAsset, malinOpeningAnimations } from '../malinOpeningAssets'
import { malinAsset, malinAnimations } from '../malinAssets'
import kit from '../chapter1/kit.json'
import { playNarration, setAudioScene } from '../../audio/backgroundAudio'

// Adegan terpisah: kapal dan Malin bergerak bersama, collider gameplay tidak ikut berlayar.
export default class DepartureScene extends Phaser.Scene {
  constructor() {
    super('DepartureScene')
  }

  init({ progress }) {
    this.progress = progress
  }

  preload() {
    preloadAsset(this, malinOpeningAsset.key, malinOpeningAsset.url, malinOpeningAsset)
    preloadAsset(this, malinAsset.key, malinAsset.url, malinAsset)
    for (const name of ['ship-sail', 'dock-long', 'hut-fisher']) {
      preloadAsset(this, `c1-kit-${name}`, `${import.meta.env.BASE_URL}${kit.pieces[name].url}`)
    }
    preloadAsset(this, 'c1-kit-ocean', `${import.meta.env.BASE_URL}${kit.strips.ocean.url}`)
    preloadAsset(this, 'c1-kit-mountain-far', `${import.meta.env.BASE_URL}${kit.strips['mountain-far'].url}`)
    preloadAsset(this, 'c2-pov-camar', `${import.meta.env.BASE_URL}assets/chapter-2/pov-camar.webp`, { frameWidth: 400, frameHeight: 400 })
    preloadAsset(this, 'c2-fx-buih', `${import.meta.env.BASE_URL}assets/chapter-2/fx-buih.webp`)
  }

  create() {
    // Animasi tanpa frame melempar error di play() dan menghentikan create sebelum
    // timer/tween kapal terpasang. Pakai sheet gameplay bila sheet buntalan gagal.
    const hasFrames = (asset, animations) => this.textures.exists(asset.key)
      && animations.every((anim) => anim.frames.every((frame) => this.textures.get(asset.key).has(frame)))
    const useOpening = hasFrames(malinOpeningAsset, malinOpeningAnimations)
    const asset = useOpening ? malinOpeningAsset : malinAsset
    const animations = useOpening ? malinOpeningAnimations : malinAnimations
    if (!hasFrames(asset, animations)) {
      EventBus.emit('game-error', 'Karakter Malin gagal dimuat. Muat ulang halaman untuk mencoba lagi.')
      return
    }
    const motion = useOpening
      ? { walk: 'malin-opening-walk', farewell: 'malin-opening-farewell', idle: 'malin-opening-idle' }
      : { walk: 'malin-walk', farewell: 'malin-idle', idle: 'malin-idle' }
    setAudioScene('departure')
    const camera = this.cameras.main
    const fit = () => {
      camera.setZoom(Math.min(this.scale.width / 1280, this.scale.height / 720))
      camera.centerOn(640, 360)
    }
    fit()
    this.scale.on('resize', fit)
    this.events.once('shutdown', () => this.scale.off('resize', fit))
    this.events.once('shutdown', () => this.narration?.stop())
    this.skipHandler = () => this.finishDeparture()
    EventBus.on('cinematic-skip', this.skipHandler)
    this.events.once('shutdown', () => EventBus.off('cinematic-skip', this.skipHandler))
    this.add.image(640, 300, 'c1-sky').setDisplaySize(4000, 1800).setDepth(-3)
    // Awan hanyut pelan ke kiri sehingga langit tidak mati; dipakai ulang saat keluar layar.
    this.clouds = [[245, 100, 340, 6], [960, 75, 430, 4], [1500, 150, 280, 8]].map(([x, y, width, speed]) => {
      const cloud = this.add.image(x, y, 'c1-kit-cloud-large-01').setDisplaySize(width, width * 0.35).setAlpha(0.8).setDepth(-2)
      cloud.speed = speed
      return cloud
    })
    // Pulau jauh di cakrawala (paralaks lambat) dan kabut tipis supaya garis laut tidak keras.
    this.farLand = this.add.tileSprite(640, 421, 2800, 99, 'c1-kit-mountain-far').setOrigin(0.5, 1).setAlpha(0.55).setTint(0x9fb8e0).setDepth(-1)
    this.ocean = this.add.tileSprite(640, 700, 4000, 570, 'c1-kit-ocean').setDepth(0)
    if (!this.textures.exists('departure-haze')) {
      const canvas = this.textures.createCanvas('departure-haze', 4, 90)
      const ctx = canvas.getContext()
      const grad = ctx.createLinearGradient(0, 0, 0, 90)
      grad.addColorStop(0, 'rgba(220,236,247,0)')
      grad.addColorStop(0.5, 'rgba(220,236,247,0.6)')
      grad.addColorStop(1, 'rgba(220,236,247,0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 4, 90)
      canvas.refresh()
    }
    this.add.image(640, 417, 'departure-haze').setDisplaySize(4000, 90).setDepth(0.5)
    // Kilau cahaya di permukaan air.
    this.sparkles = Array.from({ length: 14 }, (_, i) => {
      const spark = this.add.ellipse(0, 0, 18, 3, 0xfff4d0, 0.7).setDepth(0.6)
      this.tweens.add({ targets: spark, alpha: { from: 0, to: 0.8 }, duration: 900 + i * 90, yoyo: true, repeat: -1, delay: i * 210 })
      spark.setPosition(Phaser.Math.Between(0, 1280), Phaser.Math.Between(470, 700))
      return spark
    })
    // Camar terbang melintas ke arah kampung.
    if (this.textures.exists('c2-pov-camar')) {
      if (!this.anims.exists('departure-camar')) {
        this.anims.create({ key: 'departure-camar', frames: this.anims.generateFrameNumbers('c2-pov-camar', { start: 0, end: 7 }), frameRate: 8, repeat: -1 })
      }
      this.gulls = [0, 1, 2].map((i) => {
        const gull = this.add.sprite(1400 + i * 420, 90 + i * 45, 'c2-pov-camar').setFlipX(true).setScale(0.16 + i * 0.03).setDepth(-1)
        gull.play({ key: 'departure-camar', startFrame: i * 2 })
        gull.speed = 55 + i * 12
        return gull
      })
    }
    // Kamera tetap: semua benda di darat diam selama kapal meninggalkan pelabuhan.
    this.shore = this.add.container(0, 0)
    const hut = this.add.image(95, 467, 'c1-kit-hut-fisher').setOrigin(0.5, 1).setScale(0.55)
    this.dock = this.add.image(125, 490, 'c1-kit-dock-long').setDisplaySize(600, 100)
    this.shore.add([hut, this.dock])
    this.boat = this.add.container(765, 535)
    // Gerak ombak dipisahkan dari lintasan kapal agar Malin ikut bergoyang bersama dek.
    this.vessel = this.add.container(0, 0)
    this.boat.add(this.vessel)
    const ship = this.add.image(0, 0, 'c1-kit-ship-sail').setOrigin(0.5, 1)
    ship.setScale(580 / ship.width)
    this.vessel.add(ship)
    // Buih kecil menyusuri lambung.
    this.hullFoam = [0, 1, 2, 3].map(() => this.add.image(0, 0, 'c2-fx-buih').setDepth(2.1).setAlpha(0))
    this.bowSplash = null
    for (const anim of animations) {
      if (!this.anims.get(anim.key)?.frames.length) {
        if (this.anims.exists(anim.key)) this.anims.remove(anim.key)
        this.anims.create({ ...anim, frames: anim.frames.map((frame) => ({ key: asset.key, frame })) })
      }
    }
    this.malin = this.add.sprite(225, 462, asset.key).setOrigin(0.5, 1).setScale(0.36)
      .play(motion.walk)
    // Titian kecil dari ujung dermaga ke sisi kiri dek kapal.
    const ramp = this.add.graphics().setDepth(2)
    ramp.lineStyle(12, 0xa57543).lineBetween(385, 462, 570, 450)
    ramp.lineStyle(2, 0xecd4a0).lineBetween(385, 456, 570, 444)
    this.malin.setDepth(3)
    this.say('chapter1-04-menuju-kapal', 'Berbekal restu Ibu, Malin melangkah menuju kapal…')
    camera.fadeIn(650)
    this.tweens.add({ targets: this.malin, x: 390, duration: 1500, onComplete: () => {
      this.tweens.add({ targets: this.malin, x: 630, y: 450, duration: 2100, onComplete: () => {
        this.vessel.add(this.malin)
        this.malin.setPosition(-135, -85).setFlipX(true).play(motion.farewell)
        this.afterNarration(0, () => {
          this.say('chapter1-05-menoleh', 'Malin menoleh sekali lagi ke arah kampung halamannya.')
          this.afterNarration(2200, () => {
            ramp.destroy()
            this.malin.play(motion.idle)
            this.say('chapter1-06-perjalanan', 'Perjalanan panjang pun dimulai.')
            this.tweens.add({ targets: this.vessel, y: -5, angle: -0.6, duration: 1300, yoyo: true, repeat: -1, ease: 'Sine.InOut' })
            this.startJourney()
          })
        })
      } })
    } })
  }

  // Pelayaran: kapal tetap di tengah, dermaga dan kampung meluncur menjauh, laut dan langit mengalir, cahaya menghangat.
  startJourney() {
    const DURATION = 6500
    this.flow = 0.006
    this.sailing = true
    this.tweens.add({ targets: this, flow: 0.11, duration: DURATION, ease: 'Sine.In' })
    this.tweens.add({ targets: this.shore, x: -1100, duration: DURATION, ease: 'Sine.In' })
    this.tweens.add({ targets: this.boat, x: 840, duration: DURATION, ease: 'Sine.Out', onComplete: () => {
      this.sailing = false
      this.afterNarration(0, () => this.finishDeparture())
    } })
    const warm = this.add.rectangle(640, 360, 8000, 5000, 0xffa65a, 0).setDepth(20)
    this.tweens.add({ targets: warm, fillAlpha: 0.16, duration: DURATION })
    // Jejak buih di buritan.
    this.time.addEvent({ delay: 160, loop: true, callback: () => {
      if (!this.sailing) return
      const foam = this.add.image(this.boat.x - 280 + Phaser.Math.Between(-12, 12), 538 + Phaser.Math.Between(-4, 8), 'c2-fx-buih').setDepth(1.5).setScale(0.18 + Math.random() * 0.1).setAlpha(0.75)
      this.tweens.add({ targets: foam, x: foam.x - 340, alpha: 0, scaleX: foam.scaleX * 2.2, duration: 1800, onComplete: () => foam.destroy() })
    } })
    // Percik di haluan.
    this.time.addEvent({ delay: 220, loop: true, callback: () => {
      if (!this.sailing) return
      const drop = this.add.ellipse(this.boat.x + 285, 530, 7, 5, 0xffffff, 0.85).setDepth(2.2)
      this.tweens.add({ targets: drop, x: drop.x + Phaser.Math.Between(10, 40), y: drop.y - Phaser.Math.Between(14, 34), alpha: 0, duration: 520, ease: 'Quad.Out', onComplete: () => drop.destroy() })
    } })
  }

  update(time, delta) {
    if (!this.hullFoam) return
    this.flow ??= 0.006
    // Hanya tekstur air yang mengalir; bangunan dan dermaga tetap menyatu.
    this.ocean.tilePositionX += delta * this.flow
    this.farLand.tilePositionX += delta * this.flow * 0.08
    this.hullFoam.forEach((foam, i) => {
      if (!this.sailing) { foam.setAlpha(0); return }
      const phase = ((time / 2600) + i / this.hullFoam.length) % 1
      foam.setPosition(this.boat.x + 250 - phase * 520, 542 + (i % 2) * 5 + this.vessel.y * 0.6)
        .setScale(0.16 + (i % 3) * 0.03).setAlpha(Math.sin(Math.PI * phase) * 0.7)
    })
    const drift = delta / 1000
    for (const cloud of this.clouds) {
      cloud.x -= (cloud.speed + this.flow * 300) * drift
      if (cloud.x < -300) cloud.x = 1580
    }
    for (const gull of this.gulls ?? []) {
      gull.x -= gull.speed * drift
      gull.y += Math.sin(time / 700 + gull.speed) * 0.2
      if (gull.x < -120) gull.x = 1400
    }
    for (const spark of this.sparkles) {
      spark.x -= this.flow * 900 * drift
      if (spark.x < -30) spark.x = 1310
    }
  }

  // Selesai (atau dilewati): tandai Chapter 1 tamat dan buka layar hasil.
  finishDeparture() {
    if (this.departed) return
    this.departed = true
    this.narration?.stop()
    this.tweens.killAll()
    this.time.removeAllEvents()
    this.progress.set({ chapter1Completed: true })
    setAudioScene('ending')
    EventBus.emit('mission-state', { cinematic: true })
    EventBus.emit('chapter1-complete', structuredClone(this.progress.state))
  }

  say(id, caption) {
    if (this.departed) return
    this.narration = playNarration(id)
    EventBus.emit('mission-state', { cinematic: true, skippable: true, caption })
  }

  afterNarration(delay, callback) {
    this.time.delayedCall(delay, () => {
      if (this.narration?.active) this.afterNarration(100, callback)
      else callback()
    })
  }
}
