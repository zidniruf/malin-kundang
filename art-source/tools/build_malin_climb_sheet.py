"""Bangun sheet Malin memanjat tali.

Jalankan dari root proyek:  python3 art-source/tools/build_malin_climb_sheet.py

Masukan : art-source/characters/malin-climb-spritesheet-source.png (4x2, sel 362x543, tidak diubah)
Keluaran: public/assets/characters/malin/malin-climb-spritesheet.png (8x1, sel 280)

Tiap frame dibersihkan dari piksel hampir transparan, hanya siluet utama yang disimpan, lalu
dijangkar ke kepala (bukan kaki) supaya badan tidak bergetar. Garis genggaman tali jatuh di
x=140 (tengah sel), jadi sprite bisa tetap diletakkan tepat di rope.x dan flipX tetap benar.
"""
from pathlib import Path
from statistics import median

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'art-source/characters/malin-climb-spritesheet-source.png'
OUT = ROOT / 'public/assets/characters/malin/malin-climb-spritesheet.png'

COLS, ROWS, CELL = 4, 2, 280
SCALE = 0.55  # ukuran kepala setara sheet gameplay
GRIP_FROM_HEAD = 77  # jarak pusat kepala -> garis tali di sumber (rata-rata kedua kepalan)
GRIP_X, HEAD_TOP_Y = 140, 12
ALPHA_NOISE = 32


def clean(frame):
    alpha = frame.getchannel('A').point(lambda a: 0 if a < ALPHA_NOISE else a)
    w, h = alpha.size
    px = alpha.load()
    seen, best = set(), []
    for start in ((x, y) for y in range(h) for x in range(w)):
        if start in seen or not px[start]:
            continue
        seen.add(start)
        part, stack = [], [start]
        while stack:
            x, y = stack.pop()
            part.append((x, y))
            for p in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if 0 <= p[0] < w and 0 <= p[1] < h and p not in seen and px[p]:
                    seen.add(p)
                    stack.append(p)
        best = max(best, part, key=len)
    mask = Image.new('L', (w, h), 0)
    for p in best:
        mask.putpixel(p, px[p])
    frame.putalpha(mask)
    # Warna piksel kosong dinolkan agar tidak merembes sebagai tepi merah saat diskalakan.
    out = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    out.paste(frame, (0, 0), mask.point(lambda a: 255 if a else 0))
    return out


def head(frame):
    px = frame.load()
    w, h = frame.size
    dark = [[x for x in range(w) if px[x, y][3] > 200 and max(px[x, y][:3]) < 75] for y in range(h)]
    top = next(y for y in range(h) if len(dark[y]) > 25)
    return median(x for row in dark[top:top + 40] for x in row), top


def main():
    source = Image.open(SOURCE).convert('RGBA')
    cw, ch = source.width // COLS, source.height // ROWS
    sheet = Image.new('RGBA', (COLS * ROWS * CELL, CELL), (0, 0, 0, 0))
    for i in range(COLS * ROWS):
        col, row = i % COLS, i // COLS
        frame = clean(source.crop((col * cw, row * ch, (col + 1) * cw, (row + 1) * ch)))
        head_x, top = head(frame)
        # Premultiplied alpha saat resize: tepi tetap bersih.
        scaled = frame.convert('RGBa').resize((round(cw * SCALE), round(ch * SCALE)), Image.LANCZOS).convert('RGBA')
        cell = Image.new('RGBA', (CELL, CELL), (0, 0, 0, 0))
        dx, dy = round(GRIP_X - (head_x + GRIP_FROM_HEAD) * SCALE), round(HEAD_TOP_Y - top * SCALE)
        cell.paste(scaled, (dx, dy))
        box = cell.getbbox()
        print(i, 'kepala', head_x, top, 'bbox', box)
        src = frame.getbbox()
        assert src[0] * SCALE + dx >= 0 and src[1] * SCALE + dy >= 0, 'frame terpotong'
        assert src[2] * SCALE + dx <= CELL and src[3] * SCALE + dy <= CELL, 'frame terpotong'
        sheet.paste(cell, (i * CELL, 0))
    sheet.save(OUT, optimize=True)
    print('ok:', OUT)


if __name__ == '__main__':
    main()
