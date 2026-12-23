import { MAX_HEALTH } from '../game/chapter1/chapter1State'
import { virtueRating, VIRTUE_MAX } from '../game/chapter1/virtue'
import { HUD_PORTRAITS, ADULT_MALIN_PORTRAIT } from './hudAssets'

export default function PlayerStatus({ progress, virtueMax = VIRTUE_MAX, adult = false }) {
  const health = progress.health ?? MAX_HEALTH
  const { total } = virtueRating(progress.virtue)
  const stars = total >= virtueMax * 0.9 ? 3 : total >= virtueMax * 0.6 ? 2 : total > 0 ? 1 : 0

  return (
    <section className="ch-player-status" aria-label="Status Malin">
      <div className="ch-player-heading">
        <span className="ch-player-portrait" aria-hidden="true"><img src={adult ? ADULT_MALIN_PORTRAIT : HUD_PORTRAITS.malin} alt="" /></span>
        <span className="ch-player-name">Malin</span>
      </div>
      <div className={`ch-player-meter${health <= 1 ? ' is-low' : ''}`}>
        <div className="ch-player-meter-label"><span><span aria-hidden="true">♥</span> Nyawa</span></div>
        <div className="ch-player-track" role="progressbar" aria-label="Nyawa" aria-valuemin={0} aria-valuemax={MAX_HEALTH} aria-valuenow={health}>
          <span style={{ width: `${health / MAX_HEALTH * 100}%` }} />
        </div>
      </div>
      <div className="ch-player-meter ch-player-meter--virtue">
        <div className="ch-player-meter-label"><span><span aria-hidden="true">✦</span> Kebaikan</span><strong>{total} / {virtueMax}</strong></div>
        <div className="ch-player-track" role="progressbar" aria-label="Kebaikan" aria-valuemin={0} aria-valuemax={virtueMax} aria-valuenow={Math.min(total, virtueMax)}>
          <span style={{ width: `${Math.min(total / virtueMax, 1) * 100}%` }} />
        </div>
      </div>
      <div className="ch-player-stars" role="img" aria-label={`${stars} dari 3 bintang`}>
        {[1, 2, 3].map((star) => <span key={star} className={star <= stars ? 'is-earned' : ''} aria-hidden="true">★</span>)}
      </div>
    </section>
  )
}
