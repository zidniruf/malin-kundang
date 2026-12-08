"""Bangun aset Malin mengambil dan menggendong keranjang ikan (Misi 1).

Jalankan dari root proyek:  python3 art-source/tools/build_malin_carry_assets.py [--preview FILE]
(setelah build_malin_sheets.py dan build_malin_climb_sheet.py bila sheet Malin berubah)

Masukan : art-source/characters/malin-pickup-spritesheet-source.png (4x2, sel 362x543)
          art-source/characters/fish-basket-back-source.png
          art-source/characters/sack-back-source.png (karung pelabuhan, hasil SACK-BACK-PROMPT.md)
Keluaran: public/assets/characters/malin/malin-pickup-spritesheet.png (8x1, sel 280)
          public/assets/characters/malin/fish-basket-back.png (5 kemiringan, sel 128, jangkar di tengah)
          public/assets/characters/malin/sack-back.png (format sama; memakai basketAnchors.json yang sama)
          src/game/chapter1/basketAnchors.json: [x, y, frame miring] punggung per frame sheet Malin

Frame angkat dijangkar pada tumit dan pijakan yang sama dengan frame idle gameplay, sehingga
kaki tidak bergeser. Punggung diukur dari piksel rompi abu-abu.
"""
import json
import math
import sys
from statistics import median

from PIL import Image

from build_malin_climb_sheet import ROOT, clean

SRC = ROOT / 'art-source/characters'
OUT = ROOT / 'public/assets/characters/malin'
CELL, BASELINE_Y, STANDING = 280, 264, 258
BASKET_H = 74  # tinggi keranjang dalam piksel sel
BASKET_ORIGIN = (0.711, 0.4)  # sisi datar keranjang (tanpa tali), sedikit di bawah bibir
TILTS = [0, 8, 16, 24, 32]  # derajat; digambar di sini, bukan diputar di Phaser (piksel hilang pada sebagian renderer)
TILT_CELL = 128
OVERLAP = 9  # keranjang masuk ke belakang punggung


def resize(image, size):
    return image.convert('RGBa').resize(size, Image.LANCZOS).convert('RGBA')


def heel(frame):
    """Tumit kiri dan baris pijakan."""
    px = frame.load()
    bottom = max(y for y in range(frame.height) if sum(px[x, y][3] > 200 for x in range(frame.width)) > 2)
    return min(x for y in range(bottom - 18, bottom) for x in range(frame.width) if px[x, y][3] > 200), bottom


def cells(path):
    sheet = Image.open(path).convert('RGBA')
    return [sheet.crop((x, y, x + CELL, y + CELL)) for y in range(0, sheet.height, CELL) for x in range(0, sheet.width, CELL)]


def build_pickup(idle):
    source = Image.open(SRC / 'malin-pickup-spritesheet-source.png').convert('RGBA')
    cw, ch = source.width // 4, source.height // 2
    anchor_x, _ = heel(idle)
    sheet = Image.new('RGBA', (8 * CELL, CELL), (0, 0, 0, 0))
    for i in range(8):
        raw = source.crop((i % 4 * cw, i // 4 * ch, (i % 4 + 1) * cw, (i // 4 + 1) * ch))
        # Bagian terpisah dari karakter (keranjang di lantai, frame 1) ikut disimpan.
        frame = clean(raw.copy())
        if i == 0:
            rest = raw.copy()
            mask = rest.getchannel('A')
            gone = frame.getchannel('A')
            mask.paste(0, (0, 0), gone.point(lambda a: 255 if a else 0))
            rest.putalpha(mask)
            frame.alpha_composite(clean(rest))
        foot_x, bottom = heel(frame)
        top = frame.getbbox()[1]
        scale = STANDING / (490 - 50) if i < 4 else STANDING / (491 - 48)
        scaled = resize(frame, (round(cw * scale), round(ch * scale)))
        cell = Image.new('RGBA', (CELL, CELL), (0, 0, 0, 0))
        cell.paste(scaled, (round(anchor_x - foot_x * scale), round(BASELINE_Y - bottom * scale)))
        print('angkat', i, 'tumit', foot_x, 'bawah', bottom, 'atas', top, 'bbox', cell.getbbox())
        sheet.paste(cell, (i * CELL, 0))
    sheet.save(OUT / 'malin-pickup-spritesheet.png', optimize=True)


def build_back(source, out_name, height=BASKET_H, origin=BASKET_ORIGIN, solidify=False):
    """Bawaan di punggung: 5 kemiringan, titik tempel (sisi yang menempel punggung) di tengah sel."""
    image = clean(Image.open(SRC / source).convert('RGBA'))
    if solidify:  # sumber generator baru: alpha 250-254 digenapkan agar tidak sedikit tembus pandang
        image.putalpha(image.getchannel('A').point(lambda a: 255 if a >= 250 else a))
    image = image.crop(image.getbbox())
    ss = 4
    big = resize(image, (round(image.width * height * ss / image.height), height * ss))
    half = TILT_CELL * ss // 2
    frames = []
    for tilt in TILTS:
        pad = Image.new('RGBA', (half * 2, half * 2), (0, 0, 0, 0))
        pad.paste(big, (round(half - big.width * origin[0]), round(half - big.height * origin[1])))
        pad = pad.convert('RGBa').rotate(-tilt, resample=Image.BICUBIC).convert('RGBA')
        frames.append(resize(pad, (TILT_CELL, TILT_CELL)))
    sheet = Image.new('RGBA', (TILT_CELL * len(frames), TILT_CELL), (0, 0, 0, 0))
    for i, frame in enumerate(frames):
        sheet.paste(frame, (i * TILT_CELL, 0))
    sheet.save(OUT / out_name, optimize=True)
    return frames


def build_basket():
    return build_back('fish-basket-back-source.png', 'fish-basket-back.png')


# Karung: sisi datar (tanpa tali) di 0,67 lebar; sedikit lebih tinggi dari keranjang.
SACK_H = 78
SACK_ORIGIN = (0.66, 0.42)


def back_anchor(frame):
    px = frame.load()
    rows = {}
    for y in range(CELL):
        xs = [x for x in range(CELL) if px[x, y][3] > 220 and 85 < px[x, y][0] < 190
              and abs(px[x, y][0] - px[x, y][1]) < 40 and abs(px[x, y][1] - px[x, y][2]) < 30]
        if len(xs) >= 6:
            rows[y] = min(xs)
    ys = sorted(rows)
    # Blok baris terpanjang saja (rompi), abaikan piksel abu-abu kecil di tempat lain.
    blocks = [[ys[0]]]
    for y in ys[1:]:
        blocks[-1].append(y) if y - blocks[-1][-1] <= 4 else blocks.append([y])
    ys = max(blocks, key=len)
    top, bottom = ys[0], ys[-1]
    span = bottom - top
    upper = [rows[y] for y in ys if top + 0.15 * span <= y <= top + 0.35 * span]
    lower = [rows[y] for y in ys if top + 0.65 * span <= y <= top + 0.85 * span]
    ux, lx = median(upper), median(lower)
    angle = max(0, min(40, math.degrees(math.atan2(ux - lx, 0.5 * span)) - 4))
    tilt = min(range(len(TILTS)), key=lambda i: abs(TILTS[i] - angle))
    return [round((ux + lx) / 2 + OVERLAP), round(top + 0.3 * span), tilt]


def steady(anchors, ranges):
    """Gerak berulang memakai satu posisi tengah agar keranjang tidak bergetar."""
    for start, end in ranges:
        mid = [round(median(a[k] for a in anchors[start:end])) for k in range(3)]
        anchors[start:end] = [mid] * (end - start)
    return anchors


def main():
    gameplay = cells(OUT / 'malin-gameplay-spritesheet.png')
    climb = cells(OUT / 'malin-climb-spritesheet.png')
    build_pickup(gameplay[0])
    basket = build_basket()
    build_back('sack-back-source.png', 'sack-back.png', SACK_H, SACK_ORIGIN, solidify=True)
    data = {'malin': steady([back_anchor(f) for f in gameplay], [(0, 8), (8, 16), (36, 40)]),
            'malin-climb': steady([back_anchor(f) for f in climb], [(0, 8)])}
    (ROOT / 'src/game/chapter1/basketAnchors.json').write_text(json.dumps(data) + '\n')
    if '--preview' in sys.argv:
        frames = [(f, a) for f, a in zip(gameplay + climb, data['malin'] + data['malin-climb'])]
        out = Image.new('RGBA', (8 * CELL, 6 * CELL), (150, 200, 220, 255))
        for i, (f, (x, y, tilt)) in enumerate(frames):
            layer = Image.new('RGBA', (CELL, CELL), (0, 0, 0, 0))
            layer.paste(basket[tilt], (x - TILT_CELL // 2, y - TILT_CELL // 2))
            layer.alpha_composite(f)
            out.alpha_composite(layer, (i % 8 * CELL, i // 8 * CELL))
        out.save(sys.argv[sys.argv.index('--preview') + 1])


if __name__ == '__main__':
    main()
