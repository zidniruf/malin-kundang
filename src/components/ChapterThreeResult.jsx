import { CHAPTER_TWO_ASSETS } from '../game/chapter2/assets'
import { CHAPTER_THREE_GOALS, TOTAL_VIRTUE_MAX } from '../game/chapter2/state'
import { VIRTUE_LABELS, virtueRating } from '../game/chapter1/virtue'
import './ChapterTwoGame.css'

const SHAWL = {
  dijaga: { label: 'Dijaga', icon: 'icon-shawl-kept', text: 'Sampai akhir, Malin masih membawa selendang Ibu, tetapi tetap menyangkalnya.' },
  disimpan: { label: 'Disimpan di peti', icon: 'icon-shawl-stored', text: 'Selendang Ibu terlipat di dasar peti, sama seperti hati Malin yang tak lagi dibuka.' },
  disembunyikan: { label: 'Disembunyikan', icon: 'icon-shawl-hidden', text: 'Malin menyingkirkan selendang itu sejak awal, dan akhirnya menyingkirkan Ibunya juga.' },
}
const STRENGTH = { bakti: 'bakti pada orang tua', peduli: 'kepedulian', jujur: 'kejujuran', rendahHati: 'kerendahan hati' }

// Layar hasil akhir: ringkasan Chapter 1–3, keadaan selendang, dan satu kalimat refleksi.
export default function ChapterThreeResult({ progress, onExit, onRestart, saveError }) {
  const chapter = progress.chapter2
  const { total } = virtueRating(progress.virtue)
  const stars = total >= TOTAL_VIRTUE_MAX * 0.9 ? 3 : total >= TOTAL_VIRTUE_MAX * 0.6 ? 2 : total > 0 ? 1 : 0
  const ranked = Object.entries(progress.virtue).sort((a, b) => b[1] - a[1])
  const high = ranked[0][0]
  const low = ranked[ranked.length - 1][0]
  const shawl = SHAWL[chapter.shawl] ?? SHAWL.dijaga
  return (
    <div className="ch-result c2-result" role="dialog" aria-modal="true" aria-labelledby="chapter-three-result-title"
      style={{ backgroundImage: `linear-gradient(rgba(15, 10, 25, 0.5), rgba(15, 10, 25, 0.72)), url(${CHAPTER_TWO_ASSETS['result-bg-final']})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <section className="ch-result-card ch-result-card--chapter-two">
        <p className="ch-toast-kicker">Tamat</p>
        <h2 id="chapter-three-result-title">Batu Malin Kundang</h2>
        <p>Malin kembali dengan kapal megah, tetapi malu pada Ibunya sendiri. Doa seorang ibu menjadikannya batu di pantai, dan batu itu masih ada hingga kini.</p>
        <p className="ch-result-stars" aria-label={`${stars} dari 3 bintang`}>{'★'.repeat(stars)}{'☆'.repeat(3 - stars)}</p>
        <p>Total kebajikan Chapter 1–3: <strong>{total} / {TOTAL_VIRTUE_MAX}</strong></p>
        <dl className="ch-result-scores">
          {Object.entries(VIRTUE_LABELS).map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{progress.virtue[key]}</dd></div>)}
        </dl>
        <p className="c2-result-shawl"><img src={CHAPTER_TWO_ASSETS[shawl.icon]} alt="" width="40" height="40" /> Selendang Ibu: <strong>{shawl.label}</strong> • Ingatan pada Ibu: <strong>{chapter.remember ?? 0}/3</strong></p>
        <p>{shawl.text}</p>
        <ul className="c2-result-goals" aria-label="Pilihan baik Chapter 3">
          {Object.entries(CHAPTER_THREE_GOALS).map(([id, label]) => {
            const done = chapter.awards.includes(id)
            return <li key={id} className={done ? 'is-done' : ''}><span aria-hidden="true">{done ? '✔' : '○'}</span> {label}<span className="sr-only">{done ? ' (didapat)' : ' (belum didapat)'}</span></li>
          })}
        </ul>
        <p className="c2-result-tip">Kebajikanmu paling kuat dalam {STRENGTH[high]}, tetapi paling lemah dalam {STRENGTH[low]}. Malin tidak menjadi batu karena hartanya, tetapi karena menyangkal ibunya sendiri.</p>
        <p className="c2-result-save" role={saveError ? 'alert' : undefined}>{saveError || 'Progres akhir tersimpan di browser ini.'}</p>
        <div className="ch-result-actions">
          <button type="button" autoFocus onClick={onRestart}>Ulangi Chapter 3</button>
          <button type="button" onClick={onExit}>Kembali ke Menu</button>
        </div>
      </section>
    </div>
  )
}
