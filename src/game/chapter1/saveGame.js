import { createChapter1State } from './chapter1State'
import { validChapterTwoSave } from '../chapter2/state'

const SAVE_KEY = 'malin-kundang.chapter1.save.v1'

export function readSave() {
  try {
    const save = JSON.parse(localStorage.getItem(SAVE_KEY))
    if (save?.chapter === 2) return validChapterTwoSave(save) ? save : null
    const defaults = createChapter1State()
    if (save?.version !== 1 || !Number.isFinite(save.savedAt)
      || !save.state || save.state.chapter1Completed
      || !Number.isFinite(save.player?.x) || save.player.x < 0 || save.player.x > 7502
      || !Number.isFinite(save.player?.y) || save.player.y < 0 || save.player.y > 760) return null
    for (const [key, value] of Object.entries(defaults)) {
      // Simpanan sebelum indikator nyawa tetap dapat dilanjutkan.
      if (key === 'health' && save.state.health === undefined) save.state.health = value
      const stored = save.state[key]
      if (key === 'health' && (!Number.isInteger(stored) || stored < 1 || stored > value)) return null
      if (Array.isArray(value)) {
        if (!Array.isArray(stored) || stored.some((item) => typeof item !== 'string')) return null
      } else if (key === 'virtue') {
        if (!stored || Object.keys(value).some((name) => !Number.isFinite(stored[name]) || stored[name] < 0)) return null
      } else if (typeof stored !== typeof value || (typeof value === 'number' && (!Number.isFinite(stored) || stored < 0))) return null
    }
    // Validasi snapshot awal hari dengan aturan state yang sama, tanpa mengubah format v1.
    if (save.dayStartState) {
      const snapshot = save.dayStartState
      for (const [key, value] of Object.entries(defaults)) {
        const stored = snapshot[key]
        if (Array.isArray(value)) {
          if (!Array.isArray(stored) || stored.some((item) => typeof item !== 'string')) return null
        } else if (key === 'virtue') {
          if (!stored || Object.keys(value).some((name) => !Number.isFinite(stored[name]) || stored[name] < 0)) return null
        } else if (typeof stored !== typeof value || (typeof value === 'number' && (!Number.isFinite(stored) || stored < 0))) return null
      }
      if (snapshot.health !== defaults.health || snapshot.stormNightPassed !== save.state.stormNightPassed
        || snapshot.chapter1Completed) return null
    }
    return save
  } catch {
    return null
  }
}

export function saveAvailability(scene) {
  if (scene?.sys.settings.key === 'ChapterTwoScene') return scene.saveAvailability()
  if (!scene?.player || !scene.story) return 'Permainan belum siap disimpan.'
  if (scene.progress.get('health') === 0) return 'Tunggu hingga permainan dimulai ulang sebelum menyimpan.'
  const story = scene.story
  if (story.busy || story.lines.length || story.choice || story.caption
    || ['home', 'night'].includes(story.step)) return 'Selesaikan percakapan atau adegan sebelum menyimpan.'
  const body = scene.player.body
  if (scene.ropeClimber.rope || !(body.blocked.down || body.touching.down || scene.shipDeck.onRamp)) {
    return 'Berdiri di tanah, platform, atau dermaga untuk menyimpan.'
  }
  return ''
}

export function writeSave(scene) {
  const reason = saveAvailability(scene)
  if (reason) throw new Error(reason)
  if (scene?.sys.settings.key === 'ChapterTwoScene') return scene.saveGame()
  const save = {
    version: 1,
    savedAt: Date.now(),
    state: structuredClone(scene.progress.state),
    dayStartState: structuredClone(scene.progress.dayStartState),
    player: { x: scene.player.x, y: scene.player.y, face: scene.player.flipX ? -1 : 1 },
    checkpoint: { x: scene.checkpoint.x, y: scene.checkpoint.y },
    carrying: scene.story.carrying,
  }
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save))
  } catch {
    throw new Error('Simpanan gagal ditulis. Periksa izin atau ruang penyimpanan browser.')
  }
  return save
}
