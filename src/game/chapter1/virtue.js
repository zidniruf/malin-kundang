import { EventBus } from '../EventBus'

// Poin Kebajikan (PRD_Chapter1 §6). Satu file aturan untuk balancing; poin disimpan di
// Chapter1Progress (`virtue`) dan dibawa ke Chapter 2–3. Setiap aturan hanya diberikan sekali.
export const VIRTUE_LABELS = { bakti: 'Bakti', peduli: 'Peduli', jujur: 'Jujur', rendahHati: 'Rendah Hati' }

export const VIRTUE_RULES = {
  antarIkan: { virtue: 'bakti', points: 10, reason: 'kamu membantu Ibu' },
  bantuNelayan: { virtue: 'peduli', points: 10, reason: 'kamu membantu nelayan' },
  muatKarung: { virtue: 'peduli', points: 10, reason: 'kamu membantu kapten' },
  janjiIbu: { virtue: 'bakti', points: 10, reason: 'kamu berjanji kepada Ibu' },
}

// Toast singkat di HUD (PhaserGame.jsx). `icon` = URL gambar opsional (mis. item masuk tas).
export function notify(text, icon = null) {
  EventBus.emit('chapter1-notice', { text, icon })
}

export function award(progress, ruleId) {
  const rule = VIRTUE_RULES[ruleId]
  const awarded = progress.state.virtueAwarded ?? []
  if (!rule || awarded.includes(ruleId)) return
  const virtue = { ...progress.state.virtue }
  virtue[rule.virtue] = (virtue[rule.virtue] ?? 0) + rule.points
  progress.set({ virtue, virtueAwarded: [...awarded, ruleId] })
  notify(`+${rule.points} ${VIRTUE_LABELS[rule.virtue]} — ${rule.reason}`)
}
