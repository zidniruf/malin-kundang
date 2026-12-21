import Phaser from 'phaser'
import { EventBus } from '../EventBus'
import PlayerControls from '../PlayerControls'
import { preloadAsset } from '../preloadAsset'
import { malinAsset, malinAnimations } from '../malinAssets'
import { npcAssets, registerCharacterAnimations } from '../npcAssets'
import { CHAPTER_TWO_ASSETS } from '../chapter2/assets'
import { createChapterTwoState, CHAPTER_TWO_RULES, STAGE_LABELS, SAIL_DURATION } from '../chapter2/state'
import { MAX_HEALTH } from '../chapter1/chapter1State'
import { notify } from '../chapter1/virtue'
import { setAudioScene, playThunder, playNarration } from '../../audio/backgroundAudio'
import { SAIL, ROCKS, rockZ, rockHit, resolvedAt, buildSailView, renderSailView, splash } from '../chapter2/sailing'
import { INTRO, buildIntroView, renderIntroView } from '../chapter2/intro'

const WIDTH = 3000
const FLOOR = 600
const INTRO_DURATION = 9000 // pandangan haluan yang tenang sebelum karang muncul
const EPILOGUE_DURATION = 6500 // cinematic singkat: awak dan Malin merapikan muatan
const CARD_DURATION = 2600 // lama kartu waktu ("Hari 1", "Beberapa bulan kemudian…")
const LANDING = { switchAt: 6000, dialogAt: 7600 } // cinematic merapat: ganti gambar, lalu dialog kapten (ms)
// Babak B (berjualan ikan asin), posisi di dermaga:
const SAVE_KEY = 'malin-kundang.chapter1.save.v1'
// Semua tahap kini memakai kamera tetap: pelayaran dari haluan, pendaratan, dan lapak (sudut pandang Malin).
const isStallStage = stage => ['sell', 'complete'].includes(stage)
const isSailStage = stage => ['intro', 'crew', 'sail', 'aftermath', 'landing', 'sell', 'complete'].includes(stage)

const SPRITE_NPCS = () => [npcAssets.kapten, npcAssets.penjual, npcAssets.anak, npcAssets.nelayan]

// Pembeli lapak: tiga sheet HD per orang, frame 600×900 (kaki di y=881). Lihat docs/chapter2-asset-prompts/26.
const BUYER_IDS = ['ibu', 'pelaut', 'licik', 'anak', 'perahu']
const BUYER_FRAME = { frameWidth: 600, frameHeight: 900 }
const BUYER_SHEETS = {
  masuk: { walk: { frames: [0, 1, 2, 3, 4, 5, 6, 7], fps: 9, repeat: -1 } },
  bicara: {
    idle: { frames: [0, 1, 2, 3], fps: 3, repeat: -1, yoyo: true },
    talk: { frames: [4, 5, 6, 7], fps: 5, repeat: -1 },
    trade: { frames: [8, 9, 10, 11], fps: 4, repeat: 0 },
  },
  pergi: { away: { frames: [0, 1, 2, 3, 4, 5, 6, 7], fps: 9, repeat: -1 } },
}
// Sheet suasana dermaga lapak (tahap 2–3): camar dan kucing.
const AMBIENT_SHEETS = {
  'pov-camar': { frameWidth: 400, frameHeight: 400 },
  'pov-kucing': { frameWidth: 400, frameHeight: 400 },
  'fx-percik-haluan': { frameWidth: 512, frameHeight: 512 },
  'fx-asap': { frameWidth: 256, frameHeight: 256 },
  'fx-ikan-lompat': { frameWidth: 400, frameHeight: 400 },
}
const BUYER_SHEET_OF = { walk: 'masuk', idle: 'bicara', talk: 'bicara', trade: 'bicara', away: 'pergi' }

// Lima pembeli hari pertama, berurutan. `needsStock`: dilewati bila ikan sudah habis.
const BUYERS = [
  { name: 'Ibu Pembeli', asset: () => ({ id: 'ibu' }), needsStock: true, run: scene => scene.buyerHousewife() },
  { name: 'Pelaut', asset: () => ({ id: 'pelaut' }), needsStock: true, run: scene => scene.buyerSailor() },
  { name: 'Pedagang Licik', asset: () => ({ id: 'licik' }), needsStock: true, run: scene => scene.buyerSly() },
  { name: 'Anak Pelabuhan', asset: () => ({ id: 'anak', scale: 0.78 }), needsStock: true, run: scene => scene.buyerHungryChild() },
  { name: 'Tukang Perahu', asset: () => ({ id: 'perahu' }), needsStock: true, run: scene => scene.buyerBoatBuilder() },
]

export default class ChapterTwoScene extends Phaser.Scene {
  constructor(initialSave = null) {
    super('ChapterTwoScene')
    this.initialSave = initialSave
  }

  init(data = {}) {
    this.resumeSave = data.save ?? this.initialSave
    this.initialSave = null
    this.state = this.resumeSave ? structuredClone(this.resumeSave.state) : createChapterTwoState(data.progress)
    this.state.chapter2.stormElapsed ??= 0
    this.state.chapter2.stock ??= 6
    this.state.chapter2.buyerIndex ??= 0
    this.state.chapter2.sellStarted ??= false
    this.state.chapter2.rentPaid ??= false
    this.state.chapter2.restocked ??= false
    // Simpanan dari alur kuli dan antar pesanan dilanjutkan di lapak ikan asin.
    if (['arrival', 'work', 'trade'].includes(this.state.chapter2.stage)) {
      const done = this.state.chapter2.honestyResolved
      Object.assign(this.state.chapter2, { stage: 'sell', sellStarted: done, buyerIndex: done ? 5 : 0, rentPaid: done, restocked: done })
    }
    // Simpanan dari alur lama (badai di ruang muatan) dilanjutkan dari bagian sesudah badai.
    if (['storm', 'settling', 'cleanup'].includes(this.state.chapter2.stage)) this.state.chapter2.stage = 'aftermath'
    this.state.chapter2.shawl ??= 'dijaga'
    this.state.chapter2.remember ??= 0
    this.state.chapter2.shareChoice ??= null
    this.state.chapter2.coinChoice ??= null
    this.lines = []
    this.narration = null
    this.choices = null
    this.afterDialog = null
    this.target = null
    this.lastMission = ''
    this.completeEmitted = false
    this.shipClock = 0
    this.cinematicClock = 0
    this.lastThunder = -1
    this.epilogue = false // cinematic sesudah pilihan di akhir pelayaran
    this.introClock = 0 // waktu di dalam bagian intro (adegan samping)
    this.introPart = 1
    this.introDialog = false
    this.sailPhase = 'run' // 'practice' (latihan kemudi) | 'run' (karang datang)
    this.drill = { left: false, right: false }
    this.busy = false // pembeli sedang berjalan masuk/keluar
    this.landing = null
    this.landingDialog = false
    this.buyerSprite = null
    this.card = null // kartu waktu yang sedang tampil
    this.resolvedRocks = new Set()
    this.lastSailSave = this.state.chapter2.stormElapsed
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    this.raised = []
  }

  preload() {
    this.failed = false
    const onError = file => {
      this.failed = true
      EventBus.emit('game-error', `Aset Chapter 2 gagal dimuat: ${file.key}. Muat ulang halaman untuk mencoba lagi.`)
    }
    this.load.on('loaderror', onError)
    this.load.once('complete', () => this.load.off('loaderror', onError))
    for (const name of ['sail-sea', 'rock-0', 'rock-1', 'rock-2', 'fx-splash', 'h-kapal-depan', 'h-layar', 'h-roda', 'fx-ombak-0', 'fx-ombak-1', 'fx-ombak-2', 'fx-riak-kiri', 'fx-riak-kanan', 'h-tangan-kiri-tangan', 'h-tangan-kiri-lengan', 'h-tangan-kanan-tangan', 'h-tangan-kanan-lengan', 'cin-leave-village-bg', 'cin-leave-ship', 'cin-deck-shawl', 'cin-arrive-port', 'cin-disembark', 'pov-stall-bg', 'pov-stall-meja', 'pov-stall-tangan', 'pov-lapak-t2', 'pov-lapak-t3', 'fx-sinar', 'fx-flare', 'ship-wake', 'fx-buih', 'fx-ombak-depan']) preloadAsset(this, `c2-${name}`, CHAPTER_TWO_ASSETS[name])
    preloadAsset(this, malinAsset.key, malinAsset.url, malinAsset)
    for (const asset of SPRITE_NPCS()) preloadAsset(this, asset.key, asset.url, asset)
    for (const [name, frame] of Object.entries(AMBIENT_SHEETS)) preloadAsset(this, `c2-${name}`, CHAPTER_TWO_ASSETS[name], frame)
    for (const n of BUYER_IDS) for (const k of Object.keys(BUYER_SHEETS)) preloadAsset(this, `c2-pov-g-${n}-${k}`, CHAPTER_TWO_ASSETS[`pov-g-${n}-${k}`], BUYER_FRAME)
  }

  create() {
    if (this.failed) return
    for (const anim of malinAnimations) {
      if (!this.anims.exists(anim.key)) this.anims.create({ ...anim, frames: anim.frames.map(frame => ({ key: malinAsset.key, frame })) })
    }
    for (const asset of SPRITE_NPCS()) registerCharacterAnimations(this, asset)
    const loop = (key, texture, frames, fps, extra = {}) => {
      if (!this.anims.exists(key)) this.anims.create({ key, frames: frames.map(frame => ({ key: texture, frame })), frameRate: fps, repeat: -1, ...extra })
    }
    loop('pov-camar', 'c2-pov-camar', [0, 1, 2, 3, 4, 5, 6, 7], 8)
    loop('intro-percik', 'c2-fx-percik-haluan', [0, 1, 2, 3], 6)
    loop('intro-asap', 'c2-fx-asap', [0, 1, 2, 3, 4, 5], 5)
    loop('pov-kucing-duduk', 'c2-pov-kucing', [0, 1, 2, 3], 3, { yoyo: true })
    loop('pov-kucing-diam', 'c2-pov-kucing', [0], 1)
    for (const n of BUYER_IDS) {
      for (const [k, anims] of Object.entries(BUYER_SHEETS)) {
        for (const [name, cfg] of Object.entries(anims)) {
          const key = `pov-${n}-${name}`
          if (!this.anims.exists(key)) this.anims.create({ key, frames: cfg.frames.map(frame => ({ key: `c2-pov-g-${n}-${k}`, frame })), frameRate: cfg.fps, repeat: cfg.repeat, yoyo: Boolean(cfg.yoyo) })
        }
      }
    }
    this.decor = this.add.container(0, 0)
    this.colliders = this.physics.add.staticGroup()
    this.addPlatform(WIDTH / 2, FLOOR + 25, WIDTH, 50)
    const spawn = { ...(this.resumeSave?.player ?? { x: 160, y: FLOOR, face: 1 }) }
    spawn.x = 160 // Malin tidak terlihat di tahap mana pun: semua tahap memakai sudut pandangnya
    this.player = this.physics.add.sprite(spawn.x, FLOOR - 8, malinAsset.key, 0)
      .setOrigin(0.5, 1).setScale(0.53).setDepth(10).setCollideWorldBounds(true)
    this.player.body.setSize(100, 252, false).setOffset(90, 12)
    this.player.setFlipX(spawn.face < 0)
    this.physics.world.setBounds(55, 0, WIDTH - 110, 850)
    this.physics.add.collider(this.player, this.colliders)
    this.controls = new PlayerControls(this)
    this.choiceHandler = index => this.choose(index)
    EventBus.on('chapter2-choice', this.choiceHandler)
    this.skipHandler = () => this.skipCinematic()
    EventBus.on('chapter2-skip', this.skipHandler)
    this.fit = () => {
      const camera = this.cameras.main
      if (isSailStage(this.state.chapter2.stage)) {
        // Pandangan haluan: kamera diam, semua objek diletakkan di koordinat layar (sailing.js).
        camera.stopFollow().removeBounds()
        camera.setZoom(1).setScroll(0, 0)
        return
      }
      const zoom = Math.max(this.scale.width / 1280, this.scale.height / 720)
      camera.setZoom(zoom).setBounds(0, 0, WIDTH, 850)
      camera.startFollow(this.player, true, 0.12, 0)
      camera.centerOnY(FLOOR - (this.scale.height / zoom) * 0.32)
      this.fitBackgrounds()
    }
    this.fit()
    this.scale.on('resize', this.fit)
    this.events.once('shutdown', () => {
      this.narration?.stop()
      this.controls.destroy()
      EventBus.off('chapter2-choice', this.choiceHandler)
      EventBus.off('chapter2-skip', this.skipHandler)
      this.scale.off('resize', this.fit)
    })
    this.buildEnvironment()
    this.emitState()
    EventBus.emit('climb-state', { available: false, climbing: false })
    EventBus.emit('game-ready')
    EventBus.emit('npcs-ready')
    this.cameras.main.fadeIn(450)
    if (this.state.chapter2.stage === 'intro') this.narration = playNarration('chapter2-01-pengantar')
    if (!this.resumeSave) this.autosave()
    this.publishMission()
    const c = this.state.chapter2
    if (c.stage === 'sail') {
      this.resolvedRocks = resolvedAt(c.stormElapsed)
      this.sailPhase = c.stormElapsed > 0 ? 'run' : 'practice'
    }
    if (c.stage === 'aftermath') this.resumeAftermath()
    if (c.stage === 'sell') this.resumeSell()
  }

  addPlatform(x, y, width, height) {
    const platform = this.add.rectangle(x, y, width, height, 0, 0)
    this.colliders.add(platform)
    platform.body.updateFromGameObject()
    return platform
  }

  art(key, x, y, width, originY = 1) {
    const image = this.add.image(x, y, key).setOrigin(0.5, originY)
    image.setScale(width / image.width)
    this.decor.add(image)
    return image
  }

  npc(asset, x, scale = 0.66) {
    const sprite = this.add.sprite(x, FLOOR, asset.key).setOrigin(0.5, 1).setScale(scale).play(asset.anims.idle.key)
    this.decor.add(sprite)
    return sprite
  }

  buildEnvironment() {
    this.decor.removeAll(true)
    this.backgrounds = []
    this.sail = null
    this.intro = null
    this.landing = null
    // Only raised obstacles are replaced; the continuous walking surface remains.
    for (const body of this.raised ?? []) { this.colliders.remove(body, true, true) }
    this.raised = []
    const stage = this.state.chapter2.stage
    setAudioScene(stage === 'landing' || isStallStage(stage) ? 'chapter2-port' : stage === 'sail' ? 'chapter2-storm' : 'chapter2-sea')
    this.cameras.main.setBackgroundColor('#1b0f1f').setRotation(0)
    // Malin tidak terlihat saat berlayar: kamera menghadap laut dari haluan dan Malin memegang kemudi.
    this.player.setVisible(false)
    this.player.body.enable = false
    this.buyer = null
    this.stall = null
    if (isStallStage(stage)) {
      this.buildStallView()
    } else if (stage === 'landing') {
      this.physics.world.setBounds(55, 0, WIDTH - 110, 850)
      this.buildLandingView()
    } else if (stage === 'intro') {
      buildIntroView(this)
      this.intro.part = this.introPart
    } else {
      this.physics.world.setBounds(55, 0, WIDTH - 110, 850)
      buildSailView(this)
    }
    this.decor.setDepth(0)
    this.fitBackgrounds()
    this.updateSailView()
  }

  background(key, top) {
    const image = this.art(key, 640, top, 1280, 0).setScrollFactor(0)
    this.backgrounds.push({ image, top })
  }

  fitBackgrounds() {
    const camera = this.cameras.main
    // Zoom acts around the viewport center even for scrollFactor=0 objects.
    // Compensate for that offset so Scale.EXPAND cannot uncover a screen edge.
    const offsetX = (camera.width - camera.width / camera.zoom) / 2
    const offsetY = (camera.height - camera.height / camera.zoom) / 2
    for (const { image, top } of this.backgrounds ?? []) image.setPosition(offsetX + 640, offsetY + top)
  }

  emitState() { EventBus.emit('chapter1-state', structuredClone(this.state)) }

  patch(patch) {
    this.state.chapter2 = { ...this.state.chapter2, ...patch }
    this.emitState()
  }

  award(id) {
    if (this.state.chapter2.awards.includes(id)) return
    for (const [key, points] of Object.entries(CHAPTER_TWO_RULES[id])) this.state.virtue[key] += points
    this.patch({ awards: [...this.state.chapter2.awards, id] })
    const labels = { peduli: 'Peduli', jujur: 'Jujur', bakti: 'Bakti', rendahHati: 'Rendah Hati' }
    notify(Object.entries(CHAPTER_TWO_RULES[id]).map(([key, points]) => `+${points} ${labels[key]}`).join(' • '))
  }

  say(lines, after = null) {
    this.lines = lines.map(([name, text]) => ({ name, text }))
    this.afterDialog = after
    this.controls.reset()
    this.player.setVelocityX(0)
    this.publishMission()
  }

  nextLine() {
    this.lines.shift()
    if (!this.lines.length) {
      const after = this.afterDialog
      this.afterDialog = null
      after?.()
    }
    this.publishMission()
  }

  offer(options) {
    this.choices = options
    this.controls.reset()
    this.publishMission()
  }

  choose(index) {
    if (!Number.isInteger(index) || !this.choices?.[index] || !this.scene.isActive()) return
    const action = this.choices[index].action
    this.choices = null
    this.controls.reset()
    action()
    this.publishMission()
  }

  changeStage(stage, spawnX = this.player.x) {
    this.skipping = false
    if (!['intro', 'crew'].includes(stage)) {
      this.narration?.stop()
      this.narration = null
    }
    this.patch({ stage })
    this.player.setPosition(spawnX, FLOOR - 8).setVelocity(0, 0)
    this.fit()
    if (!isSailStage(stage)) this.cameras.main.centerOnX(spawnX)
    this.cinematicClock = 0
    this.shipClock = 0
    this.lastThunder = -1
    this.epilogue = false
    this.buildEnvironment()
    this.autosave()
  }

  // Dari intro samping ke pandangan haluan yang tenang.
  startCrew() {
    this.cameras.main.fadeOut(400)
    this.time.delayedCall(450, () => {
      this.changeStage('crew')
      this.cameras.main.fadeIn(500)
    })
  }

  // Dari cinematic pembuka ke tantangan mengemudi.
  startSail() {
    this.changeStage('sail')
    this.sail.heading = 0; this.sail.passed.clear()
    this.resolvedRocks = new Set()
    this.lastSailSave = 0
    this.sailPhase = 'practice'
    this.drill = { left: false, right: false }
    this.patch({ stormElapsed: 0 })
    this.say([
      ['Kapten', 'Pegang kemudinya, Malin! Kita memasuki perairan berkarang. Coba belokkan kapal ke kiri dan ke kanan dulu.'],
      ['Malin', 'Baik, Kapten. Malin sudah memegangnya erat.'],
    ])
  }

  // Latihan kemudi: pemain harus membelokkan kapal ke kedua sisi sebelum karang pertama muncul.
  updateDrill() {
    const view = this.sail
    if (view.heading <= -SAIL.drill) this.drill.left = true
    if (view.heading >= SAIL.drill) this.drill.right = true
    if (this.drill.left && this.drill.right) {
      this.sailPhase = 'run'
      this.say([
        ['Kapten', 'Bagus, kemudimu patuh! Nah, karang pertama sudah terlihat. Jaga haluan, hindari semuanya!'],
        ['Malin', 'Siap, Kapten!'],
      ])
    }
  }

  updateSailing(input, delta) {
    const c = this.state.chapter2
    const step = Math.min(delta, 80)
    if (c.stage === 'intro') this.updateIntro(input, step)
    else if (c.stage === 'crew') {
      this.cinematicClock += step
      if (this.cinematicClock > 4500 && this.lastThunder < 0) { setAudioScene('chapter2-storm'); this.lastThunder = 0 }
      if (this.cinematicClock > 7000 && this.lastThunder === 0) {
        playThunder(0.8)
        if (!this.reducedMotion) this.cameras.main.flash(260, 255, 210, 170)
        this.lastThunder = 1
      }
      if (this.cinematicClock >= INTRO_DURATION) this.startSail()
    } else if (c.stage === 'sail') {
      const view = this.sail
      view.steer = Phaser.Math.Linear(view.steer, input.direction, Math.min(1, step / 120))
      // Makin mendekati batas, makin pelan: kemudi "mentok" dengan halus, bukan berbelok terus lalu berhenti tiba-tiba.
      const edge = Math.abs(view.heading) / SAIL.maxHeading
      const toward = Math.sign(view.heading) === input.direction
      const ease = toward ? Math.max(0, 1 - edge ** 3) : 1
      view.heading = Phaser.Math.Clamp(view.heading + input.direction * SAIL.speed * ease * step / 1000, -SAIL.maxHeading, SAIL.maxHeading)
      // Hentakan kecil saat kemudi mencapai batas.
      if (edge >= 0.93 && toward && !view.atLimit) { view.atLimit = true; view.bump = 1 }
      if (edge < 0.85 || !toward) view.atLimit = false
      view.bump = Math.max(0, (view.bump || 0) - step / 450)
      if (this.sailPhase === 'practice') { this.updateDrill(); this.updateSailView(); return }
      c.stormElapsed = Math.min(SAIL_DURATION, c.stormElapsed + step)
      for (const rock of ROCKS) {
        if (this.resolvedRocks.has(rock.id) || rockZ(rock, c.stormElapsed) < SAIL.hitZ) continue
        this.resolvedRocks.add(rock.id)
        if (rockHit(rock, view.heading)) this.hitRock(rock)
      }
      if (c.stormElapsed - this.lastSailSave >= 5000) { this.lastSailSave = c.stormElapsed; this.autosave() }
      if (c.stage === 'sail' && c.stormElapsed >= SAIL_DURATION) this.endSail()
    } else if (c.stage === 'landing') {
      this.updateLanding()
    } else if (this.epilogue) {
      this.cinematicClock += step
      if (this.cinematicClock >= EPILOGUE_DURATION) this.arriveAtPort()
    }
    this.updateSailView()
  }

  // Adegan samping: bagian 1 kapal meninggalkan kampung, bagian 2 Malin dan kapten di geladak.
  updateIntro(input, step) {
    const view = this.intro
    this.introClock += step
    if (this.introPart === 1) {
      if (input.interactPressed) this.introClock = INTRO.leaveDuration // lewati ke adegan berikutnya
      if (this.introClock >= INTRO.leaveDuration) {
        this.introPart = 2
        this.introClock = 0
        this.cameras.main.fadeOut(350)
        this.time.delayedCall(400, () => {
          this.cameras.main.fadeIn(450)
          if (this.intro) this.intro.part = 2
        })
      }
    } else if (!this.introDialog && this.introClock >= INTRO.dialogAt) {
      this.introDialog = true
      this.say([
        ['Kapten', 'Sejak pagi kau memandangi kain itu, Malin.'],
        ['Malin', 'Selendang dari Ibu, Kapten. Kata Ibu, laut akan menjagaku bila aku menjaga pesannya.'],
        ['Kapten', 'Ibumu bijak. Laut itu guru, Nak. Hari ini kau belajar memegang kemudi.'],
        ['Malin', 'Malin siap, Kapten!'],
      ], () => this.startCrew())
    }
    view.clock = this.introClock
    view.part = this.introPart
  }

  updateSailView() {
    const c = this.state.chapter2
    if (this.intro) { renderIntroView(this); return }
    if (this.landing) { this.renderLanding(); return }
    if (this.stall) { this.renderStall(); return }
    if (!this.sail) return
    const steer = this.sail.steer
    // Badai menguat: ringan saat tenang di haluan, naik selama tantangan, lalu mereda sesudahnya.
    const storm = c.stage === 'crew' ? Phaser.Math.Clamp(this.cinematicClock / INTRO_DURATION, 0, 1) * 0.5
      : c.stage === 'sail' ? 0.5 + 0.5 * Phaser.Math.Clamp(c.stormElapsed / SAIL_DURATION, 0, 1)
        : Math.max(0, 1 - this.cinematicClock / EPILOGUE_DURATION)
    // Malin melangkah ke kemudi di awal adegan haluan.
    const helmIn = c.stage === 'crew' ? Phaser.Math.Clamp((this.cinematicClock - 400) / 2200, 0, 1) : 1
    this.cameras.main.setRotation(this.reducedMotion ? 0 : Math.sin(this.shipClock / 900) * (0.002 + 0.007 * storm) - steer * 0.018)
    this.sailLayout = renderSailView(this, { elapsed: c.stage === 'sail' && this.sailPhase === 'run' ? c.stormElapsed : -1, steer, storm, clock: this.shipClock, helmIn })
  }

  hitRock(rock) {
    splash(this, this.sailLayout, rock, this.sail.heading)
    if (!this.reducedMotion) this.cameras.main.shake(260, 0.012)
    this.state.health -= 1
    if (this.state.health <= 0) {
      // Awak menolong Malin; tantangan diulang dari awal dengan nyawa penuh.
      this.state.health = MAX_HEALTH
      this.state.chapter2.stormElapsed = 0
      this.sail.heading = 0; this.sail.passed.clear()
      this.resolvedRocks = new Set()
      this.lastSailSave = 0
      this.autosave()
      notify('Awak menolong Malin. Coba lagi dan hindari karangnya sampai badai reda.')
    } else {
      notify('Kapal menabrak karang • Belokkan kapal ke sisi yang kosong.')
    }
    this.emitState()
  }

  endSail() {
    this.changeStage('aftermath')
    this.say([
      ['Awak Kapal', 'Kita selamat! Kau mengemudi dengan baik, Malin.'],
      ['Awak Kapal', 'Tapi dua karung kami dan bekalmu terlempar di geladak. Mana yang kau rapikan lebih dulu?'],
    ], () => this.offerCrewChoice())
  }

  offerCrewChoice() {
    this.offer([
      { text: 'Karung awak dulu. Bekalku bisa menunggu.', action: () => {
        this.patch({ crewChoice: 'crew' })
        this.award('crewFirst')
        this.say([['Awak Kapal', 'Anak baik! Kami tak akan lupa ini.']], () => this.startEpilogue())
      } },
      { text: 'Bekalku dulu. Itu pemberian Ibu.', action: () => {
        this.patch({ crewChoice: 'own' })
        this.say([['Awak Kapal', 'Baiklah… tapi karung kami masih menunggu, Nak.']], () => this.startEpilogue())
      } },
    ])
  }

  // Memuat simpanan di tahap sesudah badai: ulangi pilihan, atau lanjutkan ke cinematic bila sudah memilih.
  resumeAftermath() {
    if (this.state.chapter2.crewChoice) this.startEpilogue()
    else this.say([['Awak Kapal', 'Tapi dua karung kami dan bekalmu terlempar di geladak. Mana yang kau rapikan lebih dulu?']], () => this.offerCrewChoice())
  }

  startEpilogue() {
    this.epilogue = true
    this.cinematicClock = 0
    this.autosave()
    this.publishMission()
  }

  // Sesudah cinematic merapikan muatan: kapal merapat (gambar), lalu Malin turun ke dermaga.
  arriveAtPort() {
    this.epilogue = false
    this.cameras.main.fadeOut(400)
    this.time.delayedCall(450, () => {
      this.changeStage('landing')
      this.landingDialog = false
      this.cameras.main.fadeIn(450)
    })
  }

  // Tombol "Lewati" pada cinematic: kartu waktu, pembuka, perjalanan tenang, epilog muatan, dan tiba di pelabuhan.
  skipCinematic() {
    if (this.skipping || this.busy || !this.scene.isActive()) return
    const c = this.state.chapter2
    if (this.card) { this.card.clock = CARD_DURATION; return }
    if (c.stage === 'intro') {
      if (this.introPart === 1) { this.introClock = INTRO.leaveDuration; return }
      this.skipping = true
      this.introDialog = true
      this.lines = []; this.afterDialog = null
      this.startCrew()
    } else if (c.stage === 'crew') {
      this.cinematicClock = INTRO_DURATION
    } else if (c.stage === 'aftermath' && this.epilogue) {
      this.cinematicClock = EPILOGUE_DURATION
    } else if (c.stage === 'landing') {
      this.skipping = true
      this.landingDialog = true
      this.lines = []; this.afterDialog = null
      this.leaveShip()
    }
  }

  isShipCinematic() {
    const c = this.state.chapter2
    return c.stage === 'crew' || (c.stage === 'intro' && !this.lines.length) || (c.stage === 'aftermath' && this.epilogue) || (c.stage === 'landing' && !this.lines.length)
  }

  // ---------- Babak B: merintis ----------

  // Kartu waktu singkat di layar; `after` dipanggil setelah selesai.
  showCard(text, after) {
    this.card = { text, clock: 0, after }
    this.controls.reset()
    this.publishMission()
  }

  // ---------- Pendaratan dan lapak ikan asin ----------

  // Lapak dari sudut pandang Malin (kamera tetap, menghadap dermaga), seperti tampilan kemudi.
  // Lapisan: latar dermaga, pembeli (berjalan dari cakrawala), meja dan dagangan, lalu tangan Malin.
  buildStallView() {
    const add = object => { object.setScrollFactor(0); this.decor.add(object); return object }
    const still = (key, origin = [0.5, 1]) => add(this.add.image(0, 0, key).setOrigin(...origin))
    const bg = still('c2-pov-stall-bg')
    // Suasana dermaga (di bawah pembeli): camar, kucing. Pembeli disisipkan setelahnya.
    const ambient = {
      camar: add(this.add.sprite(0, 0, 'c2-pov-camar').setOrigin(0.5, 0.5).setVisible(false).play('pov-camar')),
      kucing: add(this.add.sprite(0, 0, 'c2-pov-kucing').setOrigin(0.5, 1).setVisible(false).play(this.reducedMotion ? 'pov-kucing-diam' : 'pov-kucing-duduk')),
    }
    this.stall = {
      bg, ambient,
      counter: still('c2-pov-stall-meja'),
      // Lapisan tambahan dibelah dua: irisan atas (atap, lampion, rak) selalu di atas layar, irisan bawah (meja) di bawah.
      t2: [still('c2-pov-lapak-t2', [0.5, 0]), still('c2-pov-lapak-t2')],
      t3: [still('c2-pov-lapak-t3', [0.5, 0]), still('c2-pov-lapak-t3')],
      hands: still('c2-pov-stall-tangan').setVisible(false),
      handsUp: 0,
    }
  }

  // Tahap lapak 1–3 (lihat docs/chapter2-asset-prompts/27): lapisan barang dan suasana bertambah. Layar memudar saat berganti.
  setLapakLevel(level) {
    this.cameras.main.fadeOut(350)
    this.time.delayedCall(380, () => {
      this.patch({ lapakLevel: level })
      this.cameras.main.fadeIn(500)
    })
  }

  // Posisi suasana dermaga dari jam scene (tanpa tween). Koordinat dalam kanvas 2400×1600.
  renderAmbient(sc, W, H, base) {
    const level = this.state.chapter2.lapakLevel ?? 1
    const a = this.stall.ambient
    const t = this.shipClock
    const move = !this.reducedMotion
    const at = (x, y) => [W / 2 + (x - 1200) * sc, base - (1600 - y) * sc]
    a.camar.setVisible(level >= 2 && move)
    if (a.camar.visible) {
      const p = (t / 16000) % 1
      a.camar.setPosition(...at(-200 + p * 2800, 560 + Math.sin(t / 900) * 40)).setScale(0.42 * sc)
    }
    a.kucing.setVisible(level >= 3).setPosition(...at(1790, 1255)).setScale(0.5 * sc)
  }

  renderStall() {
    const view = this.stall
    const W = this.scale.width
    const H = this.scale.height
    const sc = Math.max(W / 2400, H / 1600) // kanvas 2400×1600, menempel di dasar layar
    // Kanvas lebih tinggi dari layar. Tahap 1–2: dasar menempel di bawah layar (meja setinggi mungkin); tahap 3: sedikit turun supaya atap kain terlihat.
    const base = H // latar dan meja menempel di dasar layar
    view.bg.setPosition(W / 2, base).setScale(sc)
    view.counter.setPosition(W / 2, base).setScale(sc)
    const level = this.state.chapter2.lapakLevel ?? 1
    // Kanvas lebih tinggi dari layar (selisih `cut`): pita tengah dibuang, jadi irisan atas dan bawah bertemu di tengah layar.
    const cut = Math.max(0, 1600 * sc - H) / sc // piksel kanvas yang terpotong
    const mid = 800
    const place = ([top, bottom], visible) => {
      top.setVisible(visible).setPosition(W / 2, 0).setScale(sc).setCrop(0, 0, 2400, mid - cut / 2)
      bottom.setVisible(visible).setPosition(W / 2, H).setScale(sc).setCrop(0, mid + cut / 2, 2400, 1600 - mid - cut / 2)
    }
    place(view.t2, level >= 2)
    place(view.t3, level >= 3)
    this.renderAmbient(sc, W, H, base)
    // Tangan terulur sebentar saat transaksi; naik dari bawah meja.
    const handScale = sc * 0.9
    view.hands.setVisible(view.handsUp > 0.01).setScale(handScale)
      .setPosition(W / 2, H + (1 - view.handsUp) * 900 * handScale + 0.06 * H)
    const buyer = this.buyer
    if (buyer) {
      // Dari ujung dermaga (kecil, di cakrawala) berjalan mendekat sampai berdiri di balik meja.
      const t = buyer.u
      const near = Phaser.Math.Easing.Sine.In(t)
      const feetY = Phaser.Math.Linear(690, 1440, near)
      const size = Phaser.Math.Linear(0.06, 0.96, near) * (buyer.asset.scale ?? 1) // frame 900 tinggi, tubuh ±870
      // Di layar sangat lebar `sc` mengikuti lebar dan pembeli menjulang sampai tertutup atap; batasi terhadap tinggi layar.
      const scBuyer = Math.min(sc, (H / 1600) * 1.15)
      buyer.sprite.setScale(size * scBuyer).setPosition(W / 2, base - (1600 - feetY) * sc).setAlpha(Math.min(1, t * 6))
      this.playBuyer(buyer)
    }
  }

  // Pilih animasi pembeli: masuk, pergi, transaksi, bicara (saat dialognya tampil), atau diam bernapas.
  playBuyer(buyer) {
    const speaking = this.lines?.length && this.lines[0].name !== 'Malin'
    const mode = buyer.mode === 'away' ? 'away' : buyer.u < 1 ? 'walk' : buyer.trading ? 'trade' : speaking ? 'talk' : 'idle'
    if (buyer.playing === mode) return
    buyer.playing = mode
    buyer.sprite.setTexture(`c2-pov-g-${buyer.asset.id}-${BUYER_SHEET_OF[mode]}`).play(`pov-${buyer.asset.id}-${mode}`)
  }

  // Pembeli berjalan dari ujung dermaga ke depan meja; `done` dipanggil setelah tiba.
  walkInBuyer(asset, done) {
    const sprite = this.add.sprite(-500, 0, `c2-pov-g-${asset.id}-masuk`).setOrigin(0.5, 881 / 900).setScrollFactor(0).setAlpha(0)
    this.decor.addAt(sprite, 3) // di atas latar dan 2 objek suasana dermaga (indeks 1–2), di bawah meja
    const state = { sprite, asset, u: 0 }
    this.buyer = state
    this.busy = true
    this.tweens.add({
      targets: state, u: 1, duration: 3200, ease: 'Sine.out',
      onComplete: () => { this.busy = false; done() },
    })
  }

  // Pembeli berbalik pergi: mundur ke dermaga sambil memudar.
  walkOutBuyer(done) {
    const state = this.buyer
    if (!state) { done(); return }
    this.busy = true
    state.mode = 'away'
    this.tweens.add({
      targets: state, u: 0, duration: 2200, ease: 'Sine.in',
      onComplete: () => { state.sprite.destroy(); this.buyer = null; this.busy = false; done() },
    })
  }

  // Tangan Malin terulur menyerahkan ikan / menerima koin, pembeli ikut bergerak.
  offerGoods() {
    const view = this.stall
    if (!view) return
    this.tweens.killTweensOf(view)
    this.tweens.add({ targets: view, handsUp: 1, duration: 450, ease: 'Sine.out', yoyo: true, hold: 700 })
    const b = this.buyer
    if (b && b.u >= 1) {
      b.trading = true
      this.time.delayedCall(2200, () => { if (this.buyer === b) b.trading = false })
    }
  }

  buildLandingView() {
    const make = key => {
      const image = this.add.image(0, 0, key).setOrigin(0.5).setScrollFactor(0)
      this.decor.add(image)
      return image
    }
    this.landing = { arrive: make('c2-cin-arrive-port'), leave: make('c2-cin-disembark').setAlpha(0) }
  }

  // Dua lukisan bergantian dengan zoom pelan (Ken Burns): kapal merapat, lalu Malin menuruni papan titian.
  renderLanding() {
    const view = this.landing
    const W = this.scale.width
    const H = this.scale.height
    const t = this.shipClock
    const cover = (image, extra) => image.setPosition(W / 2, H / 2).setScale(Math.max(W / image.width, H / image.height) * (1 + extra))
    const move = !this.reducedMotion
    cover(view.arrive, move ? 0.08 * Math.min(1, t / LANDING.switchAt) : 0)
    cover(view.leave, move ? 0.07 * Phaser.Math.Clamp((t - LANDING.switchAt) / 9000, 0, 1) : 0)
    view.leave.setAlpha(Phaser.Math.Clamp((t - LANDING.switchAt) / 700, 0, 1))
  }

  updateLanding() {
    if (this.shipClock < LANDING.dialogAt || this.landingDialog) return
    this.landingDialog = true
    this.say([
      ['Kapten', 'Pelabuhan sudah terlihat. Terima kasih sudah membantu, Malin!'],
      ['Kapten', 'Kapal ini hanya sampai di sini, Nak. Selebihnya jalanmu sendiri.'],
      ['Malin', 'Terima kasih, Kapten. Malin akan menjual ikan asin bekal dari Ibu dan bekerja dengan jujur.'],
    ], () => this.leaveShip())
  }

  leaveShip() {
    this.cameras.main.fadeOut(400)
    this.time.delayedCall(450, () => {
      this.changeStage('sell', 520)
      this.cameras.main.fadeIn(450)
      this.startSelling()
    })
  }

  // ---------- Babak B: berjualan ikan asin ----------

  startSelling() {
    const hasFish = this.state.inventory.includes('bekalIkan')
    this.patch({ stock: hasFish ? 6 : 4, buyerIndex: 0, sellStarted: true })
    this.say([
      ['Bu Pedagang', 'Anak baru, ya? Ikan asin di keranjangmu itu pasti laku di sini. Gelarlah tikarmu di situ.'],
      ['Bu Pedagang', 'Sewa tempatnya satu koin, kau bayar kalau dagangmu sudah laku. Harga pasar dua koin seikat.'],
      ['Malin', 'Baik, Bu. Ini bekal dari Ibu, tapi Malin akan menjualnya dengan jujur.'],
    ], () => this.showCard('Hari 1', () => this.nextBuyer()))
  }

  resumeSell() {
    const c = this.state.chapter2
    if (c.coinChoice) this.finishChapter()
    else if (c.restocked) this.monthsLater()
    else if (c.buyerIndex >= 5) this.endOfDay()
    else if (!c.sellStarted) this.startSelling()
    else this.nextBuyer()
  }

  // Pembeli berjalan ke depan meja; pilihan Malin menentukan akibatnya.
  nextBuyer() {
    const c = this.state.chapter2
    if (c.buyerIndex >= 5) { this.endOfDay(); return }
    const buyer = BUYERS[c.buyerIndex]
    this.walkInBuyer(buyer.asset(), () => {
      if (this.state.chapter2.stock <= 0) {
        this.say([[buyer.name, 'Oh, ikannya sudah habis? Sayang sekali, Nak. Lain kali ya.']], () => this.dismissBuyer())
      } else buyer.run(this)
    })
  }

  // Menjual `ikat` ikat dengan total `koin` koin (jumlah dibatasi stok).
  sell(ikat, koin) {
    const stock = this.state.chapter2.stock
    const sold = Math.min(ikat, stock)
    this.state.coins += koin
    this.patch({ stock: stock - sold })
    this.offerGoods()
    if (koin) notify(`+${koin} Koin • ${sold} ikat terjual`)
    else if (sold) notify(`${sold} ikat ikan diberikan`)
  }

  dismissBuyer() {
    this.patch({ buyerIndex: this.state.chapter2.buyerIndex + 1 })
    this.autosave()
    this.walkOutBuyer(() => this.nextBuyer())
  }

  buyerHousewife() {
    this.say([
      ['Ibu Pembeli', 'Ikan asinmu kelihatan bagus, Nak. Berapa seikat?'],
      ['Malin', 'Dua koin seikat, Bu.'],
    ], () => this.offer([
      { text: 'Jual seikat dengan dua koin.', action: () => {
        this.sell(1, 2)
        this.say([['Ibu Pembeli', 'Harga yang pantas. Terima kasih, Nak!']], () => this.dismissBuyer())
      } },
      { text: 'Tawarkan dua ikat, tiga koin saja.', action: () => {
        this.sell(2, 3)
        this.say([['Ibu Pembeli', 'Baik sekali hatimu! Besok aku pasti kembali.']], () => this.dismissBuyer())
      } },
    ]))
  }

  buyerSailor() {
    const amount = Math.min(2, this.state.chapter2.stock)
    const paid = amount * 2 + 1
    this.say([
      ['Pelaut', `Aku ambil ${amount} ikat untuk bekal pelayaran. Ini ${paid} koin, kembaliannya simpan saja.`],
      ['Malin', `Tunggu… harganya hanya ${amount * 2} koin. Uang ini kelebihan satu.`],
    ], () => this.offer([
      { text: 'Kembalikan kelebihannya.', action: () => {
        this.sell(amount, amount * 2)
        this.patch({ honestyResolved: true, returnedChange: true })
        this.award('honesty')
        this.say([['Pelaut', 'Jarang ada anak jujur sepertimu. Ibumu pasti bangga.']], () => this.dismissBuyer())
      } },
      { text: 'Diam saja dan simpan uangnya.', action: () => {
        this.sell(amount, paid)
        this.patch({ honestyResolved: true, returnedChange: false })
        this.say([['Malin', 'Aku menyimpan uang yang bukan hakku. Ibu selalu mengingatkanku untuk jujur…']], () => this.dismissBuyer())
      } },
    ]))
  }

  buyerSly() {
    this.say([
      ['Pedagang Licik', 'Ikan asin begini, satu koin pun sudah mahal. Aku ambil seikat, satu koin saja.'],
      ['Malin', 'Satu koin… itu di bawah harga pasar.'],
    ], () => this.offer([
      { text: 'Tolak. Harganya dua koin seikat.', action: () => {
        this.say([['Pedagang Licik', 'Hmph, anak pelit. Cari saja pembeli lain!']], () => this.dismissBuyer())
      } },
      { text: 'Terima, daripada tidak laku.', action: () => {
        this.sell(1, 1)
        this.say([['Pedagang Licik', 'Nah, begitu dong. Anak pintar!']], () => this.dismissBuyer())
      } },
    ]))
  }

  buyerHungryChild() {
    this.say([
      ['Anak Pelabuhan', 'Kak… aku belum makan sejak kemarin. Boleh minta sedikit ikannya?'],
    ], () => this.offer([
      { text: 'Beri seikat ikan, gratis.', action: () => {
        this.sell(1, 0)
        this.patch({ shareChoice: 'share', remember: Math.min(3, this.state.chapter2.remember + 1) })
        this.award('shareFood')
        this.say([
          ['Anak Pelabuhan', 'Terima kasih, Kak! Kakak baik sekali.'],
          ['Malin', 'Ibu selalu berbagi walau kami tak punya banyak. Aku hanya meneruskannya.'],
        ], () => this.dismissBuyer())
      } },
      { text: 'Maaf, Dik. Aku harus menjual semuanya dulu.', action: () => {
        this.patch({ shareChoice: 'eat' })
        this.say([
          ['Malin', 'Maaf, Dik. Aku juga belum punya apa-apa…'],
          ['Anak Pelabuhan', 'Tidak apa-apa, Kak.'],
        ], () => this.dismissBuyer())
      } },
    ]))
  }

  buyerBoatBuilder() {
    const stock = this.state.chapter2.stock
    this.say([
      ['Tukang Perahu', `Aku dengar ada ikan asin dari pesisir Sumatra Barat. Sisanya ${stock} ikat itu kuborong semua, dua koin seikat.`],
      ['Malin', 'Terima kasih, Pak! Dagangan Malin habis hari ini.'],
    ], () => {
      this.sell(stock, stock * 2)
      this.dismissBuyer()
    })
  }

  // Semua pembeli selesai: bayar sewa, hitung untung, lalu belanja modal.
  endOfDay() {
    const c = this.state.chapter2
    if (!c.rentPaid) {
      this.state.coins = Math.max(0, this.state.coins - 1)
      this.state.inventory = this.state.inventory.filter(id => id !== 'bekalIkan')
      this.patch({ rentPaid: true, honestyResolved: true })
      this.autosave()
    }
    this.say([
      ['Bu Pedagang', 'Hari pertamamu lumayan! Nah, sewa tempatnya satu koin.'],
      ['Malin', `Ini, Bu. Sekarang aku punya ${this.state.coins} koin dari hasil keringatku sendiri.`],
      ['Bu Pedagang', 'Teruslah berjualan dengan jujur. Dari situ usahamu akan tumbuh.'],
    ], () => this.weeksLater())
  }

  // Tahap 2: lapak mulai berkembang (rak, timbangan, keranjang kedua), dermaga lebih ramai.
  weeksLater() {
    this.showCard('Beberapa minggu kemudian…', () => {
      this.setLapakLevel(2)
      this.time.delayedCall(1100, () => this.say([
        ['Malin', 'Pelangganku mulai bertambah. Rak ikan, timbangan, semuanya kubeli dari untung jujur ini.'],
        ['Bu Pedagang', 'Orang tahu ikanmu tak pernah dikurangi timbangannya. Teruslah begitu.'],
      ], () => { this.patch({ restocked: true }); this.autosave(); this.monthsLater() }))
    })
  }

  // Tahap 3: lapak besar beratap kain, selendang Ibu terpajang; pelaut menawarkan titipan.
  monthsLater() {
    this.showCard('Beberapa bulan kemudian…', () => {
      this.setLapakLevel(3)
      this.time.delayedCall(1100, () => this.walkInBuyer({ id: 'pelaut' }, () => this.say([
        ['Malin', 'Lapakku sudah lebih besar, dan orang-orang di dermaga mengenalku. Selendang Ibu kupajang di tiang, supaya aku selalu ingat janjiku.'],
        ['Malin', 'Seorang pelaut menghampiri.'],
      ], () => this.sendHome())))
    })
  }

  // Pelaut menawarkan titipan untuk Ibu: koin dan salam, atau ditunda.
  sendHome() {
    this.say([
      ['Pelaut', 'Besok kapalku berlayar pulang ke pesisir Sumatra Barat. Ada titipan untuk keluargamu, Nak?'],
      ['Malin', 'Ibuku tinggal di sana, Pak. Sudah lama aku tak memberi kabar…'],
    ], () => this.offer([
      { text: 'Titipkan 3 koin dan salam untuk Ibu.', action: () => {
        this.state.coins = Math.max(0, this.state.coins - 3)
        this.patch({ coinChoice: 'send', remember: Math.min(3, this.state.chapter2.remember + 1) })
        this.award('sendCoins')
        this.say([['Pelaut', 'Akan kusampaikan langsung ke tangan Ibumu, Nak.']], () => this.walkOutBuyer(() => this.finishChapter()))
      } },
      { text: 'Nanti saja, kalau uangku sudah banyak.', action: () => {
        this.patch({ coinChoice: 'later' })
        this.say([['Pelaut', 'Baiklah. Tapi Ibumu tentu lebih rindu kabarmu daripada uangmu.']], () => this.walkOutBuyer(() => this.finishChapter()))
      } },
    ]))
  }

  finishChapter() {
    this.changeStage('complete', 430)
    setAudioScene('ending')
    this.finish()
  }

  // Berjualan digerakkan oleh pembeli yang datang sendiri; tidak ada objek yang perlu didekati.
  findTarget() { return null }

  objective() {
    const c = this.state.chapter2
    if (c.stage === 'intro') return 'Berlayar meninggalkan kampung…'
    if (c.stage === 'crew') return 'Berlayar menuju perantauan…'
    if (c.stage === 'sail' && this.sailPhase === 'practice') {
      if (!this.drill.left && !this.drill.right) return 'Latihan kemudi: belokkan kapal ke kiri dan kanan'
      return this.drill.left ? 'Bagus! Sekarang belokkan ke kanan →' : 'Bagus! Sekarang belokkan ke kiri ←'
    }
    if (c.stage === 'sail') return `Hindari karang! ${Math.ceil((SAIL_DURATION - c.stormElapsed) / 1000)} detik lagi`
    if (c.stage === 'aftermath') return 'Badai berlalu…'
    if (c.stage === 'landing') return 'Tiba di perantauan…'
    if (c.stage === 'sell') {
      if (c.coinChoice) return 'Kembali ke lapak.'
      if (c.restocked) return 'Temui pelaut di dermaga.'
      if (c.buyerIndex >= 5) return 'Hari pertama selesai.'
      return `Pembeli ${Math.min(5, c.buyerIndex + 1)}/5 • Stok ${c.stock} • ${this.state.coins} koin`
    }
    return 'Perjalanan Chapter 2 selesai.'
  }

  publishMission() {
    const message = {
      cinematic: this.isShipCinematic() || Boolean(this.card),
      caption: this.card ? this.card.text : this.state.chapter2.stage === 'intro'
        ? (this.introPart === 1
          ? (this.introClock < INTRO.captionSwitch ? 'Berbekal restu Ibu dan harapan untuk mengubah hidup, Malin meninggalkan kampung halaman.' : 'Kampung yang ia cintai perlahan menghilang di balik kabut pagi…')
          : null)
        : this.state.chapter2.stage === 'crew'
        ? this.cinematicClock < 3000 ? 'Beberapa hari kemudian, Malin melangkah ke haluan. Untuk pertama kalinya, kemudi kapal ada di tangannya.'
          : this.cinematicClock < 6800 ? 'Langit memerah. Angin menderu dan ombak mulai meninggi…'
            : 'Tiba-tiba, guntur menggelegar. Karang-karang muncul di depan haluan!'
        : this.epilogue ? 'Malin dan awak merapikan muatan bersama-sama hingga kapal tenang kembali. Tak lama, pelabuhan perantauan terlihat di kejauhan.'
        : this.state.chapter2.stage === 'landing' ? (this.shipClock < LANDING.switchAt ? 'Badai reda. Kapal merapat pelan di pelabuhan perantauan, dan untuk pertama kalinya Malin menjejakkan kaki di negeri orang.' : null) : null,
      controls: this.state.chapter2.stage === 'sail' ? 'steer' : 'none',
      pov: isSailStage(this.state.chapter2.stage), objective: this.objective(), prompt: this.lines.length || this.choices ? null : this.target?.prompt,
      interaction: this.target?.interaction ?? 'talk', dialog: this.lines[0] ?? null,
      choice: this.choices?.map(c => c.text) ?? null, chapterTitle: STAGE_LABELS[this.state.chapter2.stage],
    }
    const signature = JSON.stringify(message)
    if (signature !== this.lastMission) { this.lastMission = signature; EventBus.emit('mission-state', message) }
  }

  saveAvailability() {
    if (['intro', 'landing'].includes(this.state.chapter2.stage) || this.epilogue) return 'Tunggu hingga adegan selesai sebelum menyimpan.'
    if (this.busy || this.card) return 'Tunggu hingga adegan selesai sebelum menyimpan.'
    if (this.lines.length || this.choices) return 'Selesaikan percakapan atau pilihan sebelum menyimpan.'
    return ''
  }

  saveGame() {
    const save = {
      version: 1, chapter: 2, savedAt: Date.now(), state: structuredClone(this.state),
      player: { x: Phaser.Math.Clamp(this.player.x, 70, WIDTH - 70), y: FLOOR, face: this.player.flipX ? -1 : 1 },
    }
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)) }
    catch { throw new Error('Simpanan gagal ditulis. Periksa ruang penyimpanan browser.') }
    return save
  }

  autosave() {
    try {
      this.saveGame()
      EventBus.emit('chapter2-save-status', null)
    } catch (error) {
      EventBus.emit('chapter2-save-status', error.message)
      notify(error.message)
    }
  }

  finish() {
    if (this.completeEmitted) return
    this.completeEmitted = true
    setAudioScene('ending')
    this.player.setVelocity(0, 0)
    this.controls.reset()
    EventBus.emit('chapter2-complete', structuredClone(this.state))
  }

  update(_time, delta) {
    if (!this.player || this.failed) return
    if (this.state.chapter2.stage === 'complete') { this.finish(); return }
    const input = this.controls.read()
    if (isSailStage(this.state.chapter2.stage)) {
      this.shipClock += Math.min(delta, 80) // gerak latar tetap berjalan saat dialog; waktu permainan tidak
      if (this.card) {
        this.card.clock += Math.min(delta, 80)
        if (this.card.clock >= CARD_DURATION) {
          const { after } = this.card
          this.card = null
          after()
        }
        this.updateSailView()
        this.publishMission()
        return
      }
      if (this.busy) { this.updateSailView(); this.publishMission(); return }
      if (this.lines.length || this.choices) {
        if (input.interactPressed && this.lines.length) this.nextLine()
        this.updateSailView()
      } else this.updateSailing(input, delta)
      this.publishMission()
      return
    }
    if (this.card) {
      this.card.clock += Math.min(delta, 80)
      this.player.setVelocityX(0).play('malin-idle', true)
      if (this.card.clock >= CARD_DURATION) {
        const { after } = this.card
        this.card = null
        after()
      }
      this.publishMission()
      return
    }
    if (this.busy) {
      this.player.setVelocityX(0)
      this.publishMission()
      return
    }
    if (this.lines.length || this.choices) {
      this.player.setVelocityX(0).play('malin-idle', true)
      if (input.interactPressed && this.lines.length) this.nextLine()
      this.publishMission()
      return
    }
    const grounded = this.player.body.blocked.down || this.player.body.touching.down
    this.player.setVelocityX(input.direction * 245)
    if (input.direction) this.player.setFlipX(input.direction < 0)
    if (grounded && input.jumpPressed) this.player.setVelocityY(-460)
    if (!grounded) { this.player.anims.stop(); this.player.setFrame(this.player.body.velocity.y < 0 ? 26 : 29) }
    else this.player.play(input.direction ? 'malin-walk' : 'malin-idle', true)
    this.target = this.findTarget()
    if (input.interactPressed) { this.target?.action(); this.target = null }
    this.publishMission()
  }
}
