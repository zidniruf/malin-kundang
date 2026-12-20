import { useState } from 'react'
import MainMenu from './components/MainMenu'
import { releaseLandscape, tryLockLandscape } from './components/useDeviceProfile'
import PhaserGame from './PhaserGame'
import { readDevSection } from './game/chapter1/chapter1State'
import useBackgroundAudio from './audio/useBackgroundAudio'
import { readDevChapterTwoSave } from './game/chapter2/state'

// Alur: Main Menu → cinematic (berlanjut di dalam MainMenu) → gameplay Chapter 1, tanpa menu di antaranya.
// Serah terima tanpa potongan:
//   1. Di akhir intro kamera sudah memakai framing gameplay; MainMenu memanggil onStart(entrance).
//   2. PhaserGame dipasang DI BAWAH cinematic yang masih menampilkan frame terakhirnya.
//   3. Setelah frame pertama gameplay dilukis (onReady), MainMenu/cinematic dilepas.
// stage: 'menu' | 'handoff' (keduanya terpasang) | 'game'
// Mode dev `?bagian=...`: langsung ke gameplay tanpa menu dan intro.
function Adventure() {
  useBackgroundAudio()
  const [stage, setStage] = useState(() => (readDevSection() || readDevChapterTwoSave() ? 'game' : 'menu'))
  const [entrance, setEntrance] = useState('fade')
  const [initialSave, setInitialSave] = useState(readDevChapterTwoSave)

  return (
    <>
      {stage !== 'menu' && (
        <main>
          <PhaserGame
            entrance={entrance}
            initialSave={initialSave}
            onReady={() => setStage((current) => (current === 'handoff' ? 'game' : current))}
            onExit={() => {
              releaseLandscape()
              setStage('menu')
            }}
          />
        </main>
      )}
      {stage !== 'game' && (
        <MainMenu
          onLoad={(save) => {
            tryLockLandscape()
            setInitialSave(save)
            setEntrance('fade')
            setStage('handoff')
          }}
          onStart={(how = 'fade') => {
            setInitialSave(null)
            setEntrance(how)
            setStage((current) => (current === 'menu' ? 'handoff' : current))
          }}
        />
      )}
    </>
  )
}

export default Adventure
