import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'malin-kundang:audio-settings'
const DEFAULT_SETTINGS = { version: 2, musicOn: true, volume: 0.6 }

function normalize(saved) {
  return {
    version: 2,
    // Versi lama selalu menyimpan default mati saat file musik belum tersedia.
    musicOn: saved?.version === 2 ? saved.musicOn !== false : true,
    volume: Number.isFinite(saved?.volume) ? Math.max(0, Math.min(1, saved.volume)) : 0.6,
  }
}

function readSettings() {
  try { return normalize(JSON.parse(window.localStorage.getItem(STORAGE_KEY))) }
  catch { return DEFAULT_SETTINGS }
}

let settings = readSettings()
const listeners = new Set()
const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
const snapshot = () => settings

function updateSettings(update) {
  settings = normalize(typeof update === 'function' ? update(settings) : update)
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)) }
  catch { /* Pengaturan tetap berlaku di sesi ini bila storage diblokir. */ }
  for (const listener of listeners) listener()
}

// Satu sumber pengaturan dipakai menu utama, menu jeda, dan pemutar audio.
export function useAudioSettings() {
  return [useSyncExternalStore(subscribe, snapshot, snapshot), updateSettings]
}
