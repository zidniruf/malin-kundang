import Phaser from 'phaser'
import { EventBus } from '../EventBus'
import { fishBasketAsset, malinPickupAsset } from '../malinAssets'
import { preloadAsset } from '../preloadAsset'
import basketAnchors from './basketAnchors.json'

// Misi 1 (PRD_Chapter1 §5.1): bicara dengan Ibu → ambil keranjang → antar ke penjual di pasar.
// Belum termasuk: stability meter / tombol Jaga Ikan, dan Misi 2 (berjualan).
const MOTHER = { id: 'ibu', name: 'Ibu', x: 610, gap: 75 } // gap = jarak minimal saat berbicara
const BASKET = { x: 520, y: 606, scale: 0.55, textureKey: 'c1-kit-basket-fish' } // sama dengan layout.js
const SELLER = { id: 'penjual', name: 'Penjual Ikan', x: 4860, reach: 130 } // x = tempat penjual berdiri saat berbicara
const DELIVERY_X = 4790 // tempat Malin menaruh keranjang, di depan lapak
const TALK_REACH = 110
const PICKUP_REACH = 90
const FRAME = 280
const BASKET_TINT = 0xe6cda6 // samakan dengan warna keranjang di sheet angkat

const OBJECTIVES = {
  talk: 'Temui Ibu di depan rumah.',
  take: 'Ambil keranjang ikan di dekat Ibu.',
  carry: 'Antarkan keranjang ikan ke penjual di pasar.',
  done: 'Bantu nelayan di ujung dermaga, di sebelah kanan pasar.',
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
    { name: 'Penjual Ikan', text: 'Kalau sempat, bantulah dia, Nak. Dia ada di ujung dermaga, di sebelah kanan pasar.' },
    { name: 'Malin', text: 'Baik, Bu. Malin ke sana sekarang.' },
  ],
}

export function preloadFishDelivery(scene) {
  const { key, url, frameWidth, frameHeight } = malinPickupAsset
  preloadAsset(scene, key, url, { frameWidth, frameHeight })
  preloadAsset(scene, fishBasketAsset.key, fishBasketAsset.url, {
    frameWidth: fishBasketAsset.frameWidth,
    frameHeight: fishBasketAsset.frameHeight,
  })
}

// Langkah misi diturunkan dari progres Chapter 1 (mendukung mulai dari bagian lain).
function stepFrom(state) {
  if (state.fishDeliveryCompleted) return 'done'
  if (state.fishBasketCollected) return 'carry'
  if (state.motherTalked) return 'take'
  return 'talk'
}

export default class FishDelivery {
  constructor(scene, player, progress) {
    this.scene = scene
    this.player = player
    this.progress = progress
    this.step = stepFrom(progress.state) // talk → take → carry → done
    this.busy = false // animasi angkat/taruh sedang berjalan
    this.lines = []
    this.npc = null // NPC yang sedang diajak bicara
    this.partner = null // data NPC itu (MOTHER / SELLER)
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
    this.basket = scene.add.image(0, 0, fishBasketAsset.key)
      .setDepth(player.depth - 0.01)
      .setTint(BASKET_TINT)
      .setVisible(false)
    // Setelah physics dan animasi frame ini selesai, supaya keranjang tidak tertinggal.
    scene.events.on(Phaser.Scenes.Events.POST_UPDATE, this.followPlayer, this)
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      scene.events.off(Phaser.Scenes.Events.POST_UPDATE, this.followPlayer, this)
      player.off(Phaser.Animations.Events.ANIMATION_COMPLETE, this.onPutDown, this)
    })
    if (this.step === 'carry') this.prop?.setVisible(false)
    if (this.step === 'done') this.placeBasketAtStall()
    this.publish(null)
  }

  placeBasketAtStall() {
    this.prop?.setPosition(DELIVERY_X - this.prop.displayWidth / 2, BASKET.y - this.prop.displayHeight).setVisible(true)
  }

  followPlayer() {
    const { player, basket } = this
    const anchor = this.step === 'carry'
      ? basketAnchors[player.texture.key]?.[player.frame.name] : null // sheet angkat sudah berisi keranjang
    basket.setVisible(Boolean(anchor))
    if (!anchor) return
    const side = player.flipX ? -1 : 1
    const [x, y, tilt] = anchor
    basket.setPosition(
      player.x + side * (x - FRAME / 2) * player.scaleX,
      player.y + (y - FRAME) * player.scaleY, // origin Malin di dasar sel
    )
    basket.setFrame(tilt).setFlipX(player.flipX).setScale(player.scaleX, player.scaleY)
  }

  // Terbitkan hanya saat berubah (React tidak dirender ulang tiap frame).
  publish(prompt, interaction = null) {
    const dialog = this.lines[0] ?? null
    const state = { objective: OBJECTIVES[this.step], prompt, dialog, interaction: dialog ? 'continue' : interaction }
    const key = JSON.stringify(state)
    if (key === this.lastState) return
    this.lastState = key
    EventBus.emit('mission-state', state)
  }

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

  take() {
    this.busy = true
    const x = this.standFor(BASKET.x)
    this.walkTo(x, () => {
      this.player.setFlipX(false)
      this.prop?.setVisible(false)
      this.player.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => {
        this.step = 'carry'
        this.progress.set({ fishBasketCollected: true })
        this.busy = false
        this.player.play('malin-idle')
      })
      this.player.play('malin-pickup')
    })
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

  meetMother() {
    // Beri jarak bila Malin berdiri terlalu dekat/menumpuk dengan Ibu.
    const { x } = this.player
    const side = x < MOTHER.x ? -1 : 1
    const standX = Math.abs(x - MOTHER.x) < MOTHER.gap ? MOTHER.x + side * MOTHER.gap : x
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
    this.step = 'done'
    this.busy = false
    this.progress.set({ fishDeliveryCompleted: true })
    this.talk(DIALOGS.thanks, SELLER.x, () => this.release())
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

    const grounded = player.body.blocked.down || player.body.touching.down
    let prompt = null
    let interaction = null
    let action = null
    if (grounded && !climbing) {
      const near = (x, reach) => Math.abs(player.x - x) <= reach
      if (this.step === 'talk' && near(MOTHER.x, TALK_REACH)) {
        prompt = 'Bicara dengan Ibu'
        interaction = 'talk'
        action = () => this.meetMother()
      } else if (this.step === 'take' && near(BASKET.x, PICKUP_REACH)) {
        prompt = 'Ambil keranjang'
        interaction = 'pickup'
        action = () => this.take()
      } else if (this.step === 'carry' && near(SELLER.x, SELLER.reach)) {
        prompt = 'Serahkan keranjang ikan'
        interaction = 'deliver'
        action = () => this.meetSeller()
      }
    }
    if (action && input.interactPressed) {
      action()
      prompt = null
      interaction = null
    }
    this.publish(prompt, interaction)
    return this.busy || this.lines.length > 0
  }
}
