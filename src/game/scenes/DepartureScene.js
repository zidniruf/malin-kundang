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
    this.add.image(640, 300, 'c1-sky').setDisplaySize(4000, 1800).setDepth(-3)
    for (const [x, y, width] of [[245, 100, 340], [960, 75, 430]]) {
      this.add.image(x, y, 'c1-kit-cloud-large-01').setDisplaySize(width, width * 0.35).setAlpha(0.8).setDepth(-2)
    }
    this.ocean = this.add.tileSprite(640, 700, 4000, 570, 'c1-kit-ocean').setDepth(0)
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
            this.tweens.add({ targets: this.vessel, y: -3, angle: -0.35, duration: 1400, yoyo: true, repeat: -1, ease: 'Sine.InOut' })
            this.tweens.add({ targets: this.boat, x: 1030, y: 470, scale: 0.65, duration: 6500, ease: 'Sine.InOut', onComplete: () => {
              this.afterNarration(0, () => {
                this.progress.set({ chapter1Completed: true })
                setAudioScene('ending')
                EventBus.emit('mission-state', { cinematic: true })
                EventBus.emit('chapter1-complete', structuredClone(this.progress.state))
              })
            } })
          })
        })
      } })
    } })
  }

  update(_time, delta) {
    // Hanya tekstur air yang mengalir; bangunan dan dermaga tetap menyatu.
    this.ocean.tilePositionX += delta * 0.006
  }

  say(id, caption) {
    this.narration = playNarration(id)
    EventBus.emit('mission-state', { cinematic: true, caption })
  }

  afterNarration(delay, callback) {
    this.time.delayedCall(delay, () => {
      if (this.narration?.active) this.afterNarration(100, callback)
      else callback()
    })
  }
}
