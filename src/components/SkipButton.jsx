import './SkipButton.css'

// Tombol Lewati tunggal untuk semua intro dan cinematic (Chapter 1–3).
export default function SkipButton({ onClick, disabled = false }) {
  return (
    <div className="cine-skip">
      <button type="button" className="cine-skip-button" aria-label="Lewati adegan" disabled={disabled} onClick={onClick}>
        Lewati
      </button>
    </div>
  )
}
