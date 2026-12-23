import { NARRATION_ASSETS } from './narrationAssets'

const base = `${import.meta.env.BASE_URL}assets/audio/`
export const AUDIO_FILES = {
  music: `${base}music-theme.mp3`, surf: `${base}surf.mp3`,
  wind: `${base}wind.mp3`, rain: `${base}rain.mp3`,
  creak: `${base}creak.mp3`, thunder: `${base}thunder.mp3`,
  netRepair: `${base}net-repair.wav`,
}

const PROFILES = {
  menu: { music: 0.65, surf: 0.22 },
  prologue: { music: 0.7, surf: 0.35, wind: 0.12 },
  chapter1: { music: 0.65, surf: 0.3, wind: 0.12 },
  home: { music: 0.5, wind: 0.1 },
  storm: { rain: 0.8, wind: 0.45 },
  departure: { music: 0.8, surf: 0.6, wind: 0.25, creak: 0.28 },
  'chapter2-sea': { music: 0.65, surf: 0.5, wind: 0.2, creak: 0.25 },
  'chapter2-storm': { rain: 0.75, wind: 0.55, surf: 0.6, creak: 0.35 },
  'chapter2-port': { music: 0.65, surf: 0.3, wind: 0.1 },
  // Kutukan di Chapter 3: sunyi, mendung, badai, puncak, lalu reda.
  'c3-hush': { wind: 0.1, surf: 0.08 },
  'c3-gather': { wind: 0.4, rain: 0.2, surf: 0.4 },
  'c3-storm': { rain: 0.8, wind: 0.65, surf: 0.65, creak: 0.3 },
  'c3-peak': { rain: 1, wind: 0.85, surf: 0.8, creak: 0.5 },
  'c3-calm': { surf: 0.28, wind: 0.07, rain: 0.1 },
  ending: { music: 0.5, surf: 0.3 },
  silent: {},
}

// Sedikit lebih keras (+1,9 dB), tetap mengikuti slider dan pilihan mute pemain.
const OUTPUT_GAIN = 1.25
const outputVolume = (volume, gain) => Math.max(0, Math.min(1, volume * gain * OUTPUT_GAIN))

let currentScene = 'menu'
let controller = null
let paused = false

export function setAudioScene(scene) {
  currentScene = Object.hasOwn(PROFILES, scene) ? scene : 'silent'
  controller?.sync()
}

export function pauseBackgroundAudio(value) {
  paused = value
  controller?.sync()
}

export function playThunder(strength = 1) {
  controller?.effect('thunder', strength * 0.55)
}

export function playNetRepair() {
  return controller?.effect('netRepair', 0.48)
}

// Handle dimiliki adegan pemanggil: hentikan saat Skip, keluar, atau scene dibongkar.
export function playNarration(id) {
  return controller?.narrate(id) ?? { active: false, stop() {} }
}

// Satu pemutar untuk React dan cinematic Phaser; tidak memerlukan server Remotion.
export class BackgroundAudio {
  constructor(settings) {
    this.settings = settings
    this.tracks = new Map()
    this.effects = new Set()
    this.narration = null
    this.unlocked = false
    this.disposed = false
    controller = this
    this.unlock = () => { this.unlocked = true; this.sync() }
    this.visibility = () => this.sync()
    window.addEventListener('pointerdown', this.unlock, true)
    window.addEventListener('keydown', this.unlock, true)
    document.addEventListener('visibilitychange', this.visibility)
    this.sync()
    let last = performance.now()
    const tick = (now) => {
      const amount = Math.min(1, (now - last) / 450)
      const elapsed = Math.min(now - last, 100)
      last = now
      const voice = this.narration
      if (voice && this.canNarrate()) {
        // Gagal muat/stall/autoplay tidak boleh mengunci alur cerita selamanya.
        voice.stalled = voice.audio.currentTime === voice.lastTime ? voice.stalled + elapsed : 0
        voice.lastTime = voice.audio.currentTime
        if (voice.stalled > 8000) voice.stop()
      }
      for (const track of this.tracks.values()) {
        track.gain += (track.target - track.gain) * amount
        if (Math.abs(track.target - track.gain) < 0.003) track.gain = track.target
        track.audio.volume = outputVolume(this.settings.volume, track.gain)
        if (!track.target && !track.gain && !track.audio.paused) {
          track.audio.pause()
          track.audio.currentTime = 0
        }
      }
      this.frame = requestAnimationFrame(tick)
    }
    this.frame = requestAnimationFrame(tick)
  }

  canPlay() {
    return this.unlocked && this.settings.musicOn && !paused && !document.hidden && !this.disposed
  }

  canNarrate() {
    return this.unlocked && !paused && !document.hidden && !this.disposed
  }

  narrate(id) {
    this.narration?.stop()
    const asset = NARRATION_ASSETS[id]
    if (!asset || this.disposed) return { active: false, stop() {} }
    const audio = new Audio(asset.url)
    audio.preload = 'auto'
    const voice = { id, audio, active: true, stalled: 0, lastTime: 0 }
    voice.stop = () => {
      if (!voice.active) return
      voice.active = false
      audio.pause()
      audio.removeEventListener('ended', voice.stop)
      audio.removeEventListener('error', voice.stop)
      audio.removeAttribute('src')
      audio.load()
      if (this.narration === voice) this.narration = null
      if (!this.disposed) this.sync()
    }
    audio.addEventListener('ended', voice.stop)
    audio.addEventListener('error', voice.stop)
    this.narration = voice
    this.sync()
    return voice
  }

  play(audio) {
    if (!audio.paused || audio.dataset.starting) return
    audio.dataset.starting = 'true'
    audio.play().catch(() => { /* Autoplay diblokir: coba lagi pada interaksi selanjutnya. */ })
      .finally(() => {
        delete audio.dataset.starting
        if (!this.canPlay()) audio.pause()
      })
  }

  sync() {
    const profile = PROFILES[currentScene]
    for (const [id, gain] of Object.entries(profile)) {
      if (!this.tracks.has(id)) {
        const audio = new Audio(AUDIO_FILES[id])
        audio.loop = true
        audio.preload = 'metadata'
        audio.volume = 0
        this.tracks.set(id, { audio, gain: 0, target: gain })
      }
    }
    for (const [id, track] of this.tracks) {
      track.target = this.canPlay() ? (profile[id] ?? 0) * (this.narration ? 0.28 : 1) : 0
      if (!this.canPlay()) {
        track.audio.pause()
        track.gain = 0
        track.audio.volume = 0
      } else if (track.target) this.play(track.audio)
    }
    for (const audio of this.effects) {
      audio.volume = outputVolume(this.settings.volume, Number(audio.dataset.gain))
      if (this.canPlay()) this.play(audio)
      else audio.pause()
    }
    const voice = this.narration
    if (voice) {
      voice.audio.volume = this.settings.musicOn ? outputVolume(this.settings.volume, 0.95) : 0
      // Mute tetap menghabiskan rekaman secara diam agar timing adegan konsisten.
      if (!this.canNarrate()) voice.audio.pause()
      else if (voice.audio.paused && !voice.starting) {
        voice.starting = true
        voice.audio.play().catch(() => { /* Coba lagi pada interaksi berikutnya; watchdog membatasi stall. */ })
          .finally(() => {
            voice.starting = false
            if (!voice.active || !this.canNarrate()) voice.audio.pause()
          })
      }
    }
  }

  effect(id, gain) {
    if (!this.canPlay()) return
    const audio = new Audio(AUDIO_FILES[id])
    audio.dataset.gain = String(gain)
    audio.volume = outputVolume(this.settings.volume, gain)
    const stop = () => {
      audio.pause()
      this.effects.delete(audio)
      audio.removeEventListener('ended', stop)
      audio.removeEventListener('error', stop)
      audio.removeAttribute('src')
      audio.load()
    }
    audio.addEventListener('ended', stop, { once: true })
    audio.addEventListener('error', stop, { once: true })
    this.effects.add(audio)
    this.play(audio)
    return { stop }
  }

  snapshot() {
    return { scene: currentScene, unlocked: this.unlocked, paused,
      tracks: [...this.tracks].map(([id, track]) => ({
        id, paused: track.audio.paused, time: track.audio.currentTime,
        volume: track.audio.volume, error: track.audio.error?.code ?? null,
      })), effects: this.effects.size,
      narration: this.narration ? {
        id: this.narration.id, time: this.narration.audio.currentTime,
        paused: this.narration.audio.paused, volume: this.narration.audio.volume,
      } : null }
  }

  destroy() {
    this.disposed = true
    this.narration?.stop()
    cancelAnimationFrame(this.frame)
    window.removeEventListener('pointerdown', this.unlock, true)
    window.removeEventListener('keydown', this.unlock, true)
    document.removeEventListener('visibilitychange', this.visibility)
    for (const audio of [...this.tracks.values()].map((track) => track.audio).concat([...this.effects])) {
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    }
    if (controller === this) controller = null
  }
}
