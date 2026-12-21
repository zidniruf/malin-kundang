import { useEffect, useRef } from 'react'
import { EventBus } from '../game/EventBus'

// Tombol sentuh Chapter 1. Mengirim perintah lewat EventBus `control` yang sudah dibaca
// PlayerControls; tidak ada logika gerak di sini.
//   - Ditekan dan ditahan: status `pressed` bertahan sampai jari dilepas.
//   - pointerup / pointercancel / pointerleave melepas tombol, sehingga Malin tidak terus
//     bergerak ketika jari bergeser keluar atau sentuhan terputus.
//   - Capture implisit sentuhan dilepas agar pointerleave benar-benar terjadi dan jari dapat
//     digeser dari ← ke → tanpa diangkat.
function ControlButton({ action, label, className, onUse, disabled = false, title = label, children }) {
  const pointers = useRef(new Set())
  useEffect(() => () => {
    // Tombol tali dapat hilang saat pemain melepas/turun; jangan meninggalkan input tertahan.
    EventBus.emit('control', { action, pressed: false })
  }, [action])
  useEffect(() => {
    if (disabled) {
      pointers.current.clear()
      EventBus.emit('control', { action, pressed: false })
    }
  }, [action, disabled])

  function press(event) {
    if (disabled) return
    if (pointers.current.has(event.pointerId)) return
    pointers.current.add(event.pointerId)
    if (pointers.current.size === 1) EventBus.emit('control', { action, pressed: true })
    onUse()
  }

  function release(event) {
    if (!pointers.current.delete(event.pointerId)) return
    if (pointers.current.size === 0) EventBus.emit('control', { action, pressed: false })
  }

  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      title={title}
      className={`ch-pad ${className}`}
      onPointerDown={(event) => {
        event.preventDefault()
        press(event)
      }}
      // Capture implisit dipasang browser setelah pointerdown; lepas di sini.
      onGotPointerCapture={(event) => event.target.releasePointerCapture?.(event.pointerId)}
      onPointerEnter={(event) => {
        // Jari yang bergeser masuk dari tombol lain (mouse hanya bila sedang ditekan).
        if (event.pointerType !== 'mouse' || (event.buttons & 1) === 1) press(event)
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={release}
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (!event.repeat && (event.code === 'Space' || event.code === 'Enter')) {
          event.preventDefault()
          EventBus.emit('control', { action, pressed: true })
          onUse()
        }
      }}
      onKeyUp={(event) => {
        if (event.code === 'Space' || event.code === 'Enter') {
          event.preventDefault()
          EventBus.emit('control', { action, pressed: false })
        }
      }}
      onBlur={() => {
        pointers.current.clear()
        EventBus.emit('control', { action, pressed: false })
      }}
    >
      {children}
    </button>
  )
}

const Arrow = ({ flip }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M15.5 4.5 8 12l7.5 7.5" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const JumpIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 14.5 12 7.5l7 7" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7.5 19.5h9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
  </svg>
)

const RopeIcon = ({ down = false }) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4v24M22 4v24M11 7h11M11 14h11M11 21h11M11 28h11" />
    <path d={down ? 'm3 19 3 4 3-4M6 12v10' : 'm3 15 3-4 3 4M6 12v10'} />
  </svg>
)

const TalkIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M26 14c0 6-5 10-11 10h-3l-6 4 1-7c-2-2-3-4-3-7C4 8 9 4 15 4s11 4 11 10Z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
    <g fill="currentColor"><circle cx="10" cy="14" r="1.4" /><circle cx="15" cy="14" r="1.4" /><circle cx="20" cy="14" r="1.4" /></g>
  </svg>
)

const BasketIcon = ({ deliver = false }) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 17h22l-3 11H7L4 17ZM9 17l3-7m8 7-2-7M11 21v3m7-3v3" />
    {deliver
      ? <path d="M21 7h8m-3-3 3 3-3 3" />
      : <path d="M15 11V3m-4 4 4-4 4 4" />}
  </svg>
)

// Jaring dengan jarum: memperbaiki jaring nelayan.
const RepairIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 6h16M4 12h16M4 18h12M7 4v16M13 4v16M19 4v10" opacity=".75" />
    <path d="m17 27 10-10m-2-2 4 4" strokeWidth="2.6" />
  </svg>
)

const INTERACTIONS = {
  talk: { text: 'Bicara', label: 'Bicara dengan warga', icon: <TalkIcon /> },
  continue: { text: 'Lanjut', label: 'Lanjutkan percakapan', icon: <TalkIcon /> },
  pickup: { text: 'Ambil', label: 'Ambil barang', icon: <BasketIcon /> },
  deliver: { text: 'Serahkan', label: 'Serahkan keranjang ikan', icon: <BasketIcon deliver /> },
  repair: { text: 'Perbaiki', label: 'Perbaiki jaring', icon: <RepairIcon /> },
  load: { text: 'Muat', label: 'Muat karung ke kapal', icon: <BasketIcon deliver /> },
  secure: { text: 'Ikat', label: 'Ikat muatan kapal', icon: <RepairIcon /> },
  store: { text: 'Simpan', label: 'Letakkan peti di penyimpanan', icon: <BasketIcon deliver /> },
  order: { text: 'Antar', label: 'Serahkan barang pesanan', icon: <BasketIcon deliver /> },
}

// Tata letak kanan: Lompat besar di pojok, Aksi di atasnya, dan tombol tali di
// kiri bawahnya. Ketiganya selalu tampil; Aksi dan tali menjadi pucat serta tidak berfungsi
// bila tidak ada warga/barang/tali di dekat Malin.
// Tombol tali satu untuk naik dan turun: arahnya dari `climb-state.action` (dipilih saat
// mendekati tali, tetap sepanjang perjalanan, berbalik di ujung). key = aksi, sehingga
// pergantian arah melepas input lama.
export default function TouchControls({ onUse, canClimb = false, climbAction = 'climbUp', climbing = false, canInteract = false, interaction = null, steer = false }) {
  const interactionButton = INTERACTIONS[interaction] ?? INTERACTIONS.talk
  const descending = climbAction === 'climbDown'
  const climbText = descending ? 'Turun' : climbing ? 'Naik' : 'Panjat'
  const climbLabel = descending ? 'Turun tali' : climbing ? 'Naik tali' : 'Panjat tali'
  return (
    <div className={`ch-controls${steer ? ' ch-controls--steer' : ''}`} aria-label="Kontrol sentuh">
      <div className="ch-controls-move">
        <ControlButton action="left" label="Bergerak ke kiri" className="ch-pad--arrow" onUse={onUse}><Arrow /></ControlButton>
        <ControlButton action="right" label="Bergerak ke kanan" className="ch-pad--arrow" onUse={onUse}><Arrow flip /></ControlButton>
      </div>
      {!steer && <div className="ch-controls-actions" role="group" aria-label="Aksi Malin">
        <ControlButton action="interact" label={interactionButton.label} title={canInteract ? interactionButton.label : 'Dekati warga atau barang untuk berinteraksi'} disabled={!canInteract} className="ch-pad--action ch-pad--talk" onUse={onUse}>
          {interactionButton.icon}
          <span className="ch-pad-text">{interactionButton.text}</span>
        </ControlButton>
        <ControlButton action="jump" label="Lompat" className="ch-pad--action ch-pad--jump" onUse={onUse}>
          <JumpIcon />
          <span className="ch-pad-text">Lompat</span>
        </ControlButton>
        <ControlButton key={climbAction} action={climbAction} label={climbLabel} title={canClimb ? climbLabel : 'Dekati tali untuk memanjat'} disabled={!canClimb} className="ch-pad--action ch-pad--climb" onUse={onUse}>
          <RopeIcon down={descending} />
          <span className="ch-pad-text">{climbText}</span>
        </ControlButton>
      </div>}
    </div>
  )
}
