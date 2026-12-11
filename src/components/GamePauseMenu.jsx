import { useEffect, useRef, useState } from 'react'
import { readSave, saveAvailability, writeSave } from '../game/chapter1/saveGame'
import { useAudioSettings } from './useMenuMusic'

export default function GamePauseMenu({ scene, onResume, onLoad, onExit }) {
  const dialog = useRef(null)
  const [saved, setSaved] = useState(readSave)
  const [message, setMessage] = useState('')
  const [help, setHelp] = useState(false)
  const [audioSettings, setAudioSettings] = useAudioSettings()
  const reason = saveAvailability(scene)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  function save() {
    try {
      const result = writeSave(scene)
      setSaved(result)
      setMessage('Permainan berhasil disimpan di browser ini.')
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <dialog ref={dialog} className="ch-pause" aria-labelledby="pause-title"
      onCancel={(event) => { event.preventDefault(); onResume() }}
      onClick={(event) => { if (event.target === dialog.current) onResume() }}>
      <div className="ch-pause-card">
        <span className="ch-pause-kicker">Malin Kundang</span>
        <h2 id="pause-title">Permainan Dijeda</h2>
        <p className="ch-pause-description">Istirahat sejenak sebelum melanjutkan perjalanan.</p>
        <div className="ch-pause-actions">
          <button type="button" className="ch-pause-primary" onClick={onResume} autoFocus>Lanjutkan Bermain</button>
          <button type="button" onClick={save} disabled={Boolean(reason)} aria-describedby="pause-save-info">Simpan Permainan</button>
          <button type="button" disabled={!saved} onClick={() => {
            const latest = readSave()
            if (latest) onLoad(latest)
            else { setSaved(null); setMessage('Simpanan tidak tersedia atau tidak dapat dibaca.') }
          }}>Muat Simpanan</button>
          <button type="button" aria-expanded={help} onClick={() => setHelp(!help)}>Petunjuk Kontrol</button>
          <button type="button" onClick={onExit}>Keluar ke Menu Utama</button>
        </div>
        <details className="ch-pause-audio">
          <summary>Pengaturan Suara</summary>
          <label><input type="checkbox" checked={audioSettings.musicOn}
            onChange={(event) => setAudioSettings((current) => ({ ...current, musicOn: event.target.checked }))} /> Suara latar aktif</label>
          <label>Volume: {Math.round(audioSettings.volume * 100)}%
            <input type="range" min="0" max="100" step="5" value={Math.round(audioSettings.volume * 100)}
              onChange={(event) => setAudioSettings((current) => ({ ...current, volume: Number(event.target.value) / 100 }))} />
          </label>
        </details>
        <p id="pause-save-info" className="ch-pause-description">{reason || 'Simpan sebelum keluar. Satu slot simpanan tersedia di browser ini.'}</p>
        {saved && <p className="ch-pause-description">Simpanan terakhir: {new Date(saved.savedAt).toLocaleString('id-ID')}</p>}
        {help && <p className="ch-pause-help">A/D atau ←/→: berjalan. Space: lompat. W/S atau ↑/↓: memanjat tali. E: berinteraksi. Angka 1–3: memilih jawaban. Esc: jeda/lanjutkan. Di HP, gunakan tombol arah, Lompat, Aksi, dan Tali di layar.</p>}
        <p className="ch-pause-message" role="status">{message}</p>
      </div>
    </dialog>
  )
}
