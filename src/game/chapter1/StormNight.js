import Phaser from 'phaser'
import { preloadAsset } from '../preloadAsset'
import night from './night.json'
import { setAudioScene, playThunder } from '../../audio/backgroundAudio'

// Cinematic C (PRD §5.4): Malin tidur di dalam rumah saat badai. Latar dan sprite dari
// art-source/tools/build_chapter1_night.py; hujan, kilat, guncangan, dan pelita yang berkedip
// dibuat di sini.
//
// Adegan dipasang di dunia yang sama (bukan scene baru), di depan semua lapisan dan menutupi
// potongan dunia yang sedang dilihat kamera. Semua koordinat di bawah = piksel latar 1920x1080.
const base = import.meta.env.BASE_URL
const BG_KEY = 'c1-night-room'
const SLEEP_KEY = 'malin-sleep'
const RAIN_KEY = 'c1-night-rain'
const GLOW_KEY = 'c1-night-lamp-glow'
const DEPTH = 60 // di atas foreground dunia (10) dan filter waktu hari
const { background: BG, sleep: SLEEP } = night
const SLEEPER = { x: 395, y: 948 } // kiri-bawah sprite: kepala di bantal, badan di sepanjang tikar
const FRAMES = { breathe: [0, 1, 2, 1], startled: 3 }

// Urutan adegan (ms sejak layar terang).
const TIMELINE = { strike: 2300, wake: 2450, sleepAgain: 4700, distant: 6000, end: 7600 }

export function preloadStormNight(scene) {
  preloadAsset(scene, BG_KEY, `${base}assets/chapter-1/cinematic/rumah-dalam.webp`)
  preloadAsset(scene, SLEEP_KEY, `${base}assets/characters/malin/malin-sleep-spritesheet.png`, {
    frameWidth: SLEEP.frameWidth,
    frameHeight: SLEEP.frameHeight,
  })
}

function makeTextures(scene) {
  if (!scene.textures.exists(RAIN_KEY)) {
    // Garis hujan miring di atas transparan; diulang (TileSprite) dan digeser setiap frame.
    const size = 128
    const canvas = scene.textures.createCanvas(RAIN_KEY, size, size)
    const ctx = canvas.context
    const rng = new Phaser.Math.RandomDataGenerator(['hujan'])
    ctx.lineCap = 'round'
    for (let i = 0; i < 26; i++) {
      const x = rng.between(0, size)
      const y = rng.between(0, size)
      const length = rng.between(14, 26)
      ctx.strokeStyle = `rgba(200, 220, 255, ${rng.realInRange(0.25, 0.6).toFixed(2)})`
      ctx.lineWidth = rng.realInRange(1, 2)
      for (const dx of [0, -size, size]) {
        for (const dy of [0, -size, size]) {
          ctx.beginPath()
          ctx.moveTo(x + dx, y + dy)
          ctx.lineTo(x + dx - length * 0.3, y + dy + length)
          ctx.stroke()
        }
      }
    }
    canvas.refresh()
  }
  if (!scene.textures.exists(GLOW_KEY)) {
    const r = 128
    const canvas = scene.textures.createCanvas(GLOW_KEY, r * 2, r * 2)
    const gradient = canvas.context.createRadialGradient(r, r, 0, r, r, r)
    gradient.addColorStop(0, 'rgba(255, 210, 130, 0.9)')
    gradient.addColorStop(0.25, 'rgba(255, 170, 80, 0.35)')
    gradient.addColorStop(1, 'rgba(255, 150, 60, 0)')
    canvas.context.fillStyle = gradient
    canvas.context.fillRect(0, 0, r * 2, r * 2)
    canvas.refresh()
  }
}

export default class StormNight {
  constructor(scene) {
    this.scene = scene
    this.ready = scene.textures.exists(BG_KEY) && scene.textures.exists(SLEEP_KEY)
    this.timers = []
    if (!this.ready) return
    setAudioScene('storm')
    makeTextures(scene)
    if (!scene.anims.exists('malin-sleep')) {
      scene.anims.create({
        key: 'malin-sleep',
        frames: FRAMES.breathe.map((frame) => ({ key: SLEEP_KEY, frame })),
        frameRate: 1.6,
        repeat: -1,
      })
    }
    const at = (x, y) => [x - BG.width / 2, y - BG.height / 2] // koordinat latar → isi container
    const [wx0, wy0] = at(BG.window[0], BG.window[1])
    const ww = BG.window[2] - BG.window[0]
    const wh = BG.window[3] - BG.window[1]

    const bg = scene.add.image(0, 0, BG_KEY)
    this.rain = scene.add.tileSprite(wx0, wy0, ww, wh, RAIN_KEY).setOrigin(0, 0)
    this.windowFlash = scene.add.rectangle(wx0, wy0, ww, wh, 0xe8f0ff).setOrigin(0, 0).setAlpha(0)
    const [lx, ly] = at(BG.lamp[0], BG.lamp[1])
    this.glow = scene.add.image(lx, ly, GLOW_KEY).setBlendMode(Phaser.BlendModes.ADD).setScale(2.2).setAlpha(0.7)
    const [sx, sy] = at(SLEEPER.x, SLEEPER.y)
    this.malin = scene.add.sprite(sx, sy, SLEEP_KEY, 0).setOrigin(0, 1).setTint(0xead8c4).play('malin-sleep') // sedikit diredupkan: ruangan gelap
    // Kilat menerangi seluruh ruangan dari jendela.
    this.flash = scene.add.rectangle(0, 0, BG.width, BG.height, 0xdfe8ff).setAlpha(0)
    this.container = scene.add.container(0, 0, [bg, this.rain, this.windowFlash, this.glow, this.malin, this.flash])
      .setDepth(DEPTH)

    // Pelita berkedip pelan.
    this.flicker = scene.tweens.add({
      targets: this.glow, alpha: { from: 0.55, to: 0.8 }, scale: { from: 2.1, to: 2.3 },
      duration: 180, yoyo: true, repeat: -1, ease: 'Sine.InOut',
    })
    this.fit()
    scene.events.on(Phaser.Scenes.Events.UPDATE, this.update, this)
  }

  // Menutupi potongan dunia yang terlihat kamera (cover), pada ukuran layar apa pun.
  fit() {
    const view = this.scene.cameras.main.worldView
    const scale = Math.max(view.width / BG.width, view.height / BG.height)
    this.container.setPosition(view.centerX, view.centerY).setScale(scale)
  }

  update(_time, delta) {
    this.rain.tilePositionX += delta * 0.12
    this.rain.tilePositionY -= delta * 0.9
    this.fit()
  }

  later(ms, callback) {
    this.timers.push(this.scene.time.delayedCall(ms, callback))
  }

  strike(strength) {
    playThunder(strength / 0.6)
    const { scene } = this
    scene.tweens.chain({
      targets: [this.flash, this.windowFlash],
      tweens: [
        { alpha: { from: 0, to: strength }, duration: 60 },
        { alpha: 0.05, duration: 90 },
        { alpha: strength * 0.8, duration: 50 },
        { alpha: 0, duration: 420, ease: 'Quad.Out' },
      ],
    })
  }

  // Putar adegan sampai selesai lalu panggil `done`. Tanpa aset: langsung selesai.
  play(done) {
    if (!this.ready) {
      done()
      return
    }
    const camera = this.scene.cameras.main
    this.later(TIMELINE.strike, () => {
      this.strike(0.6)
      camera.shake(450, 0.006)
      // Angin dari jendela: pelita meredup sesaat.
      this.scene.tweens.add({ targets: this.glow, alpha: 0.25, duration: 160, yoyo: true, hold: 500 })
    })
    this.later(TIMELINE.wake, () => this.malin.stop().setFrame(FRAMES.startled))
    this.later(TIMELINE.sleepAgain, () => this.malin.play('malin-sleep'))
    this.later(TIMELINE.distant, () => this.strike(0.22))
    this.doneCallback = done
    this.later(TIMELINE.end, () => this.finishPlay())
  }

  finishPlay() {
    const done = this.doneCallback
    this.doneCallback = null
    done?.()
  }

  // Lewati: hentikan timeline dan langsung lanjut ke adegan berikutnya.
  skip() {
    if (!this.doneCallback) return
    for (const timer of this.timers) timer.remove(false)
    this.scene.tweens.killTweensOf([this.flash, this.windowFlash, this.glow])
    this.flash?.setAlpha(0)
    this.windowFlash?.setAlpha(0)
    this.finishPlay()
  }

  destroy(resetAudio = true) {
    if (resetAudio) setAudioScene('home')
    for (const timer of this.timers) timer.remove(false)
    this.scene.events.off(Phaser.Scenes.Events.UPDATE, this.update, this)
    this.flicker?.remove()
    this.container?.destroy()
  }
}
