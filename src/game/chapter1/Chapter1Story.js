import Phaser from 'phaser'
import { EventBus } from '../EventBus'
import { fishBasketAsset, malinPickupAsset, sackBackAsset } from '../malinAssets'
import { preloadAsset } from '../preloadAsset'
import { floatItemAsset } from './items'
import { HATCH } from './ShipDeck'
import basketAnchors from './basketAnchors.json'

// Alur misi Chapter 1 hari pertama (PRD_Chapter1 §5.1–§5.3 + Bagian "Membantu di Pelabuhan").
// Satu pengendali supaya HUD hanya menerima satu tujuan/prompt/dialog (event `mission-state`).
//   talk → take → carry      Ibu, keranjang ikan, penjual ikan
//   fisher → floats → net    nelayan memberi tugas, 3 pelampung, perbaiki jaring + tawaran merantau
//   captain → sacks → home   kapten memberi tugas, muat 3 karung, lalu pulang (cinematic menyusul)
// Progres disimpan di Chapter1Progress; langkah awal diturunkan dari sana (`?bagian=` di dev).
// Belum termasuk: stability meter / Jaga Ikan, Poin Kebajikan, cinematic pulang.
const MOTHER = { id: 'ibu', name: 'Ibu', x: 610, gap: 75 } // gap = jarak minimal saat berbicara
const BASKET = { x: 520, y: 606, scale: 0.55, textureKey: 'c1-kit-basket-fish' } // sama dengan layout.js
const SELLER = { id: 'penjual', name: 'Penjual Ikan', x: 4860, reach: 130 } // x = tempat penjual berdiri saat berbicara
const DELIVERY_X = 4790 // tempat Malin menaruh keranjang, di depan lapak
const FISHER = { id: 'nelayan', name: 'Pak Nelayan', x: 5655, reach: 120 }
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
const REPAIR_HOLD = 1100 // ms berjongkok saat memperbaiki jaring

const OBJECTIVES = {
  talk: () => 'Temui Ibu di depan rumah.',
  take: () => 'Ambil keranjang ikan di dekat Ibu.',
  carry: () => 'Antarkan keranjang ikan ke penjual di pasar.',
  fisher: () => 'Bantu nelayan di dermaga, di sebelah kanan pasar.',
  floats: (s) => `Kumpulkan pelampung yang hanyut di dermaga (${s.floatsCollected}/${FLOATS.length}).`,
  net: () => 'Kembali ke nelayan dan perbaiki jaringnya.',
  captain: () => 'Temui kapten kapal dagang di pelabuhan.',
  sacks: (s) => `Naik titian dan masukkan karung ke palka kapal (${s.sacksLoaded}/${SACK_GOAL}).`,
  home: () => 'Pulang ke rumah dan minta izin kepada Ibu.',
}
const DIALOGS = {
  talk: [
    { name: 'Ibu', text: 'Malin, tolong antarkan ikan ini ke pasar, Nak. Hasil tangkapan hari ini harus segera dijual.' },
    { name: 'Malin', text: 'Baik, Bu. Malin akan membawanya sekarang.' },
  ],
  carry: [
    { name: 'Malin', text: 'Permisi, ini ikan hasil tangkapan titipan Ibu.' },
    { name: 'Penjual Ikan', text: 'Wah, Malin! Banyak sekali ikannya. Taruh di sini saja, Nak.' },
  ],
  thanks: [
    { name: 'Penjual Ikan', text: 'Terima kasih, Malin. Ikannya masih segar, kamu anak yang rajin.' },
    { name: 'Malin', text: 'Sama-sama, Bu.' },
    // Jembatan ke Bagian 2 (PRD_Chapter1 §5.2): penjual memberi tahu nelayan butuh bantuan.
    { name: 'Penjual Ikan', text: 'Oh ya, tadi Pak Nelayan di dermaga kelihatan kesulitan. Pelampung jaringnya banyak yang lepas terbawa ombak.' },
    { name: 'Penjual Ikan', text: 'Kalau sempat, bantulah dia, Nak. Dia ada di dermaga, di sebelah kanan pasar.' },
    { name: 'Malin', text: 'Baik, Bu. Malin ke sana sekarang.' },
  ],
  fisherTask: [
    { name: 'Malin', text: 'Permisi, Pak. Kata Bu Penjual, Bapak sedang butuh bantuan?' },
    { name: 'Pak Nelayan', text: 'Malin! Iya, ombak tadi pagi menghanyutkan pelampung jaringku. Ada tiga yang tersangkut di sekitar dermaga.' },
    { name: 'Pak Nelayan', text: 'Tolong kumpulkan, ya. Tanpa pelampung, jaring ini akan tenggelam.' },
    { name: 'Malin', text: 'Baik, Pak. Malin cari sekarang.' },
  ],
  fisherThanks: [
    { name: 'Pak Nelayan', text: 'Terima kasih banyak, Malin. Kau memang anak yang suka membantu orang lain.' },
    { name: 'Malin', text: 'Sama-sama, Pak. Senang rasanya bisa membantu.' },
    { name: 'Pak Nelayan', text: 'Malin, banyak pemuda dari kampung ini yang pergi ke pulau seberang untuk berdagang. Ada yang dulu hidup sederhana, tetapi setelah bekerja keras mereka berhasil memiliki usaha sendiri.' },
    { name: 'Malin', text: 'Benarkah, Pak? Berarti di sana banyak kesempatan untuk mendapat penghasilan yang lebih baik?' },
    { name: 'Pak Nelayan', text: 'Benar, Nak. Kebetulan kapal dagang di pelabuhan sedang mencari awak yang rajin. Coba temui kaptennya.' },
    { name: 'Malin', text: 'Baik, Pak. Malin ke pelabuhan sekarang.' },
  ],
  captainTask: [
    { name: 'Malin', text: 'Permisi, Pak Kapten. Kata Pak Nelayan, kapal ini sedang mencari awak?' },
    { name: 'Kapten', text: 'Benar, anak muda. Tapi bekerja di kapal itu berat. Buktikan dulu kesungguhanmu.' },
    { name: 'Kapten', text: 'Angkut tiga karung dagangan dari tumpukan itu. Naik lewat titian, lalu masukkan ke palka di dek.' },
    { name: 'Malin', text: 'Baik, Pak Kapten!' },
  ],
  captainThanks: [
    { name: 'Kapten', text: 'Kau rajin sekali, Malin. Tidak mengeluh sedikit pun.' },
    { name: 'Kapten', text: 'Kapal kami berangkat besok pagi. Kalau ibumu mengizinkan, datanglah ke sini.' },
    { name: 'Malin', text: 'Terima kasih, Pak Kapten! Malin akan minta izin kepada Ibu dulu.' },
  ],
}

export function preloadChapter1Story(scene) {
  const { key, url, frameWidth, frameHeight } = malinPickupAsset
  preloadAsset(scene, key, url, { frameWidth, frameHeight })
  for (const asset of [fishBasketAsset, sackBackAsset]) {
    preloadAsset(scene, asset.key, asset.url, { frameWidth: asset.frameWidth, frameHeight: asset.frameHeight })
  }
  preloadAsset(scene, floatItemAsset.key, floatItemAsset.url)
}

// Langkah misi diturunkan dari progres Chapter 1 (mendukung mulai dari bagian lain).
function stepFrom(state) {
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
    this.busy = false // animasi angkat/taruh/jalan sedang berjalan
    this.lines = []
    this.npc = null // NPC yang sedang diajak bicara
    this.partner = null // data NPC itu (MOTHER / SELLER / FISHER / CAPTAIN)
    this.afterDialog = null
    this.lastState = ''

    if (!scene.anims.exists('malin-pickup')) {
      scene.anims.create({
        key: 'malin-pickup',
        frames: scene.anims.generateFrameNumbers(malinPickupAsset.key, { start: 0, end: 7 }),
        frameRate: 6,
      })
    }
    this.prop = scene.children.list.find((item) => item.texture?.key === BASKET.textureKey) ?? null
    this.back = scene.add.image(0, 0, fishBasketAsset.key)
      .setDepth(player.depth - 0.01)
      .setVisible(false)
    this.floats = this.createFloats()
    // Setelah physics dan animasi frame ini selesai, supaya bawaan tidak tertinggal.
    scene.events.on(Phaser.Scenes.Events.POST_UPDATE, this.followPlayer, this)
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      scene.events.off(Phaser.Scenes.Events.POST_UPDATE, this.followPlayer, this)
      player.off(Phaser.Animations.Events.ANIMATION_COMPLETE, this.onPutDown, this)
    })
    if (this.step === 'carry') this.prop?.setVisible(false)
    if (this.stepAtLeast('fisher')) this.placeBasketAtStall()
    this.publish(null)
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

  collectFloats() {
    const { body } = this.player
    for (const float of this.floats) {
      if (float.taken) continue
      const { x, y } = float.image
      const top = y - float.image.displayHeight
      if (x < body.left - FLOAT_REACH.x || x > body.right + FLOAT_REACH.x) continue
      if (y < body.top - FLOAT_REACH.top || top > body.bottom) continue
      float.taken = true
      this.scene.tweens.add({
        targets: float.image,
        y: body.top,
        alpha: 0,
        scale: floatItemAsset.scale * 0.6,
        duration: 320,
        ease: 'Quad.in',
        onComplete: () => float.image.setVisible(false),
      })
      const count = this.floats.filter((f) => f.taken).length
      this.progress.set({ floatsCollected: count })
      if (count >= FLOATS.length) this.step = 'net'
    }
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
    const state = { objective, prompt, dialog, interaction: dialog ? 'continue' : interaction }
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
    const name = this.lines[0]?.name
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
      this.crouch(() => {
        this.progress.set({ netRepaired: true })
        this.meet(FISHER, this.standNear(FISHER), DIALOGS.fisherThanks, () => {
          this.release()
          this.step = 'captain'
          this.progress.set({ fishermanQuestCompleted: true, merchantOpportunityDiscovered: true })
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
    })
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
      case 'net':
        return near(NET_X, FISHER.reach + 40) && { prompt: 'Perbaiki jaring', interaction: 'repair', action: () => this.repairNet() }
      case 'captain':
        return near(CAPTAIN.x, CAPTAIN.reach) && { prompt: 'Bicara dengan Kapten', interaction: 'talk', action: () => this.meetCaptain() }
      case 'sacks':
        if (!this.carrying) return onDock && near(SACK_PILE_X, PICKUP_REACH) && { prompt: 'Ambil karung', interaction: 'pickup', action: () => this.takeSack() }
        return this.ship.standingOnDeck() && near(HATCH.x, PICKUP_REACH + 30) && { prompt: 'Masukkan karung ke palka', interaction: 'load', action: () => this.loadSack() }
      default:
        return null
    }
  }

  // true = misi sedang memegang kendali, gerak pemain ditahan.
  update(input, climbing) {
    const { player } = this
    if (this.busy) {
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

    if (this.step === 'floats') this.collectFloats()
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
