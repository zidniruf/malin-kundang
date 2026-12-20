import { CHAPTER_TWO_ASSETS } from '../game/chapter2/assets'
import { CHAPTER_TWO_GOALS, CHAPTER_TWO_POINTS } from '../game/chapter2/state'
import { VIRTUE_LABELS } from '../game/chapter1/virtue'
import { bagSlots } from '../game/chapter1/RoadItems'
import './ChapterTwoGame.css'

export default function ChapterTwoResult({ progress, onExit, onRestart, saveError }) {
  const chapter = progress.chapter2
  const earned = Object.entries(progress.virtue).reduce((sum, [key, value]) => sum + value - chapter.startingVirtue[key], 0)
  const stars = earned >= CHAPTER_TWO_POINTS * 0.9 ? 3 : earned >= CHAPTER_TWO_POINTS * 0.6 ? 2 : earned > 0 ? 1 : 0
  return (
    <div className="ch-result c2-result" role="dialog" aria-modal="true" aria-labelledby="chapter-two-result-title">
      <section className="ch-result-card ch-result-card--chapter-two">
        <p className="ch-toast-kicker">Chapter 2 selesai</p>
        <h2 id="chapter-two-result-title">Keberhasilan Pertama</h2>
        <img className="c2-result-art" src={CHAPTER_TWO_ASSETS.success} alt="Malin di pelabuhan perantauan saat matahari terbenam" />
        <p>Malin belajar bekerja sama, menghadapi badai, dan mendapatkan kepercayaan di perantauan. Hari berganti; usahanya perlahan berkembang.</p>
        <p className="ch-result-stars" aria-label={`${stars} dari 3 bintang`}>{'★'.repeat(stars)}{'☆'.repeat(3 - stars)}</p>
        <p>Kebajikan Chapter 2: <strong>{earned} / {CHAPTER_TWO_POINTS}</strong> • Penghasilan: <strong>{progress.coins - chapter.startingCoins} koin</strong></p>
        <ul className="c2-result-goals" aria-label="Pilihan baik Chapter 2">
          {Object.entries(CHAPTER_TWO_GOALS).map(([id, label]) => {
            const done = chapter.awards.includes(id)
            return <li key={id} className={done ? 'is-done' : ''}><span aria-hidden="true">{done ? '✔' : '○'}</span> {label}<span className="sr-only">{done ? ' (didapat)' : ' (belum didapat)'}</span></li>
          })}
        </ul>
        {stars < 3 && <p className="c2-result-tip">Bintang 3 didapat dengan keempat pilihan baik di atas. Ulangi Chapter 2 untuk memperbaiki nilaimu.</p>}
        <dl className="ch-result-scores">
          {Object.entries(VIRTUE_LABELS).map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{progress.virtue[key]}</dd></div>)}
        </dl>
        <ul className="ch-result-items" aria-label="Isi tas Malin">
          {bagSlots(progress).map(item => <li key={item.id}><img src={item.url} alt="" /><span>{item.label}{item.count > 1 ? ` ×${item.count}` : ''}</span></li>)}
        </ul>
        <p>Perjalanan berikutnya membawa Malin kembali menghadapi janji kepada Ibu. Chapter 3 belum tersedia.</p>
        <p className="c2-result-save" role={saveError ? 'alert' : undefined}>{saveError || 'Progres akhir perjalanan tersimpan di browser ini.'}</p>
        <div className="ch-result-actions">
          <button type="button" autoFocus onClick={onRestart}>Ulangi Chapter 2</button>
          <button type="button" onClick={onExit}>Kembali ke Menu</button>
        </div>
      </section>
    </div>
  )
}
