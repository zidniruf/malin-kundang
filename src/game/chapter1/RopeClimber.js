import { EventBus } from '../EventBus'
import { malinClimbAsset } from '../malinAssets'
import { CLIMBABLE_ROPES } from './layout'

const REACH = 38
const SPEED = 135
const FRAME_STEP = 13 // jarak panjat (px dunia) per frame animasi
const TOP_EXIT_DISTANCE = 42 // hentikan pose panjat sebelum kaki melewati bibir platform
const TOP_EXIT_SPEED = 360 // dorongan kecil: cukup melewati bibir, lalu mendarat dengan physics

// Tali statis, bukan ayunan. Tetap memakai body Arcade yang sama dan input PlayerControls.
export default class RopeClimber {
  constructor(scene, player, jumpSpeed) {
    this.scene = scene
    this.player = player
    this.jumpSpeed = jumpSpeed
    this.rope = null
    this.toppingOut = false
    this.cooldownUntil = 0
    this.lastStatus = ''
    this.touchAction = 'climbUp'
    scene.events.once('shutdown', () => EventBus.emit('climb-state', { available: false, climbing: false, action: 'climbUp' }))
  }

  nearby() {
    if (this.rope) return this.rope
    if (this.toppingOut) return null
    if (this.scene.time.now < this.cooldownUntil) return null
    const { x, body } = this.player
    return CLIMBABLE_ROPES.find((rope) => Math.abs(x - rope.x) <= REACH
      && body.bottom >= rope.top - 12 && body.bottom <= rope.bottom + 18) ?? null
  }

  publish(nearby = null) {
    const available = Boolean(nearby)
    const climbing = Boolean(this.rope)
    // Pilih arah saat mendekati tali; pertahankan sepanjang perjalanan agar
    // melewati titik tengah tidak membalik arah. Ganti hanya di ujung tali.
    if (!nearby) {
      this.touchAction = 'climbUp'
    } else if (!climbing) {
      this.touchAction = this.player.body.bottom < (nearby.top + nearby.bottom) / 2 ? 'climbDown' : 'climbUp'
    } else if (this.player.body.bottom <= nearby.top + 1) {
      this.touchAction = 'climbDown'
    } else if (this.player.body.bottom >= nearby.bottom - 1) {
      this.touchAction = 'climbUp'
    }
    const action = this.touchAction
    const status = `${available}:${climbing}:${action}`
    if (status === this.lastStatus) return
    this.lastStatus = status
    EventBus.emit('climb-state', { available, climbing, action })
  }

  release() {
    // Lepas dari pose panjat; scene memilih animasi berikutnya bila melompat atau menapak.
    if (this.rope) this.player.play('malin-idle')
    this.rope = null
    this.toppingOut = false
    this.player.body.allowGravity = true
    this.cooldownUntil = this.scene.time.now + 250
    this.publish(false)
  }

  update(input, delta, nearby) {
    const { player } = this
    const grounded = player.body.blocked.down || player.body.touching.down
    if (this.toppingOut && grounded && player.body.velocity.y >= 0) this.toppingOut = false
    // Menahan tombol naik di atas platform tidak boleh menempel lalu melompat berulang.
    const climbingPastTop = nearby && input.climb < 0 && player.body.bottom <= nearby.top + 12
    if (!this.rope && nearby && input.climb !== 0 && !climbingPastTop) {
      this.rope = nearby
      player.body.allowGravity = false
      player.body.setVelocity(0, 0)
    }
    if (!this.rope) {
      this.publish(nearby)
      return false
    }
    if (input.jumpPressed || input.direction !== 0) {
      this.release()
      if (input.jumpPressed) {
        this.jumpOff(this.jumpSpeed)
      }
      return false
    }
    const { rope } = this
    if (input.climb < 0 && player.body.bottom <= rope.top + TOP_EXIT_DISTANCE) {
      this.release()
      this.toppingOut = true
      this.jumpOff(TOP_EXIT_SPEED)
      return false
    }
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
    this.publish(rope)
    // Di ujung bawah lepas ke tanah; ujung atas memakai transisi lompat kecil di atas.
    if (input.climb > 0 && feet >= rope.bottom) this.release()
    return true
  }

  jumpOff(speed) {
    this.player.setVelocityY(-speed)
    this.scene.airSince = this.scene.time.now
    this.scene.jumped = true
    this.scene.showFrame(26)
  }
}
