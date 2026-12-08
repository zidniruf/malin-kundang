"""Bangun gambar item Chapter 1 (benda di dunia + ikon tas) dan pelampung tunggal misi nelayan.

Jalankan dari root proyek:  python3 art-source/tools/build_chapter1_items.py [--preview FILE]

Masukan : art-source/chapter-1/items-source.png (3x2, hasil ITEMS-PROMPT.md, 8 Des 2026)
          art-source/chapter-1/kit-source/sheets/dekorasi-nelayan.png (bola pelampung merah)
Keluaran: public/assets/chapter-1/items/<id>.webp — dipotong rapat ke bendanya, sisi terpanjang
          ITEM_SIZE px. Di dunia game dipasang dengan origin (0.5, 1) di atas pijakan; di tas
          ditampilkan object-fit: contain.
"""
import sys

from PIL import Image, ImageDraw

from build_malin_climb_sheet import ROOT

SOURCE = ROOT / 'art-source/chapter-1/items-source.png'
KIT_SHEET = ROOT / 'art-source/chapter-1/kit-source/sheets/dekorasi-nelayan.png'
OUT = ROOT / 'public/assets/chapter-1/items'
ITEMS = ['selendang', 'koin', 'bekal-ikan', 'caping', 'bakul', 'kantong-uang']  # urutan sel sumber
COLS, ROWS = 3, 2
ITEM_SIZE = 112
ALPHA_NOISE = 32
MIN_PART = 0.02  # bagian terpisah lebih kecil dari 2% bagian terbesar dibuang (serpihan)

# Pelampung: bola merah paling depan pada potongan kit 'floats' (963, 276, 1219, 499); tidak tertutup
# bola lain sehingga bisa dipotong melingkar. Tali gantungannya tidak ikut.
FLOAT_REGION = (963, 276, 1219, 499)
FLOAT_CIRCLE = (196, 158, 63)  # pusat x, y, jari-jari di dalam potongan
FLOAT_SIZE = 52


def parts(alpha):
    """Komponen terhubung pada alpha > 0 (4-tetangga)."""
    w, h = alpha.size
    px = alpha.load()
    seen = bytearray(w * h)
    found = []
    for y in range(h):
        for x in range(w):
            if seen[y * w + x] or not px[x, y]:
                continue
            seen[y * w + x] = 1
            stack, part = [(x, y)], []
            while stack:
                cx, cy = stack.pop()
                part.append((cx, cy))
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if 0 <= nx < w and 0 <= ny < h and not seen[ny * w + nx] and px[nx, ny]:
                        seen[ny * w + nx] = 1
                        stack.append((nx, ny))
            found.append(part)
    return found


def clean(cell):
    alpha = cell.getchannel('A').point(lambda a: 0 if a < ALPHA_NOISE else 255 if a >= 250 else a)
    found = parts(alpha)
    biggest = max(len(p) for p in found)
    mask = Image.new('L', cell.size, 0)
    src = alpha.load()
    for part in found:
        if len(part) >= MIN_PART * biggest:
            for p in part:
                mask.putpixel(p, src[p])
    # Warna di bawah piksel transparan dinolkan (latar bercahaya dari generator tidak merembes).
    out = Image.new('RGBA', cell.size, (0, 0, 0, 0))
    out.paste(cell, (0, 0), mask.point(lambda a: 255 if a else 0))
    out.putalpha(mask)
    return out


def fit(image, size):
    image = image.crop(image.getbbox())
    scale = size / max(image.size)
    target = (max(1, round(image.width * scale)), max(1, round(image.height * scale)))
    return image.convert('RGBa').resize(target, Image.LANCZOS).convert('RGBA')


def build_float():
    region = Image.open(KIT_SHEET).convert('RGBA').crop(FLOAT_REGION)
    cx, cy, r = FLOAT_CIRCLE
    ss = 4
    mask = Image.new('L', (region.width * ss, region.height * ss), 0)
    ImageDraw.Draw(mask).ellipse([(cx - r) * ss, (cy - r) * ss, (cx + r) * ss, (cy + r) * ss], fill=255)
    mask = mask.resize(region.size, Image.LANCZOS)
    alpha = Image.composite(region.getchannel('A'), Image.new('L', region.size, 0), mask)
    region.putalpha(alpha)
    return fit(region, FLOAT_SIZE)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    source = Image.open(SOURCE).convert('RGBA')
    cw, ch = source.width // COLS, source.height // ROWS
    built = {}
    for i, name in enumerate(ITEMS):
        col, row = i % COLS, i // COLS
        image = fit(clean(source.crop((col * cw, row * ch, (col + 1) * cw, (row + 1) * ch))), ITEM_SIZE)
        image.save(OUT / f'{name}.webp', lossless=True)
        built[name] = image
        print(name, image.size)
    float_image = build_float()
    float_image.save(OUT / 'pelampung.webp', lossless=True)
    built['pelampung'] = float_image
    print('pelampung', float_image.size)
    if '--preview' in sys.argv:
        out = Image.new('RGBA', (ITEM_SIZE * len(built) + 10 * len(built), ITEM_SIZE + 10), (150, 200, 220, 255))
        x = 5
        for image in built.values():
            out.alpha_composite(image, (x, ITEM_SIZE + 5 - image.height))
            x += image.width + 10
        out.save(sys.argv[sys.argv.index('--preview') + 1])


if __name__ == '__main__':
    main()
