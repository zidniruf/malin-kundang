import { npcAssets } from '../game/npcAssets'

const base = `${import.meta.env.BASE_URL}assets/ui/chapter1/`
export const HUD_PORTRAITS = {
  malin: `${base}malin-portrait.png`,
  mother: `${base}mother-portrait.png`,
  merchant: `${base}merchant-portrait.png`,
  fisherman: `${base}fisherman-portrait.png`,
  captain: `${base}captain-portrait.png`,
}

export function speakerPortrait(name) {
  if (name === 'Malin') return { url: HUD_PORTRAITS.malin }
  if (name === 'Ibu' || name === 'Mak Tua') return { url: HUD_PORTRAITS.mother }
  const portrait = { 'Pak Nelayan': HUD_PORTRAITS.fisherman, 'Penjual Ikan': HUD_PORTRAITS.merchant, Pedagang: HUD_PORTRAITS.merchant, Kapten: HUD_PORTRAITS.captain }[name]
  if (portrait) return { url: portrait }
  const asset = { 'Anak Desa': npcAssets.anak }[name]
  return asset ? { url: asset.url, sheet: true } : null
}
