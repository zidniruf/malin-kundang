const base = `${import.meta.env.BASE_URL}assets/ui/chapter1/`
export const HUD_PORTRAITS = {
  malin: `${base}malin-portrait.png`,
  mother: `${base}mother-portrait.png`,
  merchant: `${base}merchant-portrait.png`,
  fisherman: `${base}fisherman-portrait.png`,
  captain: `${base}captain-portrait.png`,
  child: `${base}child-portrait.png`,
}

export function speakerPortrait(name) {
  if (name === 'Malin') return { url: HUD_PORTRAITS.malin }
  if (name === 'Ibu' || name === 'Mak Tua') return { url: HUD_PORTRAITS.mother }
  if (name === 'Anak Desa') return { url: HUD_PORTRAITS.child }
  const portrait = { 'Pak Nelayan': HUD_PORTRAITS.fisherman, 'Penjual Ikan': HUD_PORTRAITS.merchant, Pedagang: HUD_PORTRAITS.merchant, Kapten: HUD_PORTRAITS.captain }[name]
  if (portrait) return { url: portrait }
  return null
}
