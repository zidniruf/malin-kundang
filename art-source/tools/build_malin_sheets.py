"""Bangun sprite sheet Malin dari sumber fix pack.

Jalankan dari root proyek:  python3 art-source/tools/build_malin_sheets.py

Masukan : art-source/characters/malin-gameplay-spritesheet-source.png (8x5, sel 198, tidak diubah)
Keluaran: public/assets/characters/malin/malin-gameplay-spritesheet.png (8x5, sel 280)

Gameplay: setiap frame dibersihkan dari piksel hampir transparan, diskalakan seragam, lalu
dijangkar ulang: pusat kepala di x=140 dan pijakan kaki di y=264. Angka ini sama dengan sheet
lama (body collision 100x252 offset 90,12, skala 0.46 di LevelOneScene), sehingga scene tidak
perlu diubah dan karakter tidak bergeser antar-frame.

Sheet Malin membawa buntalan dibangun terpisah oleh build_malin_opening_sheet.py dari ilustrasi
hasil prompt OPENING-SPRITESHEET-PROMPT.md (tidak lagi digambar programatik di sini).
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'art-source/characters/malin-gameplay-spritesheet-source.png'
OUT_DIR = ROOT / 'public/assets/characters/malin'

SRC_CELL, SRC_COLS = 198, 8
CELL = 280
ANCHOR_X, BASELINE_Y = 140, 264
SCALE = 258 / 179  # tinggi idle sumber 179 px -> 258 px seperti sheet lama
ALPHA_NOISE = 10
SOLID = 200
HEAD_FRACTION = 0.28  # jangkar horizontal: pusat kepala (paling stabil saat berjalan)

def source_frame(sheet, index):
    col, row = index % SRC_COLS, index // SRC_COLS
    frame = sheet.crop((col * SRC_CELL, row * SRC_CELL, (col + 1) * SRC_CELL, (row + 1) * SRC_CELL))
    alpha = frame.getchannel('A').point(lambda a: 0 if a < ALPHA_NOISE else a)
    frame.putalpha(alpha)
    return frame


def measure(frame):
    alpha = frame.getchannel('A')
    px = alpha.load()
    w, h = frame.size
    pts = [(x, y) for y in range(h) for x in range(w) if px[x, y] > SOLID]
    ys = [p[1] for p in pts]
    top, bottom = min(ys), max(ys)
    head = [p[0] for p in pts if p[1] <= top + HEAD_FRACTION * (bottom - top)]
    return {'anchor_x': sum(head) / len(head), 'top': top, 'bottom': bottom}


def place(frame):
    m = measure(frame)
    size = round(SRC_CELL * SCALE)
    scaled = frame.resize((size, size), Image.LANCZOS)
    dx = round(ANCHOR_X - m['anchor_x'] * SCALE)
    dy = round(BASELINE_Y - m['bottom'] * SCALE)
    cell = Image.new('RGBA', (CELL, CELL), (0, 0, 0, 0))
    cell.paste(scaled, (dx, dy), scaled)  # sel masih kosong; paste memotong offset negatif dengan aman
    return cell


def build_sheet(frames, cols, rows):
    sheet = Image.new('RGBA', (cols * CELL, rows * CELL), (0, 0, 0, 0))
    for i, frame in enumerate(frames):
        sheet.alpha_composite(frame, ((i % cols) * CELL, (i // cols) * CELL))
    return sheet


def main():
    source = Image.open(SOURCE).convert('RGBA')
    gameplay = [place(source_frame(source, i)) for i in range(40)]
    build_sheet(gameplay, 8, 5).save(OUT_DIR / 'malin-gameplay-spritesheet.png', optimize=True)
    print('ok:', OUT_DIR / 'malin-gameplay-spritesheet.png')


if __name__ == '__main__':
    main()
