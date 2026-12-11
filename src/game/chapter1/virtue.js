import { EventBus } from '../EventBus'

// Poin Kebajikan (PRD_Chapter1 §6). Satu file aturan untuk balancing; poin disimpan di
// Chapter1Progress (`virtue`) dan dibawa ke Chapter 2–3. Setiap aturan hanya diberikan sekali.
export const VIRTUE_LABELS = { bakti: 'Bakti', peduli: 'Peduli', jujur: 'Jujur', rendahHati: 'Rendah Hati' }

export const VIRTUE_RULES = {
  antarIkan: { gains: { bakti: 10 }, reason: 'kamu membantu Ibu' },
  bantuNelayan: { gains: { peduli: 10 }, reason: 'kamu membantu nelayan' },
  muatKarung: { gains: { peduli: 10 }, reason: 'kamu membantu kapten' },
  janjiIbu: { gains: { bakti: 10 }, reason: 'kamu berjanji kepada Ibu' },
  kembaliCaping: { gains: { peduli: 5, jujur: 5 }, reason: 'kamu mengembalikan caping' },
  kembaliBakul: { gains: { peduli: 5, jujur: 5 }, reason: 'kamu mengembalikan bakul' },
  terimaKasihPedagang: { gains: { rendahHati: 5 }, reason: 'kamu berterima kasih' },
}

// Poin maksimal Chapter 1 (untuk bintang di ringkasan akhir).
export const VIRTUE_MAX = Object.values(VIRTUE_RULES)
  .reduce((sum, rule) => sum + Object.values(rule.gains).reduce((a, b) => a + b, 0), 0)

// Toast singkat di HUD (PhaserGame.jsx). `icon` = URL gambar opsional (mis. item masuk tas).
export function notify(text, icon = null) {
  EventBus.emit('chapter1-notice', { text, icon })
}

export function award(progress, ruleId) {
  const rule = VIRTUE_RULES[ruleId]
  const awarded = progress.state.virtueAwarded ?? []
  if (!rule || awarded.includes(ruleId)) return
  const virtue = { ...progress.state.virtue }
  for (const [key, points] of Object.entries(rule.gains)) virtue[key] = (virtue[key] ?? 0) + points
  progress.set({ virtue, virtueAwarded: [...awarded, ruleId] })
  const gains = Object.entries(rule.gains).map(([key, points]) => `+${points} ${VIRTUE_LABELS[key]}`).join(', ')
  notify(`${gains} — ${rule.reason}`)
}

// Ambang yang sama untuk HUD selama bermain dan ringkasan chapter.
export function virtueRating(virtue = {}) {
  const total = Object.values(virtue).reduce((sum, value) => sum + value, 0)
  const stars = total >= VIRTUE_MAX * 0.9 ? 3 : total >= VIRTUE_MAX * 0.6 ? 2 : total > 0 ? 1 : 0
  return { total, stars }
}
