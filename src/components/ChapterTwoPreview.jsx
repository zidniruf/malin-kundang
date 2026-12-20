import { useState } from 'react'
import { CHAPTER_TWO_ASSETS as assets } from '../game/chapter2/assets'
import './ChapterTwoPreview.css'

const views = [
  { id: 'sailing', label: 'Di dalam kapal', caption: 'Perjalanan dimulai dengan tenang di ruang muatan, sebelum langit perlahan menggelap.' },
  { id: 'storm', label: 'Badai', caption: 'Kapal terombang-ambing. Bantu Malin menghindari peti yang meluncur ke kanan dan kiri.' },
  { id: 'cleanup', label: 'Setelah badai', caption: 'Tetap di dalam kapal, bantu Malin mengangkat peti yang berserakan dan membawanya ke penyimpanan.' },
  { id: 'harbor', label: 'Perantauan', caption: 'Di seberang lautan, pelabuhan dagang membuka kesempatan baru.' },
  { id: 'success', label: 'Harapan Malin', caption: 'Kerja keras dan kenangan akan Ibu mengiringi langkah Malin di perantauan.' },
]

export default function ChapterTwoPreview() {
  const [selected, setSelected] = useState('sailing')
  const [failed, setFailed] = useState({})
  const view = views.find(({ id }) => id === selected)
  const atSea = ['sailing', 'storm', 'cleanup'].includes(selected)
  const storm = selected === 'storm'
  const image = (id, className) => (
    <img src={assets[id]} className={className} alt="" draggable="false"
      onError={() => setFailed((current) => current[id] ? current : { ...current, [id]: true })} />
  )

  return (
    <div className="c2-preview">
      <div className="c2-preview-views" role="group" aria-label="Pilih suasana Chapter 2">
        {views.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={selected === id} onClick={() => setSelected(id)}>{label}</button>
        ))}
      </div>
      <figure className="c2-preview-figure">
        <div className={`c2-stage c2-stage--${selected}`} role="img" aria-label={view.caption}>
          {atSea ? <>
            <div className={`c2-hold${storm ? ' c2-hold--storm' : ''}`}>
              <div className="c2-hold-beams" />
              {[0, 1, 2].map(i => <span key={i} className="c2-porthole" style={{ left: `${16 + i * 31}%` }} />)}
              <div className="c2-hold-rack"><span>Penyimpanan</span></div>
              {[0, 1, 2].map(i => <img key={i} src={`${import.meta.env.BASE_URL}assets/chapter-1/kit/obstacle-crate.webp`}
                className={`c2-hold-crate c2-hold-crate--${i}${selected === 'cleanup' ? ' is-scattered' : ''}`} alt="" draggable="false" />)}
              {image('crew', 'c2-crew')}
              <div className="c2-hold-floor" />
            </div>
          </> : image(selected, 'c2-backdrop')}
        </div>
        <figcaption aria-live="polite">{view.caption}</figcaption>
      </figure>
      {Object.keys(failed).length > 0 && <p role="status">Sebagian gambar belum berhasil dimuat. Muat ulang halaman untuk mencoba lagi.</p>}
      <p className="c2-preview-note">Tenang → badai → hindari muatan bergerak → rapikan barang → tiba di perantauan.</p>
    </div>
  )
}
