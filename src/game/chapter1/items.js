// Gambar item Chapter 1 (public/assets/chapter-1/items/), dibangun
// art-source/tools/build_chapter1_items.py. Satu gambar per item dipakai sebagai benda di dunia
// game (origin 0.5, 1 di atas pijakan) dan sebagai ikon di tas (object-fit: contain).
const base = `${import.meta.env.BASE_URL}assets/chapter-1/items/`

const item = (id, label, scale = 0.5) => ({ id, key: `c1-item-${id}`, url: `${base}${id}.webp`, label, scale })

// Item cerita (PRD_Chapter1 §5.5, tas Malin). Belum dipasang di dunia: dipakai bersama tas.
export const STORY_ITEMS = {
  selendang: item('selendang', 'Selendang Ibu'),
  koin: item('koin', 'Koin'),
  bekalIkan: item('bekal-ikan', 'Bekal ikan'),
  caping: item('caping', 'Caping warga'),
  bakul: item('bakul', 'Bakul warga'),
  kantongUang: item('kantong-uang', 'Kantong uang'),
}

// Pelampung jaring yang hanyut (misi nelayan); tidak masuk tas.
export const floatItemAsset = item('pelampung', 'Pelampung', 0.8)
