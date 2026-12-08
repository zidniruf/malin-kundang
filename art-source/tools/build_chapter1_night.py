"""Bangun aset cinematic malam badai dan pemberian selendang (Chapter 1, Bagian 4).

Jalankan dari root proyek:  python3 art-source/tools/build_chapter1_night.py

Masukan (hasil art-source/chapter-1/RUMAH-MALAM-PROMPT.md):
  art-source/chapter-1/rumah-dalam-source.png    interior rumah malam (16:9, tanpa alpha)
  art-source/characters/malin-sleep-source.png   4x1: tidur bernapas (0-2), terbangun kaget (3)
  art-source/characters/mother-give-source.png   4x1: Ibu memeluk, mengulurkan, menyerahkan, tangan kosong
Keluaran:
  public/assets/chapter-1/cinematic/rumah-dalam.webp            latar 1920x1080
  public/assets/characters/malin/malin-sleep-spritesheet.png    4 frame, skala piksel latar 1920
  public/assets/characters/mother/mother-give-spritesheet.png   4 frame 200x216 (format sheet NPC)
  src/game/chapter1/night.json   ukuran frame + jendela dan pelita (piksel latar 1920)

Perbaikan sumber:
  - Serpihan samar di area transparan dibuang; alpha di bawah 10 dinolkan.
  - Malin tidur: keempat sel dipotong dengan kotak gabungan yang sama, jadi kaki tidak bergeser
    saat berganti frame (sumber sudah sejajar di kaki).
  - Ibu: tinggi badan 200 px, kaki y=210, kepala di x=100 (sama dengan mother-malin-spritesheet);
    warna disamakan dengan frame idle lama, diukur dari frame 4 (tangan kosong, tanpa selendang).
"""
import json

from PIL import Image

from build_chapter1_kit import keep_main_parts
from build_malin_climb_sheet import ROOT
from build_malin_sheets import colour_stats

SRC_BG = ROOT / 'art-source/chapter-1/rumah-dalam-source.png'
SRC_SLEEP = ROOT / 'art-source/characters/malin-sleep-source.png'
SRC_GIVE = ROOT / 'art-source/characters/mother-give-source.png'
OUT_BG = ROOT / 'public/assets/chapter-1/cinematic/rumah-dalam.webp'
OUT_SLEEP = ROOT / 'public/assets/characters/malin/malin-sleep-spritesheet.png'
OUT_GIVE = ROOT / 'public/assets/characters/mother/mother-give-spritesheet.png'
OLD_MOTHER = ROOT / 'public/assets/characters/mother/mother-malin-spritesheet.png'
JSON_OUT = ROOT / 'src/game/chapter1/night.json'

BG_SIZE = (1920, 1080)
# Malin tidur pada skala latar 1920: panjang badan ±680 px, sepanjang tikar dari bantal.
SLEEP_SCALE = 0.74
NPC_FRAME = (200, 216)
NPC_FEET_Y = 210
NPC_HEAD_X = 100
NPC_FIGURE_H = 200
ALPHA_NOISE = 10


def clean(img):
    img.putalpha(img.getchannel('A').point(lambda a: 0 if a < ALPHA_NOISE else a))
    return keep_main_parts(img)


def resize(img, size):
    return img.convert('RGBa').resize(size, Image.LANCZOS).convert('RGBA')


def cells(path, count=4):
    sheet = Image.open(path).convert('RGBA')
    w = sheet.width // count
    return [clean(sheet.crop((i * w, 0, (i + 1) * w, sheet.height))) for i in range(count)]


def build_background():
    bg = Image.open(SRC_BG).convert('RGB').resize(BG_SIZE, Image.LANCZOS)
    OUT_BG.parent.mkdir(parents=True, exist_ok=True)
    bg.save(OUT_BG, quality=86, method=6)
    px = bg.load()
    w, h = bg.size
    # Jendela: langit malam biru tua di setengah kanan atas dinding.
    sky = [(x, y) for y in range(h // 5, h * 2 // 3, 2) for x in range(w // 2, w * 7 // 8, 2)
           if px[x, y][2] > px[x, y][0] + 30 and px[x, y][2] > 60]
    xs, ys = sorted(p[0] for p in sky), sorted(p[1] for p in sky)
    cut = len(xs) // 100  # buang 1% tepi (bias biru di bayangan)
    window = [xs[cut], ys[cut], xs[-1 - cut], ys[-1 - cut]]
    # Pelita: piksel paling terang di setengah kiri bawah.
    lamp = max(((x, y) for y in range(h // 3, h * 5 // 6) for x in range(w // 8, w // 2)),
               key=lambda p: sum(px[p[0], p[1]]))
    return {'width': w, 'height': h, 'window': window, 'lamp': list(lamp)}


def build_sleep():
    frames = cells(SRC_SLEEP)
    boxes = [f.getchannel('A').getbbox() for f in frames]
    box = (min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes))
    size = (round((box[2] - box[0]) * SLEEP_SCALE), round((box[3] - box[1]) * SLEEP_SCALE))
    out = Image.new('RGBA', (size[0] * 4, size[1]))
    for i, frame in enumerate(frames):
        out.alpha_composite(resize(frame.crop(box), size), (i * size[0], 0))
    out.save(OUT_SLEEP, optimize=True)
    return {'frameWidth': size[0], 'frameHeight': size[1]}


def head_x(frame, top, height):
    alpha = frame.getchannel('A').load()
    band = range(top, top + round(height * 0.16))
    xs = [x for y in band for x in range(frame.width) if alpha[x, y] > 128]
    return sum(xs) / len(xs)


def build_give():
    frames = cells(SRC_GIVE)
    placed = []
    for frame in frames:
        left, top, right, bottom = frame.getchannel('A').getbbox()
        k = NPC_FIGURE_H / (bottom - top)
        hx = head_x(frame, top, bottom - top)
        img = resize(frame.crop((left, top, right, bottom)), (round((right - left) * k), NPC_FIGURE_H))
        x = round(NPC_HEAD_X - (hx - left) * k)
        if x < 0 or x + img.width > NPC_FRAME[0]:
            print(f'  peringatan: frame Ibu terpotong (x {x}..{x + img.width})')
        cell = Image.new('RGBA', NPC_FRAME)
        cell.alpha_composite(img, (x, NPC_FEET_Y - NPC_FIGURE_H)) if x >= 0 else cell.paste(img, (x, NPC_FEET_Y - NPC_FIGURE_H), img)
        placed.append(cell)
    old = Image.open(OLD_MOTHER).convert('RGBA')
    idle = [old.crop((i * NPC_FRAME[0], 0, (i + 1) * NPC_FRAME[0], NPC_FRAME[1])) for i in range(4)]
    target, source = colour_stats(idle), colour_stats(placed[3:])
    luts = [[max(0, min(255, round((v - sm) / ss * ts + tm))) for v in range(256)]
            for (tm, ts), (sm, ss) in zip(target, source)]
    out = Image.new('RGBA', (NPC_FRAME[0] * 4, NPC_FRAME[1]))
    for i, cell in enumerate(placed):
        r, g, b, a = cell.split()
        out.paste(Image.merge('RGBA', (r.point(luts[0]), g.point(luts[1]), b.point(luts[2]), a)), (i * NPC_FRAME[0], 0))
    out.save(OUT_GIVE, optimize=True)
    return {'frameWidth': NPC_FRAME[0], 'frameHeight': NPC_FRAME[1]}


def main():
    data = {'background': build_background(), 'sleep': build_sleep(), 'give': build_give()}
    JSON_OUT.write_text(json.dumps(data, indent=2) + '\n')
    print(json.dumps(data))


if __name__ == '__main__':
    main()
