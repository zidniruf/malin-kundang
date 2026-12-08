"""Bangun sprite sheet Malin dari sumber fix pack.

Jalankan dari root proyek:  python3 art-source/tools/build_malin_sheets.py

Masukan : art-source/characters/malin-gameplay-spritesheet-source.png (8x5, sel 198, tidak diubah)
          art-source/characters/malin-walk-row-source.png (8x1, sel 352; hasil WALK-CYCLE-PROMPT.md,
          8 Des 2026) menggantikan baris jalan (frame 8-15) sumber lama yang langkahnya tidak simetris.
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

WALK_SOURCE = ROOT / 'art-source/characters/malin-walk-row-source.png'
WALK_FIRST = 8  # frame 8-15 = malin-walk
WALK_PASSING = (2, 6)  # frame passing (kaki lurus di bawah badan) = tinggi berdiri, setara idle
STAND_HEIGHT = 258  # tinggi idle keluaran
# Sumber merendahkan badan ±6% di frame 'down' (±9 px di game, terlihat memantul dan membungkuk).
# Frame yang lebih pendek dari passing diperbesar sedikit agar hanya separuh turunnya tersisa.
BOB_KEEP = 0.5
# Proporsi dan warna disamakan dengan frame idle (diukur pada sel keluaran): kepala sumber ±8% lebih
# lebar dan badan ±7% lebih ramping, warna lebih gelap. Kepala dikecilkan (tinggi badan dijaga dengan
# memanjangkan badan sedikit), badan dilebarkan, lalu rata-rata dan sebaran warna disamakan.
HEAD_SCALE = 0.92
TORSO_WIDEN = 1.06
NECK_FROM_TOP = 66  # px dari puncak kepala ke leher (frame passing)
HEM_FROM_TOP = 158  # px dari puncak kepala ke ujung bawah rompi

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


def place(frame, scale=SCALE, premultiplied=False):
    m = measure(frame)
    size = (round(frame.width * scale), round(frame.height * scale))
    # Sumber baru di-resize premultiplied (tepi bersih); frame lama tetap seperti hasil sebelumnya.
    scaled = frame.convert('RGBa').resize(size, Image.LANCZOS).convert('RGBA') if premultiplied else frame.resize(size, Image.LANCZOS)
    dx = round(ANCHOR_X - m['anchor_x'] * scale)
    dy = round(BASELINE_Y - m['bottom'] * scale)
    cell = Image.new('RGBA', (CELL, CELL), (0, 0, 0, 0))
    cell.paste(scaled, (dx, dy), scaled)  # sel masih kosong; paste memotong offset negatif dengan aman
    return cell


def build_sheet(frames, cols, rows):
    sheet = Image.new('RGBA', (cols * CELL, rows * CELL), (0, 0, 0, 0))
    for i, frame in enumerate(frames):
        sheet.alpha_composite(frame, ((i % cols) * CELL, (i // cols) * CELL))
    return sheet


def ramp(y, a, b, va, vb):
    if y <= a:
        return va
    if y >= b:
        return vb
    return va + (vb - va) * (y - a) / (b - a)


def reshape(cell):
    """Kecilkan kepala dan lebarkan badan di sekitar sumbu kepala (x=ANCHOR_X); kaki tidak berubah."""
    top = cell.getchannel('A').point(lambda a: 255 if a > SOLID else 0).getbbox()[1]
    neck, hem = top + NECK_FROM_TOP, top + HEM_FROM_TOP
    neck_out = top + (neck - top) * HEAD_SCALE  # puncak kepala tetap; leher naik sedikit

    def src_y(y):  # baris keluaran -> baris sumber
        if y <= neck_out:
            return top + (y - top) / HEAD_SCALE
        if y <= hem:
            return neck + (y - neck_out) * (hem - neck) / (hem - neck_out)
        return y

    def width(y):  # skala horizontal pada baris keluaran
        if y < neck_out + 4:
            return ramp(y, neck_out - 6, neck_out + 4, HEAD_SCALE, 1.0)
        return ramp(y, neck_out + 4, neck_out + 18, 1.0, TORSO_WIDEN) if y < hem - 10 else ramp(y, hem - 10, hem + 12, TORSO_WIDEN, 1.0)

    mesh = []
    for y in range(CELL):
        half = (CELL / 2) / width(y + 0.5)
        y0, y1 = src_y(y), src_y(y + 1)
        x0, x1 = ANCHOR_X - half, ANCHOR_X + half
        mesh.append(((0, y, CELL, y + 1), (x0, y0, x0, y1, x1, y1, x1, y0)))
    return cell.convert('RGBa').transform(cell.size, Image.MESH, mesh, Image.BICUBIC).convert('RGBA')


def colour_stats(frames):
    values = [[], [], []]
    for frame in frames:
        for r, g, b, a in frame.getdata():
            if a > 220:
                values[0].append(r)
                values[1].append(g)
                values[2].append(b)
    return [(sum(v) / len(v), (sum((x - sum(v) / len(v)) ** 2 for x in v) / len(v)) ** 0.5) for v in values]


def match_colours(frames, reference):
    target, source = colour_stats(reference), colour_stats(frames)
    luts = []
    for (tm, ts), (sm, ss) in zip(target, source):
        luts.append([max(0, min(255, round((v - sm) / ss * ts + tm))) for v in range(256)])
    out = []
    for frame in frames:
        r, g, b, a = frame.split()
        out.append(Image.merge('RGBA', (r.point(luts[0]), g.point(luts[1]), b.point(luts[2]), a)))
    return out


def walk_frames():
    """Baris jalan baru: alpha 250+ digenapkan, skala dari tinggi frame passing = tinggi idle."""
    sheet = Image.open(WALK_SOURCE).convert('RGBA')
    cell = sheet.width / 8
    frames = []
    for i in range(8):
        frame = sheet.crop((round(i * cell), 0, round((i + 1) * cell), sheet.height))
        frame.putalpha(frame.getchannel('A').point(lambda a: 0 if a < ALPHA_NOISE else 255 if a >= 250 else a))
        frames.append(frame)
    passing = [measure(frames[i]) for i in WALK_PASSING]
    stand = sum(m['bottom'] - m['top'] for m in passing) / len(passing)
    scale = STAND_HEIGHT / stand
    placed = []
    for f in frames:
        m = measure(f)
        height = m['bottom'] - m['top']
        keep = stand - (stand - height) * BOB_KEEP if height < stand else height
        placed.append(reshape(place(f, scale * keep / height, premultiplied=True)))
    return placed


def main():
    source = Image.open(SOURCE).convert('RGBA')
    gameplay = [place(source_frame(source, i)) for i in range(40)]
    gameplay[WALK_FIRST:WALK_FIRST + 8] = match_colours(walk_frames(), gameplay[:8])
    build_sheet(gameplay, 8, 5).save(OUT_DIR / 'malin-gameplay-spritesheet.png', optimize=True)
    print('ok:', OUT_DIR / 'malin-gameplay-spritesheet.png')


if __name__ == '__main__':
    main()
