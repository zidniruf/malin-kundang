import Phaser from 'phaser'
import { EventBus } from '../EventBus'
import { fishBasketAsset, malinPickupAsset, sackBackAsset } from '../malinAssets'
import { preloadAsset } from '../preloadAsset'
import { floatItemAsset, STORY_ITEMS } from './items'
import { award, notify } from './virtue'
import StormNight, { preloadStormNight } from './StormNight'
import RoadItems, { preloadRoadItems } from './RoadItems'
import { motherGiveAsset } from '../npcAssets'
import { HATCH } from './ShipDeck'
import basketAnchors from './basketAnchors.json'
import { playNarration, playNetRepair, setAudioScene } from '../../audio/backgroundAudio'

// Alur misi Chapter 1 hari pertama (PRD_Chapter1 §5.1–§5.3 + Bagian "Membantu di Pelabuhan").
// Satu pengendali supaya HUD hanya menerima satu tujuan/prompt/dialog (event `mission-state`).
//   talk → take → carry      Ibu, keranjang ikan, penjual ikan
//   fisher → floats → net    nelayan memberi tugas, 3 pelampung, perbaiki jaring + tawaran merantau
//   captain → sacks → home   kapten memberi tugas, muat 3 karung, lalu pulang (cinematic)
//   home → night             pulang ke Ibu, meminta izin + pilihan janji, malam badai
//   depart → board           hari kedua: pamit Ibu, jalan rusak + item + barang warga, pamit
//                            pedagang ikan (bekal), lalu ke pelabuhan
// Progres disimpan di Chapter1Progress; langkah awal diturunkan dari sana (`?bagian=` di dev).
// Belum termasuk: stability meter / Jaga Ikan.
const MOTHER = { id: 'ibu', name: 'Ibu', x: 610, gap: 75 } // gap = jarak minimal saat berbicara
const BASKET = { x: 520, y: 606, scale: 0.55, textureKey: 'c1-kit-basket-fish' } // sama dengan layout.js
const SELLER = { id: 'penjual', name: 'Penjual Ikan', x: 4860, reach: 130 } // x = tempat penjual berdiri saat berbicara
const DELIVERY_X = 4790 // tempat Malin menaruh keranjang, di depan lapak
const FISHER = { id: 'nelayan', name: 'Pak Nelayan', x: 5655, reach: 120 }
const KID = { id: 'anak', name: 'Anak Desa', reach: 110 } // berjalan di jalan kampung (x 1710–1790)
const NET_X = 5760 // rak jaring (layout.js): Malin berjongkok di depannya saat memperbaiki
const FLOATS = [ // pelampung hanyut; dasar gambar di pijakan dermaga
  { x: 6060, y: 604 },
  { x: 6570, y: 604 },
  { x: 7020, y: 604 },
]
const CAPTAIN = { id: 'kapten', name: 'Kapten', x: 7130, reach: 120 }
const SACK_PILE_X = 7230 // tumpukan karung (layout.js), di depan kaki titian kapal
const LOAD_X = HATCH.x - 95 // Malin berdiri di kiri palka di atas dek (ShipDeck.js)
const SACK_GOAL = 3
const SACK_KIT_KEY = 'c1-kit-sacks' // gambar kit 'sacks' (dimuat world.js)
const SACK_DROP_SCALE = 0.5 // karung yang dijatuhkan ke palka
const DOCK_FLOOR_Y = 600
const TALK_REACH = 110
const PICKUP_REACH = 90
const FLOAT_REACH = { x: 46, top: 40 } // jarak sentuh pelampung dari badan Malin
const FRAME = 280
const BASKET_TINT = 0xe6cda6 // samakan dengan warna keranjang di sheet angkat
const CROUCH_HOLD = 450 // ms berjongkok saat mengambil/menaruh karung
const REPAIR_HOLD = 4500 // ms berjongkok; memberi waktu untuk ketukan dan gesekan alat
const FADE_MS = 700 // layar memudar antar adegan cinematic
const CAPTION_HOLD = 2200 // ms teks narasi di layar gelap
const HOME_ENTER = 430 // Malin pulang: muncul di kanan Ibu sejauh ini, lalu berjalan mendekat
const HOME_TALK = 95 // jarak Malin dari Ibu saat meminta izin

const GUIDE_KEY = 'c1-guide-marker'
const GUIDE_DEPTH = 900

const OBJECTIVES = {
  talk: () => 'Temui Ibu di depan rumah.',
  take: () => 'Ambil keranjang ikan di dekat Ibu.',
  carry: () => 'Antar keranjang ikan ke penjual di pasar.',
  fisher: () => 'Bantu nelayan di dermaga sebelah kanan.',
  floats: (s) => `Kumpulkan pelampung (${s.floatsCollected}/${FLOATS.length}).`,
  net: () => 'Perbaiki jaring nelayan.',
  captain: () => 'Temui kapten kapal dagang di pelabuhan.',
  sacks: (s) => `Masukkan karung ke kapal (${s.sacksLoaded}/${SACK_GOAL}).`,
  home: () => 'Pulang dan minta izin kepada Ibu.',
  night: () => 'Beristirahatlah. Kapal berangkat besok pagi.',
  depart: () => 'Ke pasar lewat jalan kampung. Awas jalan rusak!',
  board: () => 'Temui Kapten di pelabuhan.',
}
const DIALOGS = {
  talk: [
    { name: 'Ibu', text: 'Malin, antarkan ikan ini ke pasar, ya, Nak.' },
    { name: 'Malin', text: 'Baik, Bu. Malin berangkat.' },
  ],
  carry: [
    { name: 'Malin', text: 'Bu, ini ikan titipan Ibu.' },
    { name: 'Penjual Ikan', text: 'Taruh di sini, ya, Malin.' },
  ],
  thanks: [
    // Jembatan ke Bagian 2 (PRD_Chapter1 §5.2): penjual memberi tahu nelayan butuh bantuan.
    { name: 'Penjual Ikan', text: 'Terima kasih, Malin. Pak Nelayan butuh bantuan di dermaga sebelah kanan.' },
    { name: 'Malin', text: 'Baik, Bu. Malin ke sana.' },
  ],
  fisherTask: [
    { name: 'Pak Nelayan', text: 'Malin, tiga pelampung jaringku hanyut. Tolong kumpulkan di dermaga.' },
    { name: 'Malin', text: 'Baik, Pak. Malin bantu.' },
  ],
  fisherThanks: [
    { name: 'Pak Nelayan', text: 'Terima kasih, Malin. Kapal dagang sedang mencari awak untuk berlayar ke seberang.' },
    { name: 'Malin', text: 'Malin ingin bekerja untuk membantu Ibu.' },
    { name: 'Pak Nelayan', text: 'Temui kaptennya di pelabuhan, Nak.' },
  ],
  captainTask: [
    { name: 'Malin', text: 'Pak Kapten, Malin ingin menjadi awak kapal.' },
    { name: 'Kapten', text: 'Bawa tiga karung lewat titian ke palka. Tunjukkan kesungguhanmu.' },
    { name: 'Malin', text: 'Siap, Pak!' },
  ],
  askPermission: [
    { name: 'Malin', text: 'Bu, Malin ingin merantau untuk membantu Ibu.' },
    { name: 'Ibu', text: 'Kapan kau berangkat, Nak?' },
    { name: 'Malin', text: 'Besok pagi. Bolehkah Malin ikut kapal dagang, Bu?' },
    { name: 'Ibu', text: 'Ibu berat melepasmu. Pergilah, tapi jangan lupakan Ibu, ya, Nak.' },
  ],
  giveShawl: [
    { name: 'Ibu', text: 'Bawalah selendang ini sebagai pengingat Ibu, Nak.', cue: 'give' },
    { name: 'Malin', text: 'Terima kasih, Bu. Malin akan menjaganya.', cue: 'taken' },
  ],
  farewellMother: [
    { name: 'Ibu', text: 'Hati-hati, Nak. Jalan rusak setelah badai semalam.' },
    { name: 'Malin', text: 'Baik, Bu. Malin pamit.' },
  ],
  farewellSeller: [
    { name: 'Malin', text: 'Bu, Malin pamit merantau.' },
    { name: 'Penjual Ikan', text: 'Bawalah bekal ikan ini, Nak. Hati-hati di laut.', icon: STORY_ITEMS.bekalIkan.url },
    { name: 'Malin', text: 'Terima kasih, Bu.' },
  ],
  returnBakul: [
    { name: 'Malin', text: 'Dik, ini bakulmu? Kakak menemukannya di jalan.' },
    { name: 'Anak Desa', text: 'Iya! Terbawa badai semalam. Terima kasih, Kak!' },
  ],
  returnCaping: [
    { name: 'Malin', text: 'Pak, ini caping Bapak? Malin menemukannya di bukit.', icon: STORY_ITEMS.caping.url },
    { name: 'Pak Nelayan', text: 'Benar! Terima kasih, Malin. Kau anak yang jujur.' },
  ],
  farewellFisher: [
    { name: 'Malin', text: 'Pak, Malin pamit. Terima kasih atas nasihat Bapak.' },
    { name: 'Pak Nelayan', text: 'Selamat jalan, Malin. Bekerjalah rajin dan ingatlah Ibumu.' },
  ],
  departureCaptain: [
    { name: 'Malin', text: 'Ibu sudah mengizinkan, Pak. Malin siap berangkat.' },
    { name: 'Kapten', text: 'Naiklah, Malin. Kita berlayar sekarang!' },
  ],
  captainThanks: [
    { name: 'Kapten', text: 'Kerjamu bagus! Kapal berangkat besok. Mintalah izin Ibumu dahulu.' },
    { name: 'Malin', text: 'Baik, Pak. Malin pulang dulu.' },
  ],
}

export function preloadChapter1Story(scene) {
  const { key, url, frameWidth, frameHeight } = malinPickupAsset
  preloadAsset(scene, key, url, { frameWidth, frameHeight })
  for (const asset of [fishBasketAsset, sackBackAsset]) {
    preloadAsset(scene, asset.key, asset.url, { frameWidth: asset.frameWidth, frameHeight: asset.frameHeight })
  }
  preloadAsset(scene, floatItemAsset.key, floatItemAsset.url)
  for (const asset of Object.values(STORY_ITEMS)) preloadAsset(scene, asset.key, asset.url)
  preloadAsset(scene, motherGiveAsset.key, motherGiveAsset.url, {
    frameWidth: motherGiveAsset.frameWidth,
    frameHeight: motherGiveAsset.frameHeight,
  })
  preloadStormNight(scene)
  preloadRoadItems(scene)
}

// Pilihan pemain saat meminta izin (PRD §5.4 Cinematic B): keduanya melanjutkan cerita.
const PROMISE_CHOICES = [
  {
    text: 'Malin berjanji bekerja keras dan selalu ingat Ibu.',
    reply: 'Ingatlah Ibu dan kampungmu, Nak.',
    promise: true,
  },
  {
    text: 'Tenang, Bu. Malin pasti kaya!',
    reply: 'Harta bukan segalanya, Nak.',
    promise: false,
    feedback: 'Malin lupa berjanji kepada Ibu.',
  },
]

// Langkah misi diturunkan dari progres Chapter 1 (mendukung mulai dari bagian lain).
function stepFrom(state) {
  if (state.fishProvisionReceived) return 'board'
  if (state.stormNightPassed) return 'depart'
  if (state.motherPermissionGranted) return 'night'
  if (state.captainQuestCompleted) return 'home'
  if (state.captainTalked) return 'sacks'
  if (state.fishermanQuestCompleted) return 'captain'
  if (state.floatsCollected >= FLOATS.length) return 'net'
  if (state.fishermanTalked) return 'floats'
  if (state.fishDeliveryCompleted) return 'fisher'
  if (state.fishBasketCollected) return 'carry'
  if (state.motherTalked) return 'take'
  return 'talk'
}

export default class Chapter1Story {
  constructor(scene, player, progress, ship) {
    this.scene = scene
    this.player = player
    this.progress = progress
    this.ship = ship // ShipDeck: titian, dek, palka
    this.step = stepFrom(progress.state)
    this.carrying = this.step === 'carry' ? 'basket' : null // basket | sack | null
    this.cutActive = false // layar gelap bernarasi sedang tampil
    this.nightPlaying = false // adegan malam badai sedang diputar
    this.busy = false // animasi angkat/taruh/jalan sedang berjalan
    this.lines = []
    this.npc = null // NPC yang sedang diajak bicara
    this.partner = null // data NPC itu (MOTHER / SELLER / FISHER / CAPTAIN)
    this.afterDialog = null
    this.lastState = ''
    this.caption = null // teks narasi di layar gelap antar adegan
    this.choice = null // { options, pick } saat pemain memilih jawaban

    if (!scene.anims.exists('malin-pickup')) {
      scene.anims.create({
        key: 'malin-pickup',
        frames: scene.anims.generateFrameNumbers(malinPickupAsset.key, { start: 0, end: 7 }),
        frameRate: 6,
      })
    }
    if (scene.textures.exists(motherGiveAsset.key) && !scene.anims.exists(motherGiveAsset.anim.key)) {
      const { anim } = motherGiveAsset
      scene.anims.create({ ...anim, frames: anim.frames.map((frame) => ({ key: motherGiveAsset.key, frame })) })
    }
    this.prop = scene.children.list.find((item) => item.texture?.key === BASKET.textureKey) ?? null
    this.back = scene.add.image(0, 0, fishBasketAsset.key)
      .setDepth(player.depth - 0.01)
      .setVisible(false)
    this.floats = this.createFloats()
    this.createGuideMarker()
    this.roadItems = new RoadItems(scene, player, progress, player.depth - 0.02)
    // Setelah physics dan animasi frame ini selesai, supaya bawaan tidak tertinggal.
    scene.events.on(Phaser.Scenes.Events.POST_UPDATE, this.followPlayer, this)
    EventBus.on('chapter1-choice', this.onChoice, this)
    EventBus.on('cinematic-skip', this.skipCinematic, this)
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.narration?.stop()
      this.repairSound?.stop()
      this.night?.destroy(false)
      this.guideMarker?.destroy()
      EventBus.off('chapter1-choice', this.onChoice, this)
      EventBus.off('cinematic-skip', this.skipCinematic, this)
      scene.events.off(Phaser.Scenes.Events.POST_UPDATE, this.followPlayer, this)
      player.off(Phaser.Animations.Events.ANIMATION_COMPLETE, this.onPutDown, this)
    })
    if (this.step === 'carry') this.prop?.setVisible(false)
    if (this.stepAtLeast('fisher')) this.placeBasketAtStall()
    if (this.stepAtLeast('depart')) this.roadItems.show()
    this.publish(null)
    // Mulai dari bagian lain (dev): cinematic yang belum selesai langsung diputar.
    if (this.step === 'home') scene.time.delayedCall(600, () => this.goHome())
    if (this.step === 'night') scene.time.delayedCall(600, () => this.stormNight())
  }

  stepAtLeast(step) {
    const order = Object.keys(OBJECTIVES)
    return order.indexOf(this.step) >= order.indexOf(step)
  }

  placeBasketAtStall() {
    this.prop?.setPosition(DELIVERY_X - this.prop.displayWidth / 2, BASKET.y - this.prop.displayHeight).setVisible(true)
  }

  // ---------- pelampung (Bagian 2) ----------

  createFloats() {
    const collected = this.progress.state.floatsCollected ?? 0
    return FLOATS.map((spot, index) => {
      const image = this.scene.add.image(spot.x, spot.y, floatItemAsset.key)
        .setOrigin(0.5, 1)
        .setScale(floatItemAsset.scale)
        .setDepth(this.player.depth - 0.02)
        .setVisible(this.step === 'floats' && index >= collected)
      // Bergoyang pelan seperti baru terdampar, supaya mudah terlihat.
      this.scene.tweens.add({ targets: image, angle: { from: -6, to: 6 }, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.inOut', delay: index * 250 })
      return { image, taken: index < collected }
    })
  }

  showFloats() {
    for (const float of this.floats) {
      if (float.taken) continue
      float.image.setVisible(true).setAlpha(0)
      this.scene.tweens.add({ targets: float.image, alpha: 1, duration: 500 })
    }
  }

  // Pelampung terdekat yang masih terapung dan terjangkau Malin; null bila tidak ada.
  floatInReach() {
    const { body } = this.player
    return this.floats.find((float) => {
      if (float.taken) return false
      const { x, y } = float.image
      return x >= body.left - FLOAT_REACH.x && x <= body.right + FLOAT_REACH.x
        && y >= body.top - FLOAT_REACH.top && y - float.image.displayHeight <= body.bottom
    }) ?? null
  }

  // Malin berjongkok di depan pelampung; pelampung terangkat ke tangannya saat badan merendah.
  takeFloat(float) {
    float.taken = true
    this.busy = true
    this.walkTo(float.image.x + (this.player.x < float.image.x ? -40 : 40), () => {
      this.player.setFlipX(float.image.x < this.player.x)
      this.crouch(() => {
        const count = this.floats.filter((f) => f.taken).length
        this.progress.set({ floatsCollected: count })
        if (count >= FLOATS.length) this.step = 'net'
      })
      this.scene.time.delayedCall(260, () => {
        this.scene.tweens.add({
          targets: float.image,
          x: this.player.x,
          y: this.player.body.top + 30,
          alpha: 0,
          scale: floatItemAsset.scale * 0.6,
          duration: 260,
          ease: 'Quad.in',
          onComplete: () => float.image.setVisible(false),
        })
      })
    })
  }

  // ---------- penanda arah (segitiga di atas target) ----------

  // Segitiga terbalik emas ber-outline cokelat, digambar per blok piksel.
  createGuideMarker() {
    const { scene } = this
    if (!scene.textures.exists(GUIDE_KEY)) {
      const px = 4
      const rows = 6
      const cols = rows * 2 + 3
      const g = scene.make.graphics({ x: 0, y: 0 }, false)
      for (let row = 0; row <= rows; row++) {
        const outer = 2 * (rows - row) + 3
        g.fillStyle(0x3b1d10, 1).fillRect(((cols - outer) / 2) * px, row * px, outer * px, px)
        const inner = outer - 4
        if (row > 0 && inner > 0) g.fillStyle(0xfacc15, 1).fillRect(((cols - inner) / 2) * px, row * px, inner * px, px)
      }
      g.generateTexture(GUIDE_KEY, cols * px, (rows + 1) * px)
      g.destroy()
    }
    this.guideMarker = scene.add.image(0, 0, GUIDE_KEY).setOrigin(0.5, 1).setScale(0.55).setDepth(GUIDE_DEPTH).setVisible(false)
    scene.events.on(Phaser.Scenes.Events.POST_UPDATE, this.updateGuideMarker, this)
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => scene.events.off(Phaser.Scenes.Events.POST_UPDATE, this.updateGuideMarker, this))
  }

  // Tujuan aktif: x, tinggi penanda, nama, dan jarak interaksi. Null bila tak ada tujuan.
  guideTarget() {
    const npcTarget = (who, near) => ({ x: who.x, npcId: who.id, name: who.name, reach: who.reach ?? TALK_REACH, near })
    switch (this.step) {
      case 'talk': return npcTarget(MOTHER, 'Ajak bicara Ibu')
      case 'home': return npcTarget(MOTHER, 'Ajak bicara Ibu')
      case 'take': return { x: BASKET.x, y: BASKET.y - 90, name: 'Keranjang Ikan', reach: PICKUP_REACH, near: 'Ambil keranjang' }
      case 'carry':
      case 'depart': return npcTarget(SELLER, 'Ajak bicara Penjual Ikan')
      case 'fisher': return npcTarget(FISHER, 'Ajak bicara Pak Nelayan')
      case 'floats': {
        const next = this.floats.filter((f) => !f.taken).sort((a, b) => Math.abs(a.image.x - this.player.x) - Math.abs(b.image.x - this.player.x))[0]
        return next && { x: next.image.x, y: next.image.y - next.image.displayHeight - 16, name: 'Pelampung', reach: FLOAT_REACH.x + 30, near: 'Ambil pelampung' }
      }
      case 'net': return { x: NET_X, y: 500, name: 'Jaring Nelayan', reach: FISHER.reach + 40, near: 'Perbaiki jaring' }
      case 'captain':
      case 'board': return npcTarget(CAPTAIN, 'Ajak bicara Kapten')
      case 'sacks':
        return this.carrying
          ? { x: HATCH.x, y: HATCH.y - 110, name: 'Palka Kapal', reach: PICKUP_REACH + 30, near: 'Masukkan karung ke palka' }
          : { x: SACK_PILE_X, y: 520, name: 'Tumpukan Karung', reach: PICKUP_REACH, near: 'Ambil karung' }
      default: return null
    }
  }

  guideHidden() {
    return this.busy || this.lines.length > 0 || Boolean(this.choice) || Boolean(this.caption)
  }

  updateGuideMarker() {
    const marker = this.guideMarker
    const target = this.guideTarget()
    if (!marker?.scene || !target || this.guideHidden()) {
      marker?.setVisible(false)
      return
    }
    const npc = target.npcId ? this.scene.npcs?.find((n) => n.opts?.id === target.npcId) : null
    const sprite = npc?.sprite
    const x = sprite?.x ?? target.x
    const y = sprite ? sprite.y - sprite.displayHeight - 6 : target.y
    marker.setPosition(x, y + Math.sin(this.scene.time.now / 260) * 4).setVisible(true)
  }

  // ---------- karung (pelabuhan) ----------

  crouch(done, hold = CROUCH_HOLD) {
    this.busy = true
    this.player.setVelocity(0, 0).play('malin-crouch')
    this.scene.time.delayedCall(hold, () => {
      this.player.playReverse('malin-crouch')
      this.player.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => {
        this.busy = false
        this.player.play('malin-idle')
        done()
      })
    })
  }

  takeSack() {
    this.busy = true
    this.walkTo(SACK_PILE_X + 40, () => {
      this.player.setFlipX(true)
      this.crouch(() => { this.carrying = 'sack' })
    })
  }

  // Karung dimasukkan ke palka: turun dari punggung Malin ke mulut palka lalu hilang ke dalam;
  // palka berganti dari kosong ke berisi, dan ditutup setelah karung terakhir.
  loadSack() {
    this.busy = true
    this.walkTo(LOAD_X, () => {
      this.player.setFlipX(false)
      this.player.setVelocity(0, 0).play('malin-crouch')
      this.scene.time.delayedCall(CROUCH_HOLD, () => {
        const from = this.back.getCenter()
        this.carrying = null
        const count = (this.progress.state.sacksLoaded ?? 0) + 1
        const sack = this.scene.add.image(from.x, from.y, SACK_KIT_KEY)
          .setScale(SACK_DROP_SCALE).setDepth(this.ship.hatch.depth - 0.01)
        const mouth = HATCH.y - this.ship.hatch.displayHeight * 0.55
        this.scene.tweens.chain({
          targets: sack,
          tweens: [
            { x: HATCH.x, y: mouth - 30, duration: 220, ease: 'Quad.out' },
            { y: mouth + 20, scale: SACK_DROP_SCALE * 0.7, alpha: 0, duration: 260, ease: 'Quad.in' },
          ],
          onComplete: () => {
            sack.destroy()
            this.ship.setFill(count, SACK_GOAL)
            this.scene.tweens.add({ targets: this.ship.hatch, scaleY: this.ship.hatch.scaleY * 0.94, duration: 90, yoyo: true })
          },
        })
        this.progress.set({ sacksLoaded: count })
        this.player.playReverse('malin-crouch')
        this.player.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => {
          this.busy = false
          this.player.play('malin-idle')
          if (count >= SACK_GOAL) this.meetCaptainDone()
        })
      })
    })
  }

  // Jatuh ke air / terkena rintangan: karung yang dibawa kembali ke tumpukan.
  onRespawn() {
    if (this.carrying === 'sack') this.carrying = null
  }

  // ---------- bawaan di punggung ----------

  followPlayer() {
    const { player, back } = this
    const carried = this.carrying === 'sack' ? sackBackAsset : this.carrying === 'basket' ? fishBasketAsset : null
    // Sheet angkat keranjang sudah berisi keranjang, jadi tidak ada anchor di sana.
    const anchor = carried ? basketAnchors[player.texture.key]?.[player.frame.name] : null
    back.setVisible(Boolean(anchor))
    if (!anchor) return
    if (back.texture.key !== carried.key) back.setTexture(carried.key)
    back.setTint(carried === fishBasketAsset ? BASKET_TINT : 0xffffff)
    const side = player.flipX ? -1 : 1
    const [x, y, tilt] = anchor
    back.setPosition(
      player.x + side * (x - FRAME / 2) * player.scaleX,
      player.y + (y - FRAME) * player.scaleY, // origin Malin di dasar sel
    )
    back.setFrame(tilt).setFlipX(player.flipX).setScale(player.scaleX, player.scaleY)
  }

  // Terbitkan hanya saat berubah (React tidak dirender ulang tiap frame).
  publish(prompt, interaction = null) {
    const dialog = this.lines[0] ?? null
    const objective = OBJECTIVES[this.step](this.progress.state)
    const choice = this.choice ? this.choice.options.map((option) => option.text) : null
    const state = {
      skippable: this.cutActive || this.nightPlaying,
      objective, prompt: this.caption || choice ? null : prompt, dialog: this.caption || choice ? null : dialog,
      interaction: dialog && !choice ? 'continue' : interaction, caption: this.caption, choice,
    }
    const key = JSON.stringify(state)
    if (key === this.lastState) return
    this.lastState = key
    EventBus.emit('mission-state', state)
  }

  // ---------- dialog dan pertemuan ----------

  talk(lines, facingX, after) {
    this.lines = [...lines]
    this.afterDialog = after
    this.player.setVelocityX(0).setFlipX(facingX < this.player.x)
    this.speak()
  }

  // Animasi bicara hanya untuk tokoh yang sedang berbicara.
  speak() {
    const line = this.lines[0]
    if (line?.cue) {
      // Baris dengan aksi khusus (mis. Ibu menyerahkan selendang): NPC tidak memakai animasi bicara.
      this.player.play(line.name === 'Malin' ? 'malin-talk' : 'malin-idle', true)
      line.cue()
      return
    }
    const name = line?.name
    this.player.play(name === 'Malin' ? 'malin-talk' : 'malin-idle', true)
    this.npc?.setSpeaking(name === this.partner?.name)
  }

  // Posisi Malin agar keranjang pada frame angkat tepat di `basketX`.
  standFor(basketX) {
    this.player.setVelocity(0, 0)
    return basketX - (malinPickupAsset.basketX - FRAME / 2) * this.player.scaleX
  }

  walkTo(x, done) {
    const { player } = this
    const distance = x - player.x
    if (Math.abs(distance) < 2) {
      done()
      return
    }
    player.setFlipX(distance < 0).play('malin-walk', true)
    this.scene.tweens.add({ targets: player, x, duration: Math.abs(distance) / 0.2, onComplete: done })
  }

  // Berdiri pada jarak bicara dari NPC (tidak menumpuk), di sisi tempat Malin datang.
  standNear(who, gap = 80) {
    const { x } = this.player
    const side = x < who.x ? -1 : 1
    return Math.abs(x - who.x) < gap ? who.x + side * gap : x
  }

  // NPC berhenti dari aksi acaknya dan berdiri di who.x; Malin berjalan ke standX. Dialog mulai
  // setelah keduanya berdiri berhadapan, dan NPC tetap menghadap Malin sampai release().
  meet(who, standX, lines, after) {
    this.busy = true
    this.partner = who
    this.npc = this.scene.npcs.find((npc) => npc.opts?.id === who.id) ?? null
    let waiting = this.npc ? 2 : 1
    const arrived = () => {
      waiting -= 1
      if (waiting > 0) return
      this.busy = false
      this.npc?.facePoint(this.player.x)
      this.talk(lines, who.x, after)
    }
    this.player.setVelocity(0, 0)
    this.walkTo(standX, () => {
      this.player.setFlipX(who.x < this.player.x).play('malin-idle', true)
      arrived()
    })
    this.npc?.startTalk(who.x, () => {
      this.npc.facePoint(this.player.x)
      arrived()
    })
  }

  release() {
    this.npc?.endTalk()
    this.npc = null
    this.partner = null
  }

  // ---------- Bagian 1: antar ikan ----------

  take() {
    this.busy = true
    const x = this.standFor(BASKET.x)
    this.walkTo(x, () => {
      this.player.setFlipX(false)
      this.prop?.setVisible(false)
      this.player.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => {
        this.step = 'carry'
        this.carrying = 'basket'
        this.progress.set({ fishBasketCollected: true })
        this.busy = false
        this.player.play('malin-idle')
      })
      this.player.play('malin-pickup')
    })
  }

  meetMother() {
    const standX = Math.abs(this.player.x - MOTHER.x) < MOTHER.gap ? this.standNear(MOTHER, MOTHER.gap) : this.player.x
    this.meet(MOTHER, standX, DIALOGS.talk, () => {
      this.release()
      this.step = 'take'
      this.progress.set({ motherTalked: true })
      this.player.play('malin-idle', true)
    })
  }

  meetSeller() {
    this.meet(SELLER, this.standFor(DELIVERY_X), DIALOGS.carry, () => this.deliver())
  }

  deliver() {
    this.busy = true
    this.npc?.setSpeaking(false)
    const x = this.standFor(DELIVERY_X)
    this.walkTo(x, () => {
      this.player.setFlipX(false)
      this.player.once(Phaser.Animations.Events.ANIMATION_COMPLETE, this.onPutDown, this)
      this.player.playReverse('malin-pickup')
    })
  }

  onPutDown() {
    this.placeBasketAtStall()
    this.carrying = null
    this.step = 'fisher'
    this.busy = false
    this.progress.set({ fishDeliveryCompleted: true })
    award(this.progress, 'antarIkan')
    this.talk(DIALOGS.thanks, SELLER.x, () => this.release())
  }

  // ---------- Bagian 2–3: nelayan ----------

  meetFisher() {
    this.meet(FISHER, this.standNear(FISHER), DIALOGS.fisherTask, () => {
      this.release()
      this.step = 'floats'
      this.progress.set({ fishermanTalked: true })
      this.showFloats()
    })
  }

  repairNet() {
    this.busy = true
    // Nelayan di kiri jaring, jadi Malin berjongkok di sisi kanan jaring, menghadap kiri.
    this.walkTo(NET_X + 75, () => {
      this.player.setFlipX(true)
      this.repairSound = playNetRepair()
      this.crouch(() => {
        this.repairSound?.stop()
        this.repairSound = null
        this.progress.set({ netRepaired: true })
        this.meet(FISHER, this.standNear(FISHER), DIALOGS.fisherThanks, () => {
          this.release()
          this.step = 'captain'
          this.progress.set({ fishermanQuestCompleted: true, merchantOpportunityDiscovered: true })
          award(this.progress, 'bantuNelayan')
        })
      }, REPAIR_HOLD)
    })
  }

  // ---------- pelabuhan: kapten ----------

  meetCaptain() {
    this.meet(CAPTAIN, this.standNear(CAPTAIN), DIALOGS.captainTask, () => {
      this.release()
      this.step = 'sacks'
      this.progress.set({ captainTalked: true })
    })
  }

  // Setelah karung terakhir Malin berjalan kembali ke kapten (area kapten dibatasi di dekat kapal).
  meetCaptainDone() {
    this.meet(CAPTAIN, CAPTAIN.x + 80, DIALOGS.captainThanks, () => {
      this.release()
      this.step = 'home'
      this.progress.set({ captainQuestCompleted: true })
      award(this.progress, 'muatKarung')
      this.goHome()
    })
  }

  // ---------- Bagian 4: pulang, meminta izin, malam badai (cinematic) ----------

  // Layar gelap dengan narasi; `during` dijalankan saat gelap (pindah tempat/waktu), `after`
  // setelah layar terang kembali.
  cut(caption, during, after, narrationId, hold = CAPTION_HOLD) {
    this.busy = true
    this.cutActive = true
    this.skipRequested = false
    const camera = this.scene.cameras.main
    camera.fadeOut(FADE_MS, 0, 0, 0)
    camera.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
      this.caption = caption
      this.narration = playNarration(narrationId)
      during?.()
      let finished = false
      const finish = () => {
        if (finished) return
        if (this.narration.active) {
          this.cutTimer = this.scene.time.delayedCall(100, finish)
          return
        }
        finished = true
        this.cutSkip = null
        this.cutActive = false
        this.caption = null
        camera.fadeIn(FADE_MS, 0, 0, 0)
        camera.once(Phaser.Cameras.Scene2D.Events.FADE_IN_COMPLETE, () => after?.())
      }
      this.cutSkip = () => {
        this.narration?.stop()
        this.cutTimer?.remove(false)
        finish()
      }
      this.cutTimer = this.scene.time.delayedCall(hold, finish)
      if (this.skipRequested) this.cutSkip()
    })
  }

  // Tombol Lewati: potong layar gelap bernarasi atau malam badai yang sedang berjalan.
  skipCinematic() {
    if (this.nightPlaying) { this.night?.skip(); return }
    if (!this.cutActive) return
    if (this.cutSkip) this.cutSkip()
    else this.skipRequested = true // masih memudar ke gelap; lewati begitu teks tampil
  }

  // Malin muncul di kanan rumah, menghadap Ibu, dan kamera langsung di sana (tanpa menggeser).
  placeAtHome(x) {
    this.carrying = null
    this.player.body.reset(x, DOCK_FLOOR_Y - 10)
    this.player.setFlipX(x > MOTHER.x).play('malin-idle')
    const camera = this.scene.cameras.main
    camera.centerOn(x, camera.midPoint.y)
  }

  // Cinematic A + B: dari pelabuhan ke rumah pada sore hari, lalu meminta izin kepada Ibu.
  goHome() {
    setAudioScene('home')
    this.cut('Sore itu, Malin pulang ke rumah…', () => this.placeAtHome(MOTHER.x + HOME_ENTER), () => {
      this.meet(MOTHER, MOTHER.x + HOME_TALK, DIALOGS.askPermission, () => this.ask(PROMISE_CHOICES, (pick) => this.answerMother(pick)))
    }, 'chapter1-01-pulang')
  }

  ask(options, pick) {
    this.npc?.setSpeaking(false)
    this.player.play('malin-idle', true)
    this.choice = { options, pick }
    this.publish(null)
  }

  // Dari HUD (tombol pilihan / tombol angka).
  onChoice(index) {
    const choice = this.choice
    const option = choice?.options[index]
    if (!option) return
    this.choice = null
    choice.pick(option)
  }

  answerMother(pick) {
    this.talk([
      { name: 'Malin', text: pick.text },
      { name: 'Ibu', text: pick.reply },
      ...DIALOGS.giveShawl.map((line) => ({ ...line, cue: () => this.shawlCue(line.cue) })),
    ], MOTHER.x, () => {
      this.release()
      const inventory = this.progress.state.inventory ?? []
      this.progress.set({
        promiseMade: pick.promise,
        motherPermissionGranted: true,
        inventory: inventory.includes('selendang') ? inventory : [...inventory, 'selendang'],
      })
      if (pick.promise) award(this.progress, 'janjiIbu')
      else notify(pick.feedback)
      this.step = 'night'
      this.busy = true // Malin tetap diam sampai layar gelap
      this.player.play('malin-idle', true)
      this.scene.time.delayedCall(1400, () => this.stormNight())
    })
  }

  // Ibu menyerahkan selendang (sheet mother-give): mengulurkan saat berbicara, tangan kosong
  // setelah Malin menerimanya; selendang masuk tas pada saat itu.
  shawlCue(cue) {
    const sprite = this.npc?.sprite
    if (cue === 'give') {
      if (sprite && this.scene.anims.exists(motherGiveAsset.anim.key)) sprite.play(motherGiveAsset.anim.key)
      return
    }
    if (sprite && this.scene.textures.exists(motherGiveAsset.key)) sprite.stop().setTexture(motherGiveAsset.key, 3)
    notify(`${STORY_ITEMS.selendang.label} masuk ke tas`, STORY_ITEMS.selendang.url)
  }

  // Cinematic C: di dalam rumah, Malin tidur saat badai (StormNight), lalu pagi di depan rumah.
  stormNight() {
    this.cut('Malam itu, badai melanda kampung.', () => {
      this.night = new StormNight(this.scene)
      this.scene.dayLight?.suspend(true)
    }, () => {
      this.nightPlaying = true
      this.publish(null)
      this.night.play(() => { this.nightPlaying = false; this.cut('Pagi pun tiba.', () => {
        this.night.destroy()
        this.night = null
        this.progress.set({ stormNightPassed: true })
        this.scene.dayLight?.suspend(false)
        this.scene.dayLight?.snap()
        this.step = 'depart'
        this.roadItems.show()
        this.placeAtHome(MOTHER.x + HOME_TALK)
      }, () => this.meet(MOTHER, MOTHER.x + HOME_TALK, DIALOGS.farewellMother, () => {
        this.release()
        this.player.setFlipX(false).play('malin-idle', true)
        setAudioScene('chapter1')
      }), 'chapter1-03-pagi') })
    }, 'chapter1-02-badai')
  }

  // ---------- hari kedua: barang warga dan pamit pedagang ----------

  // Barang warga di tas dikembalikan kepada pemiliknya (+Peduli, +Jujur).
  returnOption(near) {
    const inventory = this.progress.state.inventory ?? []
    if (inventory.includes('bakul')) {
      const kid = this.scene.npcs.find((npc) => npc.opts?.id === KID.id)
      if (kid && near(kid.sprite.x, KID.reach)) {
        const who = { ...KID, x: kid.sprite.x }
        return { prompt: 'Kembalikan bakul', interaction: 'deliver', action: () => this.returnItem('bakul', who, DIALOGS.returnBakul, 'kembaliBakul') }
      }
    }
    if (inventory.includes('caping') && near(FISHER.x, FISHER.reach)) {
      return { prompt: 'Kembalikan caping', interaction: 'deliver', action: () => this.returnItem('caping', FISHER, DIALOGS.returnCaping, 'kembaliCaping') }
    }
    return null
  }

  returnItem(item, who, lines, rule) {
    const farewell = item === 'caping' && !this.progress.get('fishermanFarewellDone') ? DIALOGS.farewellFisher : []
    this.meet(who, this.standNear(who), [...lines, ...farewell], () => this.transferItem(item, this.player.x, who.x, () => {
      this.release()
      const { inventory = [], returnedItems = [] } = this.progress.state
      this.progress.set({
        inventory: inventory.filter((id) => id !== item),
        returnedItems: [...returnedItems, item],
        ...(item === 'caping' ? { fishermanFarewellDone: true } : {}),
      })
      notify(`${STORY_ITEMS[item].label} dikembalikan`, STORY_ITEMS[item].url)
      award(this.progress, rule)
    }))
  }

  transferItem(id, fromX, toX, done) {
    this.busy = true
    this.player.setVelocityX(0).play('malin-idle', true)
    const image = this.scene.add.image(fromX, this.player.y - 75, STORY_ITEMS[id].key)
      .setScale(0.6).setDepth(12)
    this.scene.tweens.add({
      targets: image, x: toX, y: this.player.y - 95, duration: 850, ease: 'Sine.InOut',
      onComplete: () => {
        image.destroy()
        this.busy = false
        done()
      },
    })
  }

  farewellFisherOption(near) {
    if (this.progress.get('fishermanFarewellDone') || !near(FISHER.x, FISHER.reach)) return null
    return { prompt: 'Pamit kepada Pak Nelayan', interaction: 'talk', action: () => {
      this.meet(FISHER, this.standNear(FISHER), DIALOGS.farewellFisher, () => {
        this.release()
        this.progress.set({ fishermanFarewellDone: true })
      })
    } }
  }

  departWithCaptain() {
    this.meet(CAPTAIN, this.standNear(CAPTAIN), DIALOGS.departureCaptain, () => {
      this.release()
      this.busy = true
      this.scene.cameras.main.fadeOut(700)
      this.scene.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
        EventBus.emit('release-controls')
        EventBus.emit('mission-state', { cinematic: true })
        this.scene.scene.start('DepartureScene', { progress: this.progress })
      })
    })
  }

  // PRD §5.6: pedagang ikan memberi bekal; Malin berterima kasih (+Rendah Hati).
  meetSellerFarewell() {
    this.meet(SELLER, this.standNear(SELLER), DIALOGS.farewellSeller, () => this.transferItem('bekalIkan', SELLER.x, this.player.x, () => {
      this.release()
      const inventory = this.progress.state.inventory ?? []
      this.progress.set({
        inventory: inventory.includes('bekalIkan') ? inventory : [...inventory, 'bekalIkan'],
        fishProvisionReceived: true,
        departureRouteCompleted: true,
      })
      notify(`${STORY_ITEMS.bekalIkan.label} masuk ke tas`, STORY_ITEMS.bekalIkan.url)
      award(this.progress, 'terimaKasihPedagang')
      this.step = 'board'
    }))
  }

  // Interaksi yang tersedia di posisi Malin sekarang: { prompt, interaction, action } atau null.
  available() {
    const near = (x, reach) => Math.abs(this.player.x - x) <= reach
    const onDock = Math.abs(this.player.body.bottom - DOCK_FLOOR_Y) < 4
    switch (this.step) {
      case 'talk':
        return near(MOTHER.x, TALK_REACH) && { prompt: 'Bicara dengan Ibu', interaction: 'talk', action: () => this.meetMother() }
      case 'take':
        return near(BASKET.x, PICKUP_REACH) && { prompt: 'Ambil keranjang', interaction: 'pickup', action: () => this.take() }
      case 'carry':
        return near(SELLER.x, SELLER.reach) && { prompt: 'Serahkan keranjang ikan', interaction: 'deliver', action: () => this.meetSeller() }
      case 'fisher':
        return near(FISHER.x, FISHER.reach) && { prompt: 'Bicara dengan Pak Nelayan', interaction: 'talk', action: () => this.meetFisher() }
      case 'floats': {
        const float = this.floatInReach()
        return float && { prompt: 'Ambil pelampung', interaction: 'pickup', action: () => this.takeFloat(float) }
      }
      case 'net':
        return near(NET_X, FISHER.reach + 40) && { prompt: 'Perbaiki jaring', interaction: 'repair', action: () => this.repairNet() }
      case 'captain':
        return near(CAPTAIN.x, CAPTAIN.reach) && { prompt: 'Bicara dengan Kapten', interaction: 'talk', action: () => this.meetCaptain() }
      case 'sacks':
        if (!this.carrying) return onDock && near(SACK_PILE_X, PICKUP_REACH) && { prompt: 'Ambil karung', interaction: 'pickup', action: () => this.takeSack() }
        return this.ship.standingOnDeck() && near(HATCH.x, PICKUP_REACH + 30) && { prompt: 'Masukkan karung ke palka', interaction: 'load', action: () => this.loadSack() }
      case 'depart':
        return this.returnOption(near)
          ?? this.farewellFisherOption(near)
          ?? (near(SELLER.x, SELLER.reach) && { prompt: 'Pamit kepada Penjual Ikan', interaction: 'talk', action: () => this.meetSellerFarewell() })
      case 'board':
        return this.returnOption(near)
          ?? this.farewellFisherOption(near)
          ?? (near(CAPTAIN.x, CAPTAIN.reach) && { prompt: 'Bicara dengan Kapten untuk berangkat', interaction: 'talk', action: () => this.departWithCaptain() })
      default:
        return null
    }
  }

  // true = misi sedang memegang kendali, gerak pemain ditahan.
  update(input, climbing) {
    const { player } = this
    if (this.busy || this.choice) {
      player.setVelocityX(0)
      this.publish(null)
      return true
    }
    if (this.lines.length > 0) {
      player.setVelocityX(0)
      if (input.interactPressed) {
        this.lines.shift()
        if (this.lines.length === 0) {
          const after = this.afterDialog
          this.afterDialog = null
          after?.()
        } else {
          this.speak()
        }
      }
      this.publish(null)
      return true
    }

    if (this.step === 'depart' || this.step === 'board') this.roadItems.update()
    const grounded = player.body.blocked.down || player.body.touching.down || this.ship.onRamp
    const option = grounded && !climbing ? this.available() : null
    if (option && input.interactPressed) {
      option.action()
      this.publish(null)
      return true
    }
    this.publish(option?.prompt ?? null, option?.interaction ?? null)
    return false
  }
}
