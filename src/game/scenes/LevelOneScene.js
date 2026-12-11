import Phaser from 'phaser'
import { EventBus } from '../EventBus'
import { malinAsset, malinAnimations, malinClimbAsset } from '../malinAssets'
import PlayerControls from '../PlayerControls'
import { preloadAsset } from '../preloadAsset'
import { spawnLevelOneNpcs } from '../npc/levelOneNpcs'
import Chapter1Story, { preloadChapter1Story } from '../chapter1/Chapter1Story'
import Chapter1Progress, { readDevSection, SECTIONS } from '../chapter1/chapter1State'
import SeedShooters, { preloadSeedShooters } from '../chapter1/SeedShooter'
import RopeClimber from '../chapter1/RopeClimber'
import ShipDeck, { preloadShipDeck } from '../chapter1/ShipDeck'
import DayLight from '../chapter1/DayLight'
import StormRoad, { preloadStormRoad } from '../chapter1/StormRoad'
import { TRAIL_CHECKPOINTS, TRAIL_HAZARDS } from '../chapter1/layout'
import { attachLevelCamera } from '../levelFraming'
import { WORLD, WORLD_DEPTH, addWorldColliders, addWorldVisuals, preloadWorld } from '../chapter1/world'
import { notify } from '../chapter1/virtue'
import { setAudioScene } from '../../audio/backgroundAudio'

// Ukuran dasar game (Scale.EXPAND); dunia Chapter 1 sendiri jauh lebih lebar (WORLD.width).
export const LEVEL_SIZE = { width: 1280, height: 720 }
const GROUND_Y = WORLD.floorY
// Posisi awal Malin di Area 1 (Rumah Malin), di dermaga dekat rumah; akhir intro menempatkan Malin
// di titik yang sama (perpindahan mulus).
export const PLAYER_START_X = 700
// Jatuh ke air (celah Dermaga Rusak): muncul kembali di awal lantai terakhir yang dilewati.
const FALL_RESET_Y = GROUND_Y + 160
// Skala sprite Malin (juga dipakai intro agar serah terima identik). Body collision Arcade ikut
// skala ini; pijakan kaki tetap di baris 264 sheet, jadi movement/jump tidak berubah.
export const PLAYER_SCALE = 0.53
const MOVE_SPEED = 230
const JUMP_FORWARD_MULTIPLIER = 1.15
const JUMP_SPEED = 440
// Pose di udara dipilih dari kecepatan vertikal (bukan animasi sekali putar yang berjongkok di
// udara): naik = badan meregang, puncak = lutut ditekuk, turun = kaki menjulur ke tanah.
const AIR_FRAMES = { rise: 26, apex: 27, fall: 29, land: 30 }
const APEX_SPEED = 160 // |vy| di bawah ini = sekitar puncak lompatan
const AIR_POSE_DELAY = 90 // ms: turun sedikit (ujung titian, tepi papan) tidak langsung berpose jatuh
const LAND_MIN_AIR = 220 // ms di udara sebelum pose mendarat dipakai
const LAND_HOLD = { still: 120, moving: 60 } // ms pose mendarat (lebih singkat bila langsung berjalan)

export default class LevelOneScene extends Phaser.Scene {
  constructor(initialSave = null) {
    super('LevelOneScene')
    this.initialSave = initialSave
  }

  init(data = {}) {
    this.resumeSave = data.save ?? this.initialSave
    this.initialSave = null
    this.dayRestartState = data.dayRestartState ?? null
    this.restartingDay = false
    this.airSince = null
    this.landedAt = null
    this.jumped = false
  }

  preload() {
    this.failedAssets = []
    const onLoadError = (file) => {
      this.failedAssets.push(file.key)
      EventBus.emit('game-error', `Aset gagal dimuat: ${file.key}. Periksa file ${file.url}, lalu coba lagi.`)
    }
    this.load.on('loaderror', onLoadError)
    this.load.once('complete', () => this.load.off('loaderror', onLoadError))
    preloadWorld(this)
    preloadAsset(this, malinAsset.key, malinAsset.url, {
      frameWidth: malinAsset.frameWidth,
      frameHeight: malinAsset.frameHeight,
    })
    preloadAsset(this, malinClimbAsset.key, malinClimbAsset.url, {
      frameWidth: malinClimbAsset.frameWidth,
      frameHeight: malinClimbAsset.frameHeight,
    })
    preloadChapter1Story(this)
    preloadShipDeck(this)
    preloadSeedShooters(this)
    preloadStormRoad(this)
  }

  create() {
    if (this.failedAssets.length > 0) return
    setAudioScene('chapter1')

    addWorldVisuals(this)

    for (const animation of malinAnimations) {
      if (!this.anims.exists(animation.key)) {
        this.anims.create({
          ...animation,
          frames: animation.frames.map((frame) => ({ key: malinAsset.key, frame })),
        })
      }
    }

    // Batas jalan kiri/kanan dunia; bagian bawah dibiarkan lebih dalam dari air agar Malin bisa jatuh.
    this.physics.world.setBounds(WORLD.walkLeft, 0, WORLD.walkRight - WORLD.walkLeft, WORLD.height + 200)
    // Collision terpisah dari gambar: lantai dan platform diukur dari background (worldLayout.json).
    const floor = addWorldColliders(this)
    // Progres Chapter 1. Di mode dev, `?bagian=...` memulai dari bagian lain (chapter1State.js).
    this.progress = new Chapter1Progress(readDevSection() ?? undefined)
    if (this.resumeSave) this.progress.restore(this.resumeSave.state, this.resumeSave.dayStartState)
    if (this.dayRestartState) this.progress.restore(this.dayRestartState, this.dayRestartState)
    const spawn = this.dayRestartState
      ? SECTIONS[this.dayRestartState.stormNightPassed ? 'pagi' : 'antar-ikan'].spawn
      : this.resumeSave?.player ?? this.progress.section.spawn
    // Pagi → sore mengikuti progres misi (sore penuh saat karung terakhir masuk palka).
    this.dayLight = new DayLight(this, this.progress)
    this.player = this.physics.add.sprite(spawn.x, this.resumeSave ? spawn.y : spawn.y - 10, malinAsset.key, 0)
      .setOrigin(0.5, 1)
      .setScale(PLAYER_SCALE)
      .setDepth(WORLD_DEPTH.player)
      .setCollideWorldBounds(true)
    this.player.body.setSize(100, 252, false).setOffset(90, 12)
    this.physics.add.collider(this.player, floor, undefined, () => !this.ropeClimber?.rope)
    // Awal chapter: menghadap kiri (Ibu dan keranjang ikan), sama dengan akhir intro.
    this.player.setFlipX(spawn.face < 0).play('malin-idle')
    this.controls = new PlayerControls(this)
    this.ropeClimber = new RopeClimber(this, this.player, JUMP_SPEED)
    this.shipDeck = new ShipDeck(this, this.player, this.progress.state.sacksLoaded ?? 0)
    this.story = new Chapter1Story(this, this.player, this.progress, this.shipDeck)
    if (this.resumeSave?.carrying === 'sack' && this.story.step === 'sacks') this.story.carrying = 'sack'
    this.stormRoad = new StormRoad(this, this.player, this.progress)
    this.seedShooters = new SeedShooters(this, this.player, WORLD_DEPTH.prop)
    this.hazardCooldown = 0
    // Checkpoint terdekat di belakang titik mulai.
    this.checkpoint = TRAIL_CHECKPOINTS.filter((point) => point.x <= spawn.x).at(-1) ?? TRAIL_CHECKPOINTS[0]
    const savedCheckpoint = this.resumeSave?.checkpoint
    if (savedCheckpoint) this.checkpoint = TRAIL_CHECKPOINTS.find((point) => point.x === savedCheckpoint.x && point.y === savedCheckpoint.y) ?? this.checkpoint
    // Warga kampung (ambient, tanpa physics): dimuat terpisah dan tidak memblokir gameplay.
    this.npcs = spawnLevelOneNpcs(this).npcs
    // Kamera memenuhi layar tanpa stretch (framing yang sama dengan akhir intro).
    attachLevelCamera(this, this.player)
    this.events.once('shutdown', () => {
      this.controls.destroy()
      this.player = null
    })
    EventBus.emit('game-ready')
    this.progress.emit()
  }

  respawn() {
    if (this.restartingDay) return
    if (this.time.now >= this.hazardCooldown && this.progress.get('health') > 0) {
      const health = this.progress.get('health') - 1
      this.progress.set({ health })
      if (health === 0) {
        this.restartingDay = true
        EventBus.emit('release-controls')
        this.ropeClimber.release()
        this.seedShooters.clear()
        this.player.setVelocity(0, 0)
        this.player.body.enable = false
        const day = this.progress.get('stormNightPassed') ? 2 : 1
        notify(`Nyawa habis. Mengulang dari awal Hari ${day}.`)
        this.time.delayedCall(900, () => this.scene.restart({ dayRestartState: structuredClone(this.progress.dayStartState) }))
        return
      } else {
        notify('Terkena rintangan! Nyawa berkurang 1.')
      }
    }
    const point = this.checkpoint
    this.ropeClimber.release()
    this.seedShooters.clear()
    this.story.onRespawn()
    this.player.body.reset(point.x, point.y - 10)
    this.hazardCooldown = this.time.now + 1200
  }

  update(_time, delta) {
    if (!this.player || this.restartingDay) return
    this.stormRoad.update()
    this.dayLight.update(delta)
    if (this.player.y > FALL_RESET_Y) {
      // body.reset juga mengatur posisi "sebelumnya"; tanpa itu platform satu arah mengira Malin
      // datang dari bawah dan Malin jatuh menembus lantai.
      this.respawn()
      if (this.restartingDay) return
    }
    const body = this.player.body
    // Titian kapal (bidang miring) sebelum misi dan gerak membaca status pijakan.
    if (!this.ropeClimber.rope) this.shipDeck.update()
    if (this.time.now >= this.hazardCooldown && TRAIL_HAZARDS.some((hazard) =>
      body.right > hazard.x - hazard.width / 2 && body.left < hazard.x + hazard.width / 2
      && body.bottom > hazard.y - hazard.height && body.top < hazard.y + 8)) {
      this.respawn()
      if (this.restartingDay) return
    }
    if (this.seedShooters.update(delta, Boolean(this.ropeClimber.rope)) && this.time.now >= this.hazardCooldown) this.respawn()
    if (this.restartingDay) return
    const nearby = this.ropeClimber.nearby()
    const input = this.controls.read({ canClimb: Boolean(nearby) })
    if (this.story.update(input, Boolean(this.ropeClimber.rope))) return
    if (this.ropeClimber.update(input, delta, nearby)) return
    const { direction, jumpPressed } = input
    const grounded = this.player.body.blocked.down || this.player.body.touching.down || this.shipDeck.onRamp
    if (grounded) {
      for (const checkpoint of TRAIL_CHECKPOINTS) {
        if (Math.abs(this.player.x - checkpoint.x) <= 70
          && Math.abs(body.bottom - checkpoint.y) < 6) this.checkpoint = checkpoint
      }
    }
    const jumping = (this.jumped && !grounded) || (jumpPressed && grounded)
    this.player.setVelocityX(direction * MOVE_SPEED * (jumping ? JUMP_FORWARD_MULTIPLIER : 1) * this.stormRoad.speedMultiplier())
    if (direction !== 0) this.player.setFlipX(direction < 0)

    const now = this.time.now
    if (jumpPressed && grounded) {
      this.player.setVelocityY(-JUMP_SPEED)
      this.airSince = now
      this.jumped = true
      this.showFrame(AIR_FRAMES.rise)
    } else if (grounded) {
      if (this.airSince !== null && this.airSince !== undefined) {
        if (now - this.airSince >= LAND_MIN_AIR) this.landedAt = now
        this.airSince = null
        this.jumped = false
      }
      const hold = direction === 0 ? LAND_HOLD.still : LAND_HOLD.moving
      if (this.landedAt !== undefined && now - this.landedAt < hold) this.showFrame(AIR_FRAMES.land)
      else this.player.play(direction === 0 ? 'malin-idle' : 'malin-walk', true)
    } else {
      this.airSince ??= now
      if (this.jumped || now - this.airSince >= AIR_POSE_DELAY) {
        const vy = this.player.body.velocity.y
        this.showFrame(vy < -APEX_SPEED ? AIR_FRAMES.rise : vy > APEX_SPEED ? AIR_FRAMES.fall : AIR_FRAMES.apex)
      }
    }
  }

  // Frame tunggal dari sheet gameplay (menghentikan animasi yang sedang berjalan).
  showFrame(frame) {
    const { player } = this
    if (player.anims.isPlaying) player.anims.stop()
    if (player.texture.key !== malinAsset.key || String(player.frame.name) !== String(frame)) player.setTexture(malinAsset.key, frame)
  }
}
