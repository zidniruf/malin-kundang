import { virtueRating, VIRTUE_LABELS, VIRTUE_MAX } from '../game/chapter1/virtue'
import { bagSlots } from '../game/chapter1/RoadItems'

export default function ChapterTransition({ progress, onExit, onStartChapterTwo, onRestart }) {
  const { total, stars } = virtueRating(progress.virtue)
  return (
    <div className="ch-result" role="dialog" aria-modal="true" aria-labelledby="chapter-result-title">
      <section className="ch-result-card">
        <p className="ch-toast-kicker">Chapter 1 selesai</p>
        <h2 id="chapter-result-title">Kampung Nelayan</h2>
        <p className="ch-result-stars" aria-label={`${stars} dari 3 bintang`}>{'★'.repeat(stars)}{'☆'.repeat(3 - stars)}</p>
        <p>Poin Kebajikan: <strong>{total} / {VIRTUE_MAX}</strong></p>
        <dl className="ch-result-scores">
          {Object.entries(VIRTUE_LABELS).map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{progress.virtue[key]}</dd></div>)}
        </dl>
        <ul className="ch-result-items" aria-label="Isi tas Malin">
          {bagSlots(progress).map((item) => <li key={item.id}><img src={item.url} alt="" /><span>{item.label}{item.count > 1 ? ` ×${item.count}` : ''}</span></li>)}
        </ul>
        <div className="ch-result-actions">
          <button type="button" autoFocus onClick={onStartChapterTwo}>Lanjut ke Chapter 2</button>
          <button type="button" onClick={onRestart}>Ulangi Chapter 1</button>
          <button type="button" onClick={onExit}>Kembali ke Menu</button>
        </div>
      </section>
    </div>
  )
}
