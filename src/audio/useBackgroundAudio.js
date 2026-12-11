import { useEffect, useRef } from 'react'
import { useAudioSettings } from '../components/useMenuMusic'
import { BackgroundAudio } from './backgroundAudio'

export default function useBackgroundAudio() {
  const [settings] = useAudioSettings()
  const initialSettings = useRef(settings)
  const player = useRef(null)
  useEffect(() => {
    const audio = new BackgroundAudio(initialSettings.current)
    player.current = audio
    if (import.meta.env.DEV) window.__MALIN_AUDIO__ = audio
    return () => {
      audio.destroy()
      if (import.meta.env.DEV && window.__MALIN_AUDIO__ === audio) delete window.__MALIN_AUDIO__
    }
  }, [])
  useEffect(() => {
    player.current.settings = settings
    player.current.sync()
  }, [settings])
}
