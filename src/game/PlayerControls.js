import { EventBus } from './EventBus'

export default class PlayerControls {
  constructor(scene) {
    this.keyboard = scene.input.keyboard
    this.keys = this.keyboard.addKeys({
      left: 'LEFT', right: 'RIGHT', a: 'A', d: 'D', jump: 'SPACE', up: 'UP', down: 'DOWN', w: 'W', s: 'S',
    })
    this.touch = { left: false, right: false, jump: false, climbUp: false, climbDown: false }
    this.jumpHeld = false
    // Interaksi disimpan sebagai satu ketukan, supaya ketukan singkat tidak terlewat antar-frame.
    this.interactQueued = false
    this.onInteractKey = (event) => {
      if (!event.repeat) this.interactQueued = true
    }
    this.keyboard.on('keydown-E', this.onInteractKey)
    this.onControl = ({ action, pressed }) => {
      if (action === 'interact' && pressed) this.interactQueued = true
      if (Object.hasOwn(this.touch, action)) this.touch[action] = pressed
    }
    this.reset = () => {
      this.keyboard.resetKeys()
      this.touch = { left: false, right: false, jump: false, climbUp: false, climbDown: false }
      this.jumpHeld = false
      this.interactQueued = false
    }
    EventBus.on('control', this.onControl)
    EventBus.on('release-controls', this.reset)
    window.addEventListener('blur', this.reset)
    this.onVisibilityChange = () => {
      if (document.hidden) this.reset()
    }
    document.addEventListener('visibilitychange', this.onVisibilityChange)
  }

  read({ canClimb = false } = {}) {
    const left = this.keys.left.isDown || this.keys.a.isDown || this.touch.left
    const right = this.keys.right.isDown || this.keys.d.isDown || this.touch.right
    const jump = this.keys.jump.isDown || (!canClimb && this.keys.up.isDown) || this.touch.jump
    const climbUp = this.keys.w.isDown || this.keys.up.isDown || this.touch.climbUp
    const climbDown = this.keys.s.isDown || this.keys.down.isDown || this.touch.climbDown
    const jumpPressed = jump && !this.jumpHeld
    this.jumpHeld = jump
    const interactPressed = this.interactQueued
    this.interactQueued = false
    return { interactPressed, direction: Number(right) - Number(left), jumpPressed, climb: Number(climbDown) - Number(climbUp) }
  }

  destroy() {
    this.keyboard.off('keydown-E', this.onInteractKey)
    EventBus.off('control', this.onControl)
    EventBus.off('release-controls', this.reset)
    window.removeEventListener('blur', this.reset)
    document.removeEventListener('visibilitychange', this.onVisibilityChange)
    this.reset()
  }
}
