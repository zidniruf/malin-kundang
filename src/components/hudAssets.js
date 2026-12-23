const base = `${import.meta.env.BASE_URL}assets/ui/chapter1/`
// Potret Babak C dan Chapter 3 (Malin dewasa, Putri, saudagar, kapten tua, Ibu tua): PNG transparan buatan khusus.
const ADULT_PORTRAITS = {
  Malin: { url: `${base}malin-adult-portrait.png` },
  Putri: { url: `${base}putri-portrait.png` },
  Saudagar: { url: `${base}saudagar-portrait.png` },
  Kapten: { url: `${base}captain-old-portrait.png` },
  Ibu: { url: `${base}mother-old-portrait.png` },
  'Mak Tua': { url: `${base}mother-old-portrait.png` },
}

export const HUD_PORTRAITS = {
  malin: `${base}malin-portrait.png`,
  mother: `${base}mother-portrait.png`,
  merchant: `${base}merchant-portrait.png`,
  fisherman: `${base}fisherman-portrait.png`,
  captain: `${base}captain-portrait.png`,
  child: `${base}child-portrait.png`,
}

// `set` 'adult': adegan Babak C Chapter 2, saat Malin dan kapten sudah dewasa/tua.
export const ADULT_MALIN_PORTRAIT = ADULT_PORTRAITS.Malin.url

export function speakerPortrait(name, set = null) {
  if (set === 'adult' && ADULT_PORTRAITS[name]) return ADULT_PORTRAITS[name]
  if (name === 'Putri' || name === 'Saudagar') return ADULT_PORTRAITS[name]
  if (name === 'Malin') return { url: HUD_PORTRAITS.malin }
  if (name === 'Ibu' || name === 'Mak Tua') return { url: HUD_PORTRAITS.mother }
  if (name === 'Anak Desa') return { url: HUD_PORTRAITS.child }
  const portrait = { 'Pak Nelayan': HUD_PORTRAITS.fisherman, 'Penjual Ikan': HUD_PORTRAITS.merchant, Pedagang: HUD_PORTRAITS.merchant, Kapten: HUD_PORTRAITS.captain }[name]
  if (portrait) return { url: portrait }
  return null
}
