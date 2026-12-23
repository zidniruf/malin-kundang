import { useCallback, useEffect, useRef, useState } from 'react'
import Phaser from 'phaser'
import { EventBus } from './game/EventBus'
import SkipButton from './components/SkipButton'
import { CHAPTER_ONE } from './components/cinematicConfig'
import LevelOneScene, { LEVEL_SIZE } from './game/scenes/LevelOneScene'
import DepartureScene from './game/scenes/DepartureScene'
import ChapterTwoScene from './game/scenes/ChapterTwoScene'
import ChapterTwoResult from './components/ChapterTwoResult'
import ChapterThreeResult from './components/ChapterThreeResult'
import { TOTAL_VIRTUE_MAX, chapterTwoRestartProgress, chapterThreeStartSave } from './game/chapter2/state'
import ChapterTransition from './components/ChapterTransition'
import OrientationGuard from './components/OrientationGuard'
import TouchControls from './components/TouchControls'
import GamePauseMenu from './components/GamePauseMenu'
import PlayerStatus from './components/PlayerStatus'
import DialoguePanel from './components/DialoguePanel'
import { createChapter1State } from './game/chapter1/chapter1State'
import { pauseBackgroundAudio } from './audio/backgroundAudio'
import { prefetchChapterTwo, prefetchChapterThree } from './loading/preload'
import { useDeviceProfile } from './components/useDeviceProfile'
import './components/ChapterOne.css'

// Layar gameplay Chapter 1 (mobile first, landscape).
//   - Phaser dengan ukuran dasar 1280×720 dan Scale.EXPAND: kanvas memenuhi seluruh layar tanpa
//     stretch dan tanpa area blur; LevelOneScene memilih potongan dunia (src/game/levelFraming.js).
//   - Intro menyerahkan layar ke sini tanpa potongan: komponen ini dipasang di bawah cinematic,
//     lalu `onReady` dipanggil setelah frame pertama dilukis sehingga cinematic bisa dilepas.
//   - HUD HTML di atas canvas: judul level sementara, petunjuk kontrol, tombol menu,
//     tombol sentuh.
//   - HP/tablet portrait: scene dijeda dan overlay "Putar Perangkat Anda" tampil; saat kembali
//     landscape scene dilanjutkan tanpa memuat ulang atau mengatur ulang posisi Malin.
const SCENE_KEY = 'LevelOneScene'
const HINT_FADE_MS = 400
const MOVE_KEYS = new Set(['KeyA', 'KeyD', 'ArrowLeft', 'ArrowRight', 'Space', 'ArrowUp'])
const LEVEL_TITLE_MS = 2800
const LEVEL_TITLE_FADE_MS = 400
const NOTICE_MS = 3200 // toast poin kebajikan / item masuk tas
const CHOICE_KEYS = ['Digit1', 'Digit2', 'Digit3']
const activeSceneKey = game => ['ChapterTwoScene', 'DepartureScene', SCENE_KEY]
  .find(key => game.scene.isActive(key) || game.scene.isPaused(key)) ?? SCENE_KEY

// entrance: 'seamless' (dari akhir intro, frame sama) | 'fade' (setelah Lewati / dari gelap)
export default function PhaserGame({ onExit, onReady, entrance = 'fade', initialSave = null }) {
  const container = useRef(null)
  const initialSaveRef = useRef(initialSave)
  const gameRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [hint, setHint] = useState('shown') // shown | leaving | gone (tidak muncul lagi)
  const [levelTitle, setLevelTitle] = useState('shown') // shown | leaving | gone
  const [climb, setClimb] = useState({ available: false, climbing: false, action: 'climbUp' })
  const [mission, setMission] = useState(null) // { objective, prompt, dialog, interaction, caption, choice } dari Chapter1Story
  const [notices, setNotices] = useState([]) // [{ id, text, icon }]
  const [progress, setProgress] = useState(() => initialSave?.state ?? createChapter1State())
  const [completed, setCompleted] = useState(null)
  const [chapter, setChapter] = useState(initialSave?.chapter === 2 ? 2 : 1)
  const [chapterTwoCompleted, setChapterTwoCompleted] = useState(null)
  const [chapterThreeCompleted, setChapterThreeCompleted] = useState(null)
  const [chapterTwoSaveError, setChapterTwoSaveError] = useState(null)
  const [menuScene, setMenuScene] = useState(null)
  const menuOpen = Boolean(menuScene)
  const onReadyRef = useRef(onReady)
  useEffect(() => {
    onReadyRef.current = onReady
  }, [onReady])
  const { touch, portrait } = useDeviceProfile()
  const blocked = touch && portrait
  useEffect(() => {
    pauseBackgroundAudio(blocked || menuOpen)
    return () => pauseBackgroundAudio(false)
  }, [blocked, menuOpen])

  useEffect(() => {
    const host = container.current
    let game
    let disposed = false
    // Serah terima dari intro setelah scene siap DAN warga (termasuk Ibu) sudah ada, lalu satu
    // frame dilukis. Batas waktu cadangan agar NPC yang lambat/gagal tidak menahan gameplay.
    const ready = { scene: false, npcs: false, sent: false }
    let npcTimeout = 0
    const notifyReady = () => {
      if (disposed || ready.sent || !ready.scene || !ready.npcs) return
      ready.sent = true
      game?.events.once('postrender', () => {
        if (!disposed) onReadyRef.current?.()
      })
    }
    const onSceneReady = () => {
      if (disposed) return
      setStatus('ready')
      host.focus({ preventScroll: true })
      ready.scene = true
      npcTimeout = window.setTimeout(() => {
        ready.npcs = true
        notifyReady()
      }, 2500)
      notifyReady()
    }
    const onNpcsReady = () => {
      ready.npcs = true
      notifyReady()
    }
    EventBus.on('npcs-ready', onNpcsReady)
    const onError = (message) => {
      if (!disposed) {
        setError(message)
        setStatus('error')
      }
    }
    EventBus.on('game-ready', onSceneReady)
    EventBus.on('game-error', onError)
    EventBus.on('climb-state', setClimb)
    EventBus.on('mission-state', setMission)
    EventBus.on('chapter1-complete', setCompleted)
    EventBus.on('chapter2-complete', setChapterTwoCompleted)
    EventBus.on('chapter3-complete', setChapterThreeCompleted)
    EventBus.on('chapter2-save-status', setChapterTwoSaveError)
    EventBus.on('chapter1-state', setProgress)
    let noticeId = 0
    const noticeTimers = new Set()
    const onNotice = ({ text, icon }) => {
      const id = ++noticeId
      setNotices((list) => [...list, { id, text, icon }])
      const timer = window.setTimeout(() => {
        noticeTimers.delete(timer)
        setNotices((list) => list.filter((notice) => notice.id !== id))
      }, NOTICE_MS)
      noticeTimers.add(timer)
    }
    EventBus.on('chapter1-notice', onNotice)

    // Strict Mode cancels its first effect before a Phaser instance is created.
    const start = window.setTimeout(() => {
      if (disposed) return
      try {
        game = new Phaser.Game({
          type: Phaser.AUTO,
          parent: host,
          width: LEVEL_SIZE.width,
          height: LEVEL_SIZE.height,
          backgroundColor: '#39b8e8',
          input: { keyboard: { target: host } },
          scale: { mode: Phaser.Scale.EXPAND, autoCenter: Phaser.Scale.CENTER_BOTH },
          physics: { default: 'arcade', arcade: { gravity: { y: 1050 }, debug: false } },
          scene: initialSaveRef.current?.chapter === 2
            ? [new ChapterTwoScene(initialSaveRef.current), new LevelOneScene(), DepartureScene]
            : [new LevelOneScene(initialSaveRef.current), DepartureScene, new ChapterTwoScene()],
          audio: { noAudio: true },
        })
        gameRef.current = game
        // Hanya mode dev (npm run dev): akses instance untuk pengujian otomatis world map.
        if (import.meta.env.DEV) window.__MALIN_GAME__ = game
      } catch (cause) {
        onError(`Game gagal dimulai: ${cause.message}. Muat ulang halaman atau gunakan browser lain.`)
      }
    }, 0)

    return () => {
      disposed = true
      window.clearTimeout(start)
      EventBus.emit('release-controls')
      EventBus.off('game-ready', onSceneReady)
      EventBus.off('npcs-ready', onNpcsReady)
      window.clearTimeout(npcTimeout)
      EventBus.off('game-error', onError)
      EventBus.off('climb-state', setClimb)
      EventBus.off('mission-state', setMission)
      EventBus.off('chapter1-complete', setCompleted)
      EventBus.off('chapter2-complete', setChapterTwoCompleted)
      EventBus.off('chapter3-complete', setChapterThreeCompleted)
      EventBus.off('chapter2-save-status', setChapterTwoSaveError)
      EventBus.off('chapter1-state', setProgress)
      EventBus.off('chapter1-notice', onNotice)
      for (const timer of noticeTimers) window.clearTimeout(timer)
      gameRef.current = null
      if (import.meta.env.DEV && window.__MALIN_GAME__ === game) delete window.__MALIN_GAME__
      if (game) game.destroy(true)
    }
  }, [])

  // Portrait di perangkat sentuh: jeda scene (posisi, animasi, dan physics tersimpan apa adanya),
  // lepas semua tombol agar Malin tidak terus berjalan, lalu lanjutkan saat kembali landscape.
  useEffect(() => {
    const game = gameRef.current
    if (status !== 'ready' || !game) return
    EventBus.emit('release-controls')
    const activeScene = activeSceneKey(game)
    if (blocked || menuOpen) {
      game.scene.pause(activeScene)
    } else {
      game.scene.resume(activeScene)
      game.scale.refresh()
      container.current?.focus({ preventScroll: true })
    }
  }, [blocked, menuOpen, status, chapter])

  // Chapter 1 sudah siap dimainkan: unduh aset Chapter 2 pelan-pelan di latar belakang (jeda dulu agar tidak mengganggu awal gameplay).
  useEffect(() => {
    if (status !== 'ready' || chapter !== 1) return undefined
    const timer = window.setTimeout(prefetchChapterTwo, 5000)
    return () => window.clearTimeout(timer)
  }, [status, chapter])

  // Chapter 2 berjalan: unduh Chapter 3 pelan-pelan di latar belakang (setelah Chapter 2 sendiri tersedia).
  useEffect(() => {
    if (status !== 'ready' || chapter !== 2) return undefined
    const timer = window.setTimeout(() => prefetchChapterTwo().then(prefetchChapterThree), 8000)
    return () => window.clearTimeout(timer)
  }, [status, chapter])

  useEffect(() => {
    if (status !== 'ready' || blocked || completed || chapterTwoCompleted || (mission?.cinematic && chapter !== 2) || chapterThreeCompleted) return undefined
    const onKey = (event) => {
      if (event.code === 'Escape' && !event.repeat && !menuOpen) {
        event.preventDefault()
        setMenuScene(gameRef.current.scene.getScene(activeSceneKey(gameRef.current)))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [status, blocked, completed, chapterTwoCompleted, chapterThreeCompleted, mission?.cinematic, menuOpen, chapter])

  const loadSave = (save) => {
    EventBus.emit('release-controls')
    setMenuScene(null)
    setMission(null)
    setNotices([])
    setClimb({ available: false, climbing: false, action: 'climbUp' })
    setLevelTitle('gone')
    setStatus('loading')
    setCompleted(null)
    setChapterTwoCompleted(null)
    setChapterThreeCompleted(null)
    setChapterTwoSaveError(null)
    setChapter(save.chapter === 2 ? 2 : 1)
    const game = gameRef.current
    game.scene.stop(activeSceneKey(game))
    game.scene.start(save.chapter === 2 ? 'ChapterTwoScene' : SCENE_KEY, { save })
  }

  const startChapterTwo = () => {
    const game = gameRef.current
    EventBus.emit('release-controls')
    setCompleted(null)
    setMission(null)
    setNotices([])
    setClimb({ available: false, climbing: false, action: 'climbUp' })
    setChapter(2)
    setStatus('loading')
    setHint('shown')
    setLevelTitle('shown')
    game.scene.stop(activeSceneKey(game))
    game.scene.start('ChapterTwoScene', { progress: completed })
    container.current?.focus({ preventScroll: true })
  }

  // Chapter 3 dimulai dari keadaan akhir Chapter 2 (ChapterTwoScene memainkan tahap c3*), juga untuk mengulangnya.
  const startChapterThree = (from) => {
    const game = gameRef.current
    const save = chapterThreeStartSave(from)
    EventBus.emit('release-controls')
    setCompleted(null)
    setChapterTwoCompleted(null)
    setChapterThreeCompleted(null)
    setChapterTwoSaveError(null)
    setMission(null)
    setNotices([])
    setClimb({ available: false, climbing: false, action: 'climbUp' })
    setChapter(2)
    setProgress(save.state)
    setStatus('loading')
    setHint('shown')
    setLevelTitle('shown')
    game.scene.stop(activeSceneKey(game))
    game.scene.start('ChapterTwoScene', { save })
    container.current?.focus({ preventScroll: true })
  }

  // Ulangi chapter dari awal untuk memperbaiki nilai (Chapter 1 mulai baru; Chapter 2 memakai keadaan akhir Chapter 1).
  const restartChapter = (number) => {
    const game = gameRef.current
    const from = number === 2 ? chapterTwoRestartProgress(chapterTwoCompleted) : null
    EventBus.emit('release-controls')
    setCompleted(null)
    setChapterTwoCompleted(null)
    setChapterTwoSaveError(null)
    setMission(null)
    setNotices([])
    setClimb({ available: false, climbing: false, action: 'climbUp' })
    setChapter(number)
    setProgress(number === 2 ? from : createChapter1State())
    setStatus('loading')
    setHint('shown')
    setLevelTitle('shown')
    game.scene.stop(activeSceneKey(game))
    if (number === 2) game.scene.start('ChapterTwoScene', { progress: from })
    else game.scene.start(SCENE_KEY, {})
    container.current?.focus({ preventScroll: true })
  }

  // Petunjuk hilang pada penggunaan pertama tombol gerak/lompat dan tidak muncul lagi.
  const dismissHint = useCallback(() => {
    setHint((current) => (current === 'shown' ? 'leaving' : current))
  }, [])

  useEffect(() => {
    if (status !== 'ready' || blocked || menuOpen || levelTitle === 'gone') return undefined
    const id = window.setTimeout(
      () => setLevelTitle(levelTitle === 'shown' ? 'leaving' : 'gone'),
      levelTitle === 'shown' ? LEVEL_TITLE_MS : LEVEL_TITLE_FADE_MS,
    )
    return () => window.clearTimeout(id)
  }, [status, blocked, menuOpen, levelTitle])

  useEffect(() => {
    if (hint !== 'leaving') return undefined
    const id = window.setTimeout(() => setHint('gone'), HINT_FADE_MS)
    return () => window.clearTimeout(id)
  }, [hint])

  // Pilihan dialog juga bisa dipilih dengan tombol angka 1, 2, … di keyboard.
  const choiceCount = mission?.choice?.length ?? 0
  useEffect(() => {
    if (!choiceCount || menuOpen || blocked) return undefined
    const onKey = (event) => {
      const index = CHOICE_KEYS.indexOf(event.code)
      if (!event.repeat && index >= 0 && index < choiceCount) EventBus.emit(chapter === 2 ? 'chapter2-choice' : 'chapter1-choice', index)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [choiceCount, menuOpen, blocked, chapter])

  const hintText = touch
    ? 'Gunakan tombol arah untuk bergerak • Lompat untuk melompat'
    : 'A / D atau ← → untuk bergerak • Space / ↑ untuk melompat'

  return (
    <section
      id={chapter === 2 ? 'perjalanan-merantau' : 'kampung-nelayan'}
      className={`ch-screen ch-screen--${entrance}${blocked ? ' is-blocked' : ''}`}
      aria-labelledby="game-title"
    >
      <h2 id="game-title" className="sr-only">{chapter === 2 ? 'Chapter 2 · Perjalanan Merantau' : 'Level 1 · Kampung Nelayan'}</h2>
      <div
        ref={container}
        tabIndex={0}
        role="region"
        aria-label="Area permainan Malin Kundang"
        aria-describedby="game-controls"
        className="ch-game"
        onPointerDown={() => container.current.focus({ preventScroll: true })}
        onKeyDown={(event) => {
          if (MOVE_KEYS.has(event.code)) dismissHint()
        }}
        onBlur={() => EventBus.emit('release-controls')}
      />
      {mission?.caption && (
        <p className={`ch-caption${mission.captionStyle === 'message' ? ' ch-caption--message' : mission.cinematic ? ' ch-caption--departure' : ''}`} role="status">{mission.caption}</p>
      )}
      {status === 'ready' && mission?.captionStyle !== 'message' && ((chapter === 2 && mission?.cinematic) || mission?.skippable) && (
        <SkipButton disabled={blocked || menuOpen} onClick={() => EventBus.emit(chapter === 2 ? 'chapter2-skip' : 'cinematic-skip')} />
      )}
      {status !== 'ready' && (
        <div className="ch-status" role={error ? 'alert' : 'status'}>
          <p className="ch-status-card">{error || (chapter === 2 ? 'Memuat perjalanan Malin di perantauan…' : 'Memuat kampung dan karakter Malin…')}</p>
        </div>
      )}

      <div className={`ch-hud${status === 'ready' ? ' is-live' : ''}`} hidden={mission?.cinematic || mission?.skippable || Boolean(completed) || Boolean(chapterTwoCompleted) || Boolean(chapterThreeCompleted)} inert={blocked || menuOpen}>
        <header className="ch-top">
          {status === 'ready' && levelTitle !== 'gone' && (
            <div className={`ch-level${levelTitle === 'leaving' ? ' is-leaving' : ''}`} role="status">
              <span className="ch-level-kicker">{chapter === 2 ? `Chapter ${mission?.chapterNumber ?? 2}` : 'Level 1'}</span>
              <span className="ch-level-name">{chapter === 2 ? (mission?.chapterNumber === 3 ? 'Kembali ke Kampung' : 'Perjalanan Merantau') : 'Kampung Nelayan'}</span>
            </div>
          )}
          {status === 'ready' && levelTitle === 'gone' && (
            <div className="ch-guidance">
              <div className="ch-hint-slot">
                {climb.available && (
                  <p className="ch-hint" role="status">{touch
                    ? 'Tali: tahan tombol tali untuk naik/turun • Arah atau Lompat untuk lepas'
                    : 'Tali: ↑/↓ atau W/S untuk memanjat • A/D atau Space untuk lepas'}</p>
                )}
                {!climb.available && hint !== 'gone' && !mission?.pov && (
                  <p className={`ch-hint${hint === 'leaving' ? ' is-leaving' : ''}`}>{hintText}</p>
                )}
                {/* Setelah petunjuk kontrol hilang, slot yang sama menampilkan tujuan chapter. */}
                {!climb.available && (hint === 'gone' || mission?.pov) && (
                  <p className="ch-objective" role="status">
                    <span className="ch-objective-label">Tujuan</span> {mission?.objective ?? CHAPTER_ONE.objective}
                  </p>
                )}
              </div>
              {!mission?.dialog && mission?.prompt && (
                <button
                  type="button"
                  className="ch-prompt"
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => EventBus.emit('control', { action: 'interact', pressed: true })}
                >
                  {!touch && <kbd>E</kbd>}<span>{mission.prompt}</span>
                </button>
              )}
            </div>
          )}
          <button type="button" className="ch-back ch-burger" onClick={() => setMenuScene(gameRef.current.scene.getScene(activeSceneKey(gameRef.current)))}
            aria-label="Buka menu jeda" aria-haspopup="dialog" aria-expanded={menuOpen} disabled={status !== 'ready'}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 6v12M16 6v12" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <PlayerStatus progress={progress} virtueMax={chapter === 2 ? TOTAL_VIRTUE_MAX : undefined} adult={mission?.portraitSet === 'adult'} />
        {chapter === 2 && !mission?.dialog && !mission?.choice && (
          <p className="c2-journey" role="status">{mission?.chapterTitle} • {progress.coins} koin
          </p>
        )}

        {status === 'ready' && mission?.dialog && (
          <DialoguePanel
            speaker={mission.dialog.name}
            text={mission.dialog.text}
            itemIcon={mission.dialog.icon}
            auto={Boolean(mission.dialog.auto)}
            portraitSet={mission.portraitSet}
            hint={touch ? 'Ketuk' : 'E ↵'}
            preserveFocus
            onContinue={() => EventBus.emit('control', { action: 'interact', pressed: true })}
          />
        )}
        {status === 'ready' && mission?.choice && (
          <div className="ch-choice" role="group" aria-label="Pilih jawaban Malin">
            <span className="ch-choice-title">Apa jawaban Malin?</span>
            {mission.choice.map((text, index) => (
              <button
                key={text}
                type="button"
                className="ch-choice-option"
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => EventBus.emit(chapter === 2 ? 'chapter2-choice' : 'chapter1-choice', index)}
              >
                {!touch && <kbd>{index + 1}</kbd>}
                <span>{text}</span>
              </button>
            ))}
          </div>
        )}

        {notices.length > 0 && (
          <div className="ch-notices" role="status">
            {notices.map((notice) => (
              <p key={notice.id} className="ch-notice">
                {notice.icon && <img src={notice.icon} alt="" />}
<span><strong className="ch-notice-title">Kabar perjalanan</strong>{notice.text}</span>
              </p>
            ))}
          </div>
        )}

        {touch && status === 'ready' && !mission?.cinematic && !mission?.skippable && !mission?.dialog && !mission?.choice && mission?.controls !== 'none' && (
          <TouchControls
            onUse={dismissHint}
            canClimb={climb.available}
            climbAction={climb.action}
            climbing={climb.climbing}
            canInteract={Boolean(mission?.prompt || mission?.dialog)}
            interaction={mission?.interaction}
            steer={mission?.controls === 'steer'}
          />
        )}
      </div>

      <p id="game-controls" className="sr-only">
        A/D atau panah kiri dan kanan untuk bergerak, Space atau panah atas untuk melompat.
        Di perangkat sentuh gunakan tombol arah di kiri bawah dan tombol Lompat di kanan bawah.
        Tekan E, atau ketuk petunjuk di layar, untuk berbicara dan mengambil atau menyerahkan barang.
        Di dekat tali gunakan W/S atau panah atas/bawah untuk memanjat.
        Di perangkat sentuh, tombol Aksi di atas tombol Lompat menjadi Bicara, Ambil, atau Serahkan,
        dan tombol tali di kiri bawah Lompat menjadi Panjat, Naik, atau Turun. Keduanya selalu
        tampil, tetapi pucat dan tidak berfungsi bila tidak ada objek di dekat Malin.
      </p>

      {touch && <OrientationGuard active={blocked} />}
      {menuOpen && <GamePauseMenu scene={menuScene}
        onResume={() => setMenuScene(null)} onLoad={loadSave} onExit={onExit} />}
      {completed && <ChapterTransition progress={completed} onExit={onExit} onStartChapterTwo={startChapterTwo} onRestart={() => restartChapter(1)} />}
      {chapterTwoCompleted && <ChapterTwoResult progress={chapterTwoCompleted} onExit={onExit} onRestart={() => restartChapter(2)} onContinue={() => startChapterThree(chapterTwoCompleted)} saveError={chapterTwoSaveError} />}
      {chapterThreeCompleted && <ChapterThreeResult progress={chapterThreeCompleted} onExit={onExit} onRestart={() => startChapterThree(chapterThreeCompleted)} saveError={chapterTwoSaveError} />}
    </section>
  )
}
