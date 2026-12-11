import Phaser from 'phaser'

import { WORLD } from './chapter1/world'

// Framing kamera Chapter 1 yang sama untuk gameplay (LevelOneScene) dan akhir intro
// (OpeningVillageScene), sehingga frame terakhir cinematic identik dengan frame pertama gameplay.
//
// Game memakai Scale.EXPAND dengan ukuran dasar 1280×720: kanvas selalu memenuhi layar dan ukuran
// game melebar/meninggi mengikuti rasio layar (tanpa stretch, tanpa area blur). Kamera lalu memilih
// potongan dunia yang terlihat:
//   - Lebar terlihat maksimal 1280 px dunia. Garis tanah memakai jangkar tetap dengan ruang untuk dialog di bawah,
//     menyisakan ruang yang sama untuk kontrol sentuh pada tablet maupun HP.
//   - Tinggi terlihat juga dibatasi jarak tanah ke batas atas/bawah gambar. Pada layar lebih
//     tinggi, kamera mempersempit lebar pandang, bukan menambahkan area tanah/air di bawah.
//   - Dunia selebar 8200 px: kamera mengikuti Malin secara horizontal; gameplay
//     mengangkat bingkai ketika kepala mendekati sisi atas pada jalur tinggi.
export const LEVEL_VIEW = {
  worldWidth: WORLD.width,
  viewTop: WORLD.view.top,
  viewBottom: WORLD.view.bottom,
  viewWidth: 1280,
  floorY: WORLD.floorY,
  feetOnScreen: 0.82,
  followLerp: 0.12,
}

export function levelView(gameWidth, gameHeight, focusX, displayHeight = gameHeight) {
  const { worldWidth, viewTop, viewBottom, viewWidth, floorY } = LEVEL_VIEW
  // Sisakan ruang panel dari awal; membuka/menutup dialog tidak mengubah jangkar tanah.
  // Gunakan tinggi CSS, karena Phaser EXPAND tetap memakai minimal 720 piksel internal.
  const feetOnScreen = Math.min(LEVEL_VIEW.feetOnScreen, 1 - 112 / Math.max(displayHeight, 248))
  const aspect = gameWidth / gameHeight
  // Menjaga floorY pada feetOnScreen hanya mungkin jika seluruh potongan kamera masih
  // berada dalam bounds. Batas lama memakai tinggi dunia penuh; pada tablet, clamp
  // kemudian mendorong garis tanah ke atas dan memperbesar ruang kosong di bawahnya.
  const maxVisibleHeight = Math.min(
    viewBottom - viewTop,
    (floorY - viewTop) / feetOnScreen,
    (viewBottom - floorY) / (1 - feetOnScreen),
  )
  let visibleWidth = viewWidth
  let visibleHeight = viewWidth / aspect
  if (visibleHeight > maxVisibleHeight) {
    visibleHeight = maxVisibleHeight
    visibleWidth = visibleHeight * aspect
  }
  const top = Phaser.Math.Clamp(floorY - feetOnScreen * visibleHeight, viewTop, viewBottom - visibleHeight)
  const left = Phaser.Math.Clamp(focusX - visibleWidth / 2, 0, worldWidth - visibleWidth)
  return {
    zoom: gameWidth / visibleWidth,
    centerX: left + visibleWidth / 2,
    centerY: top + visibleHeight / 2,
    visibleWidth,
    visibleHeight,
    feetOnScreen,
    follow: true,
  }
}

// Gameplay: terapkan framing sekarang dan setiap kali ukuran layar berubah.
export function attachLevelCamera(scene, target) {
  const camera = scene.cameras.main
  // Langit tersedia sejak y=0. Ruang tambahan ini hanya dipakai gameplay saat
  // memanjat/lompat di jalur atas; framing awal/akhir cinematic tetap sama.
  camera.setBounds(0, 0, LEVEL_VIEW.worldWidth, LEVEL_VIEW.viewBottom)
  let baseView
  let centerY
  const apply = () => {
    const view = levelView(scene.scale.width, scene.scale.height, target.x, scene.scale.parentSize.height)
    baseView = view
    centerY = view.centerY
    camera.setZoom(view.zoom)
    if (view.follow) {
      camera.startFollow(target, true, LEVEL_VIEW.followLerp, 0)
    } else {
      camera.stopFollow()
    }
    camera.centerOn(view.centerX, view.centerY)
  }
  const trackHeight = (_time, delta) => {
    const halfHeight = baseView.visibleHeight / 2
    const baseTop = baseView.centerY - halfHeight
    // Mulai naik sebelum kepala mendekati HUD; jangan ikut turun saat jatuh
    // ke jurang. Di tanah utama, jangkar tanah dan ruang panel kembali semula.
    const normalTop = Phaser.Math.Clamp(Math.min(baseTop,
      target.body.top - baseView.visibleHeight * 0.2), 0, baseTop)
    const desired = normalTop + halfHeight
    centerY = Phaser.Math.Linear(centerY, desired, 1 - Math.exp(-Math.min(delta, 50) / 120))
    camera.centerOnY(centerY)
  }
  apply()
  scene.events.on(Phaser.Scenes.Events.POST_UPDATE, trackHeight)
  scene.scale.on(Phaser.Scale.Events.RESIZE, apply)
  scene.events.once('shutdown', () => {
    scene.scale.off(Phaser.Scale.Events.RESIZE, apply)
    scene.events.off(Phaser.Scenes.Events.POST_UPDATE, trackHeight)
  })
}
