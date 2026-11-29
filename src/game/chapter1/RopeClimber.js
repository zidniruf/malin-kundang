import { EventBus } from '../EventBus'
import { malinClimbAsset } from '../malinAssets'
import { CLIMBABLE_ROPES } from './layout'

const REACH = 38
const SPEED = 135
const FRAME_STEP = 13 // jarak panjat (px dunia) per frame animasi

// Tali statis, bukan ayunan. Tetap memakai body Arcade yang sama dan input PlayerControls.
export default class RopeClimber {
  constructor(scene, player, jumpSpeed) {
    this.scene = scene
    this.player = player
    this.jumpSpeed = jumpSpeed
    this.rope = null
    this.cooldownUntil = 0
    this.lastStatus = ''
    scene.events.once('shutdown', () => EventBus.emit('climb-state', { available: false, climbing: false }))
  }

  nearby() {
    if (this.rope) return this.rope
    if (this.scene.time.now < this.cooldownUntil) return null
    const { x, body } = this.player
    return CLIMBABLE_ROPES.find((rope) => Math.abs(x - rope.x) <= REACH
      && body.bottom >= rope.top - 12 && body.bottom <= rope.bottom + 18) ?? null
  }

  publish(available) {
    const climbing = Boolean(this.rope)
    const status = `${available}:${climbing}`
    if (status === this.lastStatus) return
    this.lastStatus = status
    EventBus.emit('climb-state', { available, climbing })
  }

  release() {
    // Lepas dari pose panjat; scene memilih animasi berikutnya bila melompat atau menapak.
    if (this.rope) this.player.play('malin-idle')
    this.rope = null
    this.player.body.allowGravity = true
    this.cooldownUntil = this.scene.time.now + 250
    this.publish(false)
  }

  update(input, delta, nearby) {
    const { player } = this
    if (!this.rope && nearby && input.climb !== 0) {
      this.rope = nearby
      player.body.allowGravity = false
      player.body.setVelocity(0, 0)
    }
    if (!this.rope) {
      this.publish(Boolean(nearby))
      return false
    }
    if (input.jumpPressed || input.direction !== 0) {
      this.release()
      if (input.jumpPressed) {
        player.setVelocityY(-this.jumpSpeed)
        player.play('malin-jump', true)
      }
      return false
    }
    const { rope } = this
    const offset = player.displayOriginY * player.scaleY - player.body.offset.y * player.scaleY - player.body.height
    const feet = Math.max(rope.top, Math.min(rope.bottom,
      player.body.bottom + input.climb * SPEED * Math.min(delta, 50) / 1000))
    player.body.reset(rope.x, feet + offset)
    // Body.reset() memakai sudut sprite sebelum offset collider diterapkan.
    // Sinkronkan offset/posisi sebelumnya agar postUpdate tidak menambahkan gerak semu.
    player.body.updateFromGameObject()
    player.body.prev.copy(player.body.position)
    player.body.prevFrame.copy(player.body.position)
    player.body.autoFrame.copy(player.body.position)
    player.body.allowGravity = false
    const frame = Math.floor((rope.bottom - feet) / FRAME_STEP) % malinClimbAsset.frameCount
    player.anims.stop()
    player.setTexture(malinClimbAsset.key, frame)
    this.publish(true)
    // Di ujung bawah lepas ke tanah; di atas tunggu pemain berjalan/lompat ke platform.
    if (input.climb > 0 && feet >= rope.bottom) this.release()
    return true
  }
}
