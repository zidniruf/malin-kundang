const base = `${import.meta.env.BASE_URL}assets/audio/narration/`

// Durasi rekaman asli (detik), diverifikasi melalui ffprobe saat impor.
export const NARRATION_ASSETS = Object.fromEntries(Object.entries({
  'intro-01-kampung': 6.348,
  'intro-02-kehidupan': 5.329,
  'intro-03-permulaan': 7.628,
  'chapter1-01-pulang': 3.082,
  'chapter1-02-badai': 3.239,
  'chapter1-03-pagi': 1.567,
  'chapter1-04-menuju-kapal': 4.127,
  'chapter1-05-menoleh': 3.553,
  'chapter1-06-perjalanan': 2.273,
  'chapter2-01-pengantar': 8.829,
}).map(([id, duration]) => [id, { url: `${base}${id}.mp3`, duration }]))
