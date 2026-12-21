import Phaser from 'phaser'
import { SAIL_DURATION } from './state'

// Pelayaran Chapter 2: sudut pandang Malin di belakang roda kemudi, menatap sepanjang geladak ke haluan dan
// laut. Memutar roda membelokkan kapal ke kiri/kanan untuk menghindari karang. Semua karang ditentukan oleh waktu
// (deterministik), jadi tidak ada state karang yang perlu disimpan: memuat simpanan cukup melanjutkan
// `stormElapsed`.
//
// Lapisan (dari belakang): laut+langit `sail-sea`, langit bergeser pelan, laut yang dipotong jadi irisan
// horizontal dan digoyang (riak), buih bergerak ke arah kapal, layar `h-layar` (berkibar), geladak
// `h-kapal-depan`, karang (digambar di depan geladak supaya tetap terlihat; hilang tepat di haluan), roda
// `h-roda` (berputar mengikuti kemudi) dan tangan `h-tangan`, hujan, peredam cahaya, kilat.
// Semua gambar `h-*` besar memakai kanvas 2400×1600 yang sama dengan `sail-sea` (ditumpuk di 0,0).
// `storm` (0–1) mengatur kekuatan badai: gelap, goyang, hujan, kilat.
export const IMAGE = { w: 2400, h: 1600, horizon: 565, seaBottom: 790 }
export const SAIL = {
  speed: 1.4, // satuan jalur per detik
  maxHeading: 1.3,
  approach: 3200, // ms sebuah karang bergerak dari cakrawala ke haluan
  firstAt: 2500,
  practice: 3, // tiga karang pertama jarang dan di sisi yang jelas (latihan)
  practiceEvery: 2400,
  every: 1500,
  hitZ: 0.88, // progres saat karang dianggap sampai di haluan
  hitHalf: 0.32, // setengah lebar karang (satuan jalur)
  poolSize: 8,
  drill: 0.6, // latihan kemudi: belokkan sampai ±0,6 di kedua sisi
}
// Roda, tangan, tiga karang, dan percikan digabung ke satu tekstur (atlas) saat adegan dibangun: lebih
// sedikit tekstur dalam satu frame menjaga urutan gambar tetap benar di perangkat dengan GPU terbatas.
const ATLAS = 'c2-sail-atlas'
const ATLAS_PARTS = {
  wheel: ['c2-h-roda', 0, 0],
  handLarm: ['c2-h-tangan-kiri-lengan', 900, 0], handRarm: ['c2-h-tangan-kanan-lengan', 1120, 0],
  handLhand: ['c2-h-tangan-kiri-tangan', 900, 620], handRhand: ['c2-h-tangan-kanan-tangan', 1060, 620],
  wave0: ['c2-fx-ombak-0', 1330, 0], wave1: ['c2-fx-ombak-1', 1330, 30], wave2: ['c2-fx-ombak-2', 1330, 80],
  sprayL: ['c2-fx-riak-kiri', 900, 1320], sprayR: ['c2-fx-riak-kanan', 900, 1470],
  rock0: ['c2-rock-0', 0, 900], rock1: ['c2-rock-1', 512, 900], rock2: ['c2-rock-2', 1024, 900], splash: ['c2-fx-splash', 0, 1300],
}
const ROCK_KEYS = ['rock0', 'rock1', 'rock2']
function buildAtlas(scene) {
  if (scene.textures.exists(ATLAS)) return
  const canvas = scene.textures.createCanvas(ATLAS, 2048, 2048)
  for (const [name, [key, x, y]] of Object.entries(ATLAS_PARTS)) {
    const image = scene.textures.get(key).getSourceImage()
    canvas.context.drawImage(image, x, y)
    canvas.add(name, 0, x, y, image.width, image.height)
  }
  canvas.refresh()
}
// Rig tangan (art-source/tools/build_malin_hand_rig.py): tiap tangan dua ruas, tangan dan lengan, disambung di
// pergelangan. pivot = titik putar pada ruas (px). wrist = pergelangan relatif pusat kepalan pada ruas tangan.
// grip = titik genggam pada roda relatif pusat roda (px gambar roda 900x900, pada posisi jam 9 / jam 3).
const HAND_SIDES = [
  { id: 'L', dir: -1, grip: [-320, 20], hand: { w: 156, h: 270, pivot: [78, 155] }, arm: { w: 210, h: 578, pivot: [116, 45] }, wrist: [-26, 80] },
  { id: 'R', dir: 1, grip: [320, 20], hand: { w: 152, h: 245, pivot: [76, 120] }, arm: { w: 196, h: 603, pivot: [79, 45] }, wrist: [23, 90] },
]
const HAND_SCALE = 1.04 // skala ruas relatif skala roda
const GRIP_FOLLOW = 0.3 // bagian putaran roda yang diikuti titik genggam
const MAX_BEND = 0.5 // batas tekukan pergelangan (rad)
const WHEEL = { x: 1200, y: 1170, scale: 0.78, turn: 0.9 } // pusat roda pada kanvas gambar, skala, putaran maksimum (rad)
const SAIL_PIVOT = { x: 1200, y: 480 } // pangkal tiang: layar mengembang dari sini
const SEA = { y0: 565, y1: 1400, slice: 24 } // bagian laut yang diriakkan
const SUN = { x: 330, y: 410 } // matahari pada kanvas gambar
const CAM_DOWN = 0.13 // pergeseran adegan ke bawah (pecahan tinggi layar)
const PASS_END = 1.5 // progres saat karang yang lolos sudah keluar layar di samping kapal
const ROCK_SCALE = 0.85
const WAVE_FRAMES = ['wave0', 'wave1', 'wave2']
const WAVE_WIDTH = [697, 700, 689] // lebar asli tiap puncak ombak (px)
// Titik percikan di sisi lambung (kanvas gambar), digambar di belakang geladak: lebar tampil dan fase.
const SPRAYS = [
  { frame: 'sprayL', x: 330, y: 1070, w: 440, phase: 0, minStorm: 0 },
  { frame: 'sprayR', x: 2070, y: 1070, w: 440, phase: 0.45, minStorm: 0 },
  { frame: 'sprayL', x: 640, y: 890, w: 280, phase: 0.7, minStorm: 0.6 },
  { frame: 'sprayR', x: 1760, y: 890, w: 280, phase: 0.2, minStorm: 0.6 },
]
const FOAM_COUNT = 44
const FOAM_DRIFT = 0.45 // buih hanya bergeser sebagian dari belokan, supaya laut tidak terasa terus berputar
const RAIN_COUNT = 70

// Kotak karang di layar (kanvas gambar) pada waktu `t` untuk karang yang muncul di `born`; null bila belum/tak terlihat.
// Sama dengan pathPoint di bawah, ditulis di sini karena jadwal dibangun saat modul dimuat.
const ROCK_W = 512
const ROCK_H = 400
const rockBox = (lane, born, t) => {
  const z = (t - born) / SAIL.approach
  if (!(z > 0.15 && z < SAIL.hitZ)) return null
  const s = 0.05 + 0.8 * z ** 1.6
  return {
    x: IMAGE.w / 2 + lane * (60 + 560 * z),
    y: IMAGE.horizon + (IMAGE.seaBottom - IMAGE.horizon) * z ** 1.5,
    w: ROCK_W * ROCK_SCALE * s, h: ROCK_H * ROCK_SCALE * s,
  }
}
// Jumlah momen (tiap 100 ms) saat karang baru tampak bertumpuk dengan karang yang sudah dijadwalkan.
const clashCount = (rocks, lane, born) => {
  let n = 0
  for (let t = born; t < born + SAIL.approach * SAIL.hitZ; t += 100) {
    const a = rockBox(lane, born, t)
    if (!a) continue
    for (const rock of rocks) {
      const b = rockBox(rock.lane, rock.t, t)
      if (b && Math.abs(a.x - b.x) < 1.15 * (a.w + b.w) / 2 && Math.abs(a.y - b.y) < (a.h + b.h) / 2) { n++; break }
    }
  }
  return n
}
const LANE_LIMIT = 1.25 // jalur terjauh yang masih bisa dijangkau kemudi
const PAIR_PAUSE = 400 // jeda tambahan sebelum pasangan karang, supaya tidak menyusul karang di depannya
const LANE_SHIFTS = Array.from({ length: 101 }, (_, i) => (i - 50) * 0.05).sort((x, y) => Math.abs(x) - Math.abs(y))

// Jadwal deterministik. Jalur dipilih yang paling dekat dengan pola sinus tetapi tidak menumpuk dengan karang lain di layar.
function buildSchedule() {
  const rocks = []
  const practiceLanes = [0.8, -0.8, 0.6]
  for (let k = 0, t = SAIL.firstAt; t < SAIL_DURATION - SAIL.approach * SAIL.hitZ; k++, t += k <= SAIL.practice ? SAIL.practiceEvery : SAIL.every + (k % 3 === 2 && k >= SAIL.practice ? PAIR_PAUSE : 0)) {
    if (k < SAIL.practice) { rocks.push({ id: rocks.length, t, lane: practiceLanes[k], kind: k % 3 }); continue }
    const base = Math.sin(k * 2.399) * 0.9
    const pair = k % 3 === 2 // setiap karang ketiga berpasangan dengan celah ±0,5 jalur supaya selalu ada jalan
    let best = null
    for (const shift of LANE_SHIFTS) {
      const lane = Math.max(-LANE_LIMIT, Math.min(LANE_LIMIT, base + shift))
      let score = clashCount(rocks, lane, t)
      if (pair) {
        const partner = lane + (lane > 0 ? -1.1 : 1.1)
        if (Math.abs(partner) > LANE_LIMIT + 0.1) continue
        score += clashCount([...rocks, { t, lane }], partner, t)
      }
      if (!best || score < best.score) best = { score, lane }
      if (score === 0) break
    }
    const lane = best ? best.lane : base
    rocks.push({ id: rocks.length, t, lane, kind: k % 3 })
    if (pair) rocks.push({ id: rocks.length, t, lane: lane + (lane > 0 ? -1.1 : 1.1), kind: (k + 1) % 3 })
  }
  return rocks
}
export const ROCKS = buildSchedule()

export const rockZ = (rock, elapsed) => (elapsed - rock.t) / SAIL.approach

// Karang yang sudah lewat haluan sebelum `elapsed` tidak boleh menabrak lagi setelah memuat simpanan.
export const resolvedAt = (elapsed) => new Set(ROCKS.filter((r) => rockZ(r, elapsed) >= SAIL.hitZ).map((r) => r.id))

export const rockHit = (rock, heading) => Math.abs(rock.lane - heading) < SAIL.hitHalf

// Posisi benda pada kanvas gambar untuk progres z (0 = cakrawala, 1 = haluan), jalur, dan arah kapal.
const pathPoint = (lane, z, heading, bottom = IMAGE.seaBottom) => ({
  x: IMAGE.w / 2 + (lane - heading) * (60 + 560 * z),
  y: IMAGE.horizon + (bottom - IMAGE.horizon) * z ** 1.5,
  scale: 0.05 + 0.8 * z ** 1.6,
})
const frac = (v) => v - Math.floor(v)

export function buildSailView(scene) {
  const view = { heading: 0, passed: new Map(), steer: 0, flash: 0, nextFlash: 0 }
  const add = (object) => { object.setScrollFactor(0); scene.decor.add(object); return object }
  const tex = 'c2-sail-sea'
  buildAtlas(scene)
  view.sea = add(scene.add.image(0, 0, tex).setOrigin(0, 0))
  view.sky = add(scene.add.image(0, 0, tex).setOrigin(0, 0).setCrop(0, 0, IMAGE.w, SEA.y0 + 2))
  view.sunGlow = add(scene.add.ellipse(0, 0, 100, 100, 0xffd27a, 0.14))
  const count = Math.ceil((SEA.y1 - SEA.y0) / SEA.slice)
  view.slices = Array.from({ length: count }, (_, i) =>
    add(scene.add.image(0, 0, tex).setOrigin(0, 0).setCrop(0, SEA.y0 + i * SEA.slice, IMAGE.w, SEA.slice + 3)))
  view.foam = Array.from({ length: FOAM_COUNT }, (_, i) => add(scene.add.image(0, 0, ATLAS, WAVE_FRAMES[i % 3]).setVisible(false)))
  // Layar dan geladak bukan anak wadah (wadah pernah membuat urutan gambar kacau); posisi dihitung di render
  // dengan titik tumpu di tengah bawah kanvas gambar.
  view.sailImage = add(scene.add.image(0, 0, 'c2-h-layar').setOrigin(0.5, 0.3))
  // Karang yang sudah lewat haluan digambar DI BELAKANG geladak, jadi tidak pernah menimpa badan kapal.
  view.rocksBack = Array.from({ length: SAIL.poolSize }, () => add(scene.add.image(0, 0, ATLAS, ROCK_KEYS[0]).setOrigin(0.5, 0.88).setVisible(false)))
  view.sprays = SPRAYS.map(spray => add(scene.add.image(0, 0, ATLAS, spray.frame).setOrigin(0.5, 0.85).setVisible(false)))
  view.deck = add(scene.add.image(0, 0, 'c2-h-kapal-depan').setOrigin(0.5, 1))
  view.rocks = Array.from({ length: SAIL.poolSize }, () => add(scene.add.image(0, 0, ATLAS, ROCK_KEYS[0]).setOrigin(0.5, 0.88).setVisible(false)))
  // Roda dan tangan bukan anak wadah (menghindari bug urutan gambar); posisinya dihitung manual di render.
  view.wheel = add(scene.add.image(0, 0, ATLAS, 'wheel').setOrigin(0.5, 0.5))
  view.hands = HAND_SIDES.map(side => ({
    side,
    arm: add(scene.add.image(0, 0, ATLAS, `hand${side.id}arm`).setOrigin(side.arm.pivot[0] / side.arm.w, side.arm.pivot[1] / side.arm.h)),
    fist: add(scene.add.image(0, 0, ATLAS, `hand${side.id}hand`).setOrigin(side.hand.pivot[0] / side.hand.w, side.hand.pivot[1] / side.hand.h)),
  }))
  view.rain = Array.from({ length: RAIN_COUNT }, () => add(scene.add.rectangle(0, 0, 2, 28, 0xcfe3f0, 0.5).setRotation(0.22).setVisible(false)))
  view.shade = add(scene.add.rectangle(0, 0, 10, 10, 0x141226, 1).setOrigin(0, 0).setAlpha(0))
  view.flashRect = add(scene.add.rectangle(0, 0, 10, 10, 0xeaf2ff, 1).setOrigin(0, 0).setAlpha(0))
  view.splash = add(scene.add.image(0, 0, ATLAS, 'splash').setOrigin(0.5, 0.85).setVisible(false))
  scene.sail = view
  return view
}

// Menaruh semua lapisan sesuai ukuran layar, waktu (`clock`, ms), kekuatan badai, dan arah kapal.
export function renderSailView(scene, { elapsed = -1, steer = 0, storm = 0, clock = 0, helmIn = 1 } = {}) {
  const view = scene.sail
  if (!view) return null
  const W = scene.scale.width
  const H = scene.scale.height
  const calm = scene.reducedMotion
  const sc = Math.max(W / IMAGE.w, H / IMAGE.h) * 1.06 // sedikit berlebih supaya sudut tidak terbuka saat kamera miring
  const pan = calm ? 0 : -view.heading * 14
  const offX = W / 2 - (IMAGE.w / 2) * sc + pan
  // Kamera sedikit naik: seluruh adegan turun supaya cakrawala dan laut lebih terlihat (tepi atas tetap tertutup).
  const offY = Math.min(-4, H - IMAGE.h * sc + H * CAM_DOWN)
  const at = (ix, iy) => [offX + ix * sc, offY + iy * sc]

  // Kapal naik-turun dan miring mengikuti ombak dan belokan; layar mengembang dan menegang.
  const bob = calm ? 0 : (Math.sin(clock / 760) * 9 + Math.sin(clock / 410) * 4) * (0.3 + 1.4 * storm)
  const lean = calm ? 0 : Math.sin(clock / 1150) * 0.008 * (0.4 + storm) + steer * 0.012 + (view.bump > 0 ? view.bump * Math.sin((1 - view.bump) * 20) * 0.014 * Math.sign(steer || 1) : 0)
  const shipX = W / 2
  const shipY = offY + (IMAGE.h + bob) * sc
  // Titik pada kanvas gambar -> layar, diputar (lean) mengelilingi titik tumpu kapal.
  const onShip = (ix, iy) => {
    const rx = (ix - IMAGE.w / 2) * sc
    const ry = (iy - IMAGE.h) * sc
    return [shipX + rx * Math.cos(lean) - ry * Math.sin(lean), shipY + rx * Math.sin(lean) + ry * Math.cos(lean)]
  }
  view.deck.setPosition(shipX, shipY).setScale(sc).setRotation(lean)
  const [sailX, sailY] = onShip(SAIL_PIVOT.x, SAIL_PIVOT.y)
  const [wheelX, wheelY] = onShip(WHEEL.x, WHEEL.y)
  const billow = calm ? 0 : Math.sin(clock / 520) * 0.012 * (0.5 + storm) + Math.sin(clock / 1700) * 0.01
  view.sailImage.setPosition(sailX, sailY).setScale((1 + billow - Math.abs(steer) * 0.03) * sc, (1 + billow * 0.5) * sc)
    .setRotation(lean + (calm ? 0 : steer * 0.02 + Math.sin(clock / 880) * 0.006))
  // Roda berputar mengikuti kemudi; tangan menggenggam dan naik dari bawah di awal adegan.
  const wheelTurn = Phaser.Math.Easing.Cubic.Out(Phaser.Math.Clamp(helmIn, 0, 1))
  const wheelRot = lean + steer * WHEEL.turn + (calm ? 0 : Math.sin(clock / 700) * 0.01)
  const ws = WHEEL.scale * sc
  view.wheel.setPosition(wheelX, wheelY).setScale(ws).setRotation(wheelRot)
  // Kepalan menempel di tepi roda dan ikut berputar; pergelangan menekuk sedikit dan lengan berayun dari bahu
  // (di bawah layar) mengikuti posisi pergelangan.
  const rise = (1 - wheelTurn) * 520 * sc
  const hs = ws * HAND_SCALE
  const alpha = wheelTurn > 0 ? 1 : 0
  for (const { side, arm, fist } of view.hands) {
    // Tangan hanya bergeser sedikit di tepi roda (seperti berpindah genggam), tidak ikut berputar penuh:
    // kalau ikut, satu lengan naik ke atas roda dan lengan lain turun sampai terpotong.
    const gripRot = wheelRot * GRIP_FOLLOW
    const gc = Math.cos(gripRot)
    const gs = Math.sin(gripRot)
    const fx = wheelX + (side.grip[0] * gc - side.grip[1] * gs) * ws
    const fy = wheelY + (side.grip[0] * gs + side.grip[1] * gc) * ws + rise
    const shoulderX = wheelX + side.dir * 300 * ws
    const shoulderY = wheelY + 900 * ws + rise
    let handRot = wheelRot * 0.5
    let wx = 0
    let wy = 0
    let armRot = 0
    for (let pass = 0; pass < 2; pass++) {
      const hc = Math.cos(handRot)
      const hsn = Math.sin(handRot)
      wx = fx + (side.wrist[0] * hc - side.wrist[1] * hsn) * hs
      wy = fy + (side.wrist[0] * hsn + side.wrist[1] * hc) * hs
      armRot = Math.atan2(shoulderY - wy, shoulderX - wx) - Math.PI / 2
      handRot = armRot + Phaser.Math.Clamp(handRot - armRot, -MAX_BEND, MAX_BEND)
    }
    fist.setPosition(fx, fy).setScale(hs).setRotation(handRot).setAlpha(alpha)
    // Lengan diregangkan tipis bila perlu supaya ujung bawahnya selalu di luar layar.
    const reach = (H + 80 - wy) / Math.max(0.2, Math.cos(armRot))
    const stretch = Math.max(1, reach / ((side.arm.h - side.arm.pivot[1]) * hs))
    arm.setPosition(wx, wy).setScale(hs, hs * stretch).setRotation(armRot).setAlpha(alpha)
  }

  // Langit: bergeser pelan, matahari berdenyut.
  view.sea.setPosition(offX, offY).setScale(sc)
  view.sky.setPosition(offX + (calm ? 0 : Math.sin(clock / 5200) * 36 * sc), offY).setScale(sc)
  view.sunGlow.setPosition(...at(SUN.x, SUN.y)).setSize(420 * sc, 420 * sc).setAlpha((0.14 + Math.sin(clock / 900) * 0.04) * (1 - storm * 0.6))

  // Laut: irisan horizontal naik-turun dengan fase bergeser, jadi gelombang tampak merambat ke arah kapal
  // (tidak bergeser ke kiri-kanan). Makin dekat makin tinggi; badai membuat ombak lebih tinggi dan gelap.
  const swell = calm ? 0 : 0.35 + 1.5 * storm
  const seaTint = Phaser.Display.Color.Interpolate.ColorWithColor(new Phaser.Display.Color(255, 255, 255), new Phaser.Display.Color(150, 162, 200), 100, Math.round(storm * 100))
  const tint = Phaser.Display.Color.GetColor(seaTint.r, seaTint.g, seaTint.b)
  view.sea.setTint(tint)
  view.slices.forEach((slice, i) => {
    const d = i / (view.slices.length - 1)
    const dy = Math.sin(clock / (900 - 250 * storm) - i * 0.45) * (1 + 11 * d * d) * swell
    slice.setPosition(offX, offY + dy * sc).setScale(sc).setTint(tint)
  })

  // Kecepatan aliran dijumlahkan (bukan kali jam) supaya tidak melompat saat cuaca berubah.
  const dt = Math.min(100, Math.max(0, clock - (view.lastClock ?? clock)))
  view.lastClock = clock
  view.flow = (view.flow ?? 0) + dt * (0.55 + 1.3 * storm)
  // Pita buih dan puncak ombak mengalir dari cakrawala ke arah kapal, makin dekat makin lebar dan cepat.
  const foamShown = Math.ceil(FOAM_COUNT * (0.3 + 0.7 * Math.min(1, storm * 1.4)))
  view.foam.forEach((streak, i) => {
    if (calm || i >= foamShown) { streak.setVisible(false); return }
    const t = view.flow / 4600 + i / FOAM_COUNT
    const z = frac(t) ** 1.25 // makin dekat makin cepat (perspektif)
    const lane = frac(i * 0.618034 + Math.floor(t) * 0.37) * 4.4 - 2.2
    const p = pathPoint(lane, z, view.heading * FOAM_DRIFT, IMAGE.seaBottom + 260)
    const [x, y] = at(p.x, p.y)
    // Ombak besar hanya muncul saat cuaca memburuk.
    const kind = i % 3 === 2 && storm < 0.65 ? 1 : i % 3
    const width = (90 + 900 * z * z) * (0.8 + 0.5 * storm) * (kind === 2 ? 1.1 : 1)
    streak.setFrame(WAVE_FRAMES[kind]).setPosition(x, y).setScale(width * sc / WAVE_WIDTH[kind])
      .setAlpha(Math.sin(Math.PI * Math.min(1, frac(t))) * (0.45 + 0.5 * storm)).setVisible(true)
  })

  // Percikan di sisi lambung: muncul, naik, dan memudar bergantian; makin sering dan besar saat badai.
  const sprayPeriod = 2900 - 1300 * storm
  view.sprays.forEach((image, i) => {
    const spray = SPRAYS[i]
    if (calm || storm < spray.minStorm) { image.setVisible(false); return }
    const ph = frac(clock / sprayPeriod + spray.phase)
    if (ph > 0.5) { image.setVisible(false); return }
    const u = ph / 0.5 // 0 -> 1 selama satu percikan
    const [x, y] = at(spray.x, spray.y)
    const grow = (0.35 + 0.65 * Math.sin(Math.min(1, u * 1.6) * Math.PI / 2)) * (0.7 + 0.5 * storm)
    image.setPosition(x, y).setScale((spray.w / 474) * sc * grow, (spray.w / 474) * sc * grow * (0.8 + 0.4 * u))
      .setAlpha(Math.sin(Math.PI * u) * (0.55 + 0.45 * storm)).setVisible(true)
  })

  // Karang yang sedang mendekat: memudar tepat saat lewat di bawah haluan.
  const active = ROCKS.filter((rock) => {
    const z = rockZ(rock, elapsed)
    return z > 0 && z < PASS_END
  }).sort((a, b) => rockZ(a, elapsed) - rockZ(b, elapsed)) // yang jauh digambar lebih dulu
  const rockSlots = { front: 0, back: 0 }
  const hideFrom = (pool, from) => { for (let i = from; i < pool.length; i++) pool[i].setVisible(false) }
  for (const rock of active) {
    const z = Math.max(0, rockZ(rock, elapsed))
    // Karang yang kena memudar di haluan; yang lolos bergeser pelan ke samping, di belakang geladak.
    if (z >= SAIL.hitZ && !view.passed.has(rock.id)) view.passed.set(rock.id, rockHit(rock, view.heading))
    const struck = view.passed.get(rock.id)
    const passing = z > SAIL.hitZ && !struck
    const p = pathPoint(rock.lane, struck ? Math.min(z, SAIL.hitZ + 0.17) : z, view.heading)
    let px = p.x
    let py = p.y + (calm ? 0 : Math.sin(clock / 600 + rock.id) * 4 * Math.min(z, 1))
    let scale = p.scale * ROCK_SCALE
    let alpha = Math.min(1, z / 0.08)
    if (struck) alpha *= Math.min(1, (SAIL.hitZ + 0.17 - z) / 0.12)
    else if (passing) {
      // Tetap bergerak ke arah kita mengikuti perspektif (makin turun, makin melebar ke luar), bukan menyamping.
      const q = Math.min(1, (z - SAIL.hitZ) / (PASS_END - SAIL.hitZ))
      px = IMAGE.w / 2 + (rock.lane - view.heading) * (60 + 560 * z) * (1 + 1.2 * q * q)
      scale = Math.min(p.scale, 0.05 + 0.8 * 1.25 ** 1.6) * ROCK_SCALE
    }
    const pool = passing ? view.rocksBack : view.rocks
    const slot = passing ? rockSlots.back++ : rockSlots.front++
    const image = pool[slot]
    if (!image) continue
    const [x, y] = at(px, py)
    image.setFrame(ROCK_KEYS[rock.kind]).setPosition(x, y).setScale(scale * sc).setAlpha(alpha).setVisible(true)
  }
  hideFrom(view.rocks, rockSlots.front)
  hideFrom(view.rocksBack, rockSlots.back)

  // Hujan dan kilat saat badai kuat.
  const rainOn = !calm && storm > 0.35
  view.rain.forEach((drop, i) => {
    if (!rainOn) { drop.setVisible(false); return }
    const speed = 0.9 + (i % 5) * 0.12
    drop.setPosition(W - frac(i * 0.37 + clock * 0.00035 * speed * 0.6) * (W + 200) + 60, frac(i * 0.61 + clock * 0.0009 * speed) * (H + 80) - 40)
      .setAlpha(0.55 * Math.min(1, (storm - 0.35) * 2)).setVisible(true)
  })
  if (!calm && storm > 0.6 && clock >= view.nextFlash) {
    view.flash = 0.5
    view.nextFlash = clock + 3500 + Math.random() * 5000
  }
  view.flash *= 0.9
  view.shade.setSize(W + 200, H + 200).setPosition(-100, -100).setAlpha(storm * 0.4)
  view.flashRect.setSize(W + 200, H + 200).setPosition(-100, -100).setAlpha(view.flash < 0.01 ? 0 : view.flash)
  return { sc, offX, offY }
}

// Percikan besar di titik karang menabrak haluan.
export function splash(scene, layout, rock, heading) {
  const view = scene.sail
  if (!layout || !view) return
  const p = pathPoint(rock.lane, 0.9, heading)
  view.splash.setPosition(layout.offX + p.x * layout.sc, layout.offY + p.y * layout.sc)
    .setScale(layout.sc * 0.55).setAlpha(1).setVisible(true)
  scene.tweens.killTweensOf(view.splash)
  scene.tweens.add({
    targets: view.splash, scale: layout.sc * 1.1, alpha: 0, duration: 650, ease: 'Quad.out',
    onComplete: () => view.splash.setVisible(false),
  })
}
