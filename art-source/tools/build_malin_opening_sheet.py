"""Bangun sheet Malin membawa buntalan (keberangkatan merantau).

Jalankan dari root proyek:  python3 art-source/tools/build_malin_opening_sheet.py

Masukan : art-source/characters/malin-opening-spritesheet-source.png (8x3, sel sama besar, tidak diubah;
          hasil prompt art-source/characters/OPENING-SPRITESHEET-PROMPT.md)
Keluaran: public/assets/characters/malin/malin-opening-spritesheet.png (8x3, sel 280)

Format sama dengan sheet gameplay sehingga skala dan posisi Malin tidak berubah saat berganti
sheet: pusat kepala x=140, pijakan kaki y=264, tinggi berdiri 258 px. Satu skala untuk semua
frame (diukur dari tinggi berdiri baris idle), jadi badan tidak membesar/mengecil antar-frame.
Alpha 250-254 dari generator digenapkan menjadi 255 agar badan tidak sedikit tembus pandang.
"""
from statistics import median

from PIL import Image

from build_malin_climb_sheet import ROOT, clean

SOURCE = ROOT / 'art-source/characters/malin-opening-spritesheet-source.png'
OUT = ROOT / 'public/assets/characters/malin/malin-opening-spritesheet.png'

COLS, ROWS, CELL = 8, 3, 280
ANCHOR_X, BASELINE_Y, STANDING = 140, 264, 258  # sama dengan build_malin_sheets.py
SOLID = 200
HEAD_FRACTION = 0.16  # hanya rambut/ikat kepala; simpul buntalan berada lebih rendah


def solidify(frame):
    alpha = frame.getchannel('A').point(lambda a: 255 if a >= 250 else a)
    frame.putalpha(alpha)
    return frame


def measure(frame):
    px = frame.getchannel('A').load()
    w, h = frame.size
    pts = [(x, y) for y in range(h) for x in range(w) if px[x, y] > SOLID]
    ys = [y for _, y in pts]
    top, bottom = min(ys), max(ys)
    head = [x for x, y in pts if y <= top + HEAD_FRACTION * (bottom - top)]
    return {'head_x': sum(head) / len(head), 'top': top, 'bottom': bottom}


def main():
    source = Image.open(SOURCE).convert('RGBA')
    cw, ch = source.width // COLS, source.height // ROWS
    frames = []
    for i in range(COLS * ROWS):
        col, row = i % COLS, i // COLS
        frames.append(solidify(clean(source.crop((col * cw, row * ch, (col + 1) * cw, (row + 1) * ch)))))
    metrics = [measure(f) for f in frames]
    scale = STANDING / median(m['bottom'] - m['top'] for m in metrics[:8])

    sheet = Image.new('RGBA', (COLS * CELL, ROWS * CELL), (0, 0, 0, 0))
    for i, (frame, m) in enumerate(zip(frames, metrics)):
        scaled = frame.convert('RGBa').resize((round(cw * scale), round(ch * scale)), Image.LANCZOS).convert('RGBA')
        dx = round(ANCHOR_X - m['head_x'] * scale)
        dy = round(BASELINE_Y - m['bottom'] * scale)
        cell = Image.new('RGBA', (CELL, CELL), (0, 0, 0, 0))
        cell.paste(scaled, (dx, dy))
        box = scaled.getbbox()
        left, top, right, bottom = box[0] + dx, box[1] + dy, box[2] + dx, box[3] + dy
        assert left >= 0 and top >= 0 and right <= CELL and bottom <= CELL, f'frame {i} terpotong: {left, top, right, bottom}'
        sheet.alpha_composite(cell, ((i % COLS) * CELL, (i // COLS) * CELL))
        print(i, 'tinggi', round((m['bottom'] - m['top']) * scale), 'bbox', (left, top, right, bottom))
    sheet.save(OUT, optimize=True)
    print('ok:', OUT, 'skala', round(scale, 3))


if __name__ == '__main__':
    main()
