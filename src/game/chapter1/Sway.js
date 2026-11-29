import Phaser from 'phaser'

// Gambar diam yang bergoyang di tempat (angin / tanaman hidup). Tekstur dibagi menjadi irisan
// mendatar; tiap irisan digeser ke samping mengikuti gelombang, makin jauh dari ujung yang
// tertanam makin besar geserannya. Irisan tidak diputar, jadi tampil sama di semua renderer.
//   anchor 'top' (tali menggantung) | 'bottom' (tanaman/duri di tanah)
//   amp    geseran terbesar (px dunia)     speed  kecepatan ayunan
//   ropeId   tali panjat: ayunan mengecil selama dipanjat
//   breathe  mengembang-mengempis (0..1) dari ujung yang tertanam
// Waktu memakai performance.now() agar ayunan menyambung dari intro ke gameplay.
const SLICE = 9 // tinggi irisan (px dunia)

export default class Sway {
  // left/top/w/h = kotak gambar di dunia.
  constructor(scene, { key, left, top, w, h, depth, flip = false }, { anchor = 'bottom', amp = 4, speed = 1.6, breathe = 0, ropeId = null } = {}) {
    this.scene = scene
    this.box = { left, top, w, h }
    this.opts = { anchor, amp, speed, breathe, ropeId }
    this.calm = 1
    this.phase = left * 0.013 // tiap objek bergoyang tidak serempak
    this.still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const texture = scene.textures.get(key)
    const source = texture.getSourceImage()
    const count = Math.max(4, Math.min(source.height, Math.round(h / SLICE)))
    this.slices = []
    for (let i = 0; i < count; i += 1) {
      const y0 = Math.round((i * source.height) / count)
      const y1 = Math.round(((i + 1) * source.height) / count)
      const name = `sway-${count}-${i}`
      if (!texture.has(name)) texture.add(name, 0, 0, y0, source.width, y1 - y0)
      const image = scene.add.image(0, 0, key, name).setOrigin(0.5, 0).setDepth(depth).setFlipX(flip)
      this.slices.push({ image, y0: y0 / source.height, y1: y1 / source.height })
    }
    this.scaleX = w / source.width
    this.scaleY = h / source.height
    this.update()
    scene.events.on(Phaser.Scenes.Events.UPDATE, this.update, this)
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => scene.events.off(Phaser.Scenes.Events.UPDATE, this.update, this))
  }

  update() {
    const { left, top, w, h } = this.box
    const { worldView } = this.scene.cameras.main
    // Di luar layar tidak perlu digerakkan (worldView masih 0 pada frame pertama).
    if (worldView.width > 0 && (left > worldView.right + 80 || left + w < worldView.x - 80) && this.placed) return
    this.placed = true
    const { anchor, amp, speed, breathe } = this.opts
    const time = this.still ? 0 : (performance.now() / 1000) * speed + this.phase
    // Tali yang sedang dipanjat hampir diam, supaya tetap berada di tangan Malin.
    const held = this.opts.ropeId && this.scene.ropeClimber?.rope?.id === this.opts.ropeId
    this.calm += ((held ? 0.2 : 1) - this.calm) * 0.08
    const move = this.still ? 0 : amp * this.calm
    const breath = this.still ? 0 : breathe * Math.sin(time * 1.3)
    const sx = 1 - breath * 0.5
    const sy = 1 + breath
    const fixedY = anchor === 'top' ? top : top + h
    for (const { image, y0, y1 } of this.slices) {
      const middle = (y0 + y1) / 2
      const free = anchor === 'top' ? middle : 1 - middle // 0 = tertanam, 1 = ujung bebas
      const bend = free ** 1.3
      const wave = Math.sin(time - free * 1.8) + 0.3 * Math.sin(time * 2.3 - free * 3)
      const y = anchor === 'top' ? fixedY + y0 * h * sy : fixedY - (1 - y0) * h * sy
      image.setPosition(left + w / 2 + bend * move * wave, y)
      image.setScale(this.scaleX * sx, this.scaleY * sy)
    }
  }
}
