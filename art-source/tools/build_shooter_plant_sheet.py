"""Bangun sheet tanaman penembak (kantong semar).

Jalankan dari root proyek:  python3 -B art-source/tools/build_shooter_plant_sheet.py

Masukan : art-source/characters/shooter-plant-spritesheet-source.png (4x4, tidak diubah)
Keluaran: public/assets/characters/enemy/shooter-plant-spritesheet.png (8x2, sel 240x220)

Tiap bagian gambar (tanaman, titik cahaya, asap) diberikan ke sel tempat titik tengahnya berada,
jadi kilatan yang melewati tepi sel tidak terpotong. Daun dasar: tengah x=120, lantai y=208.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'art-source/characters/shooter-plant-spritesheet-source.png'
OUT = ROOT / 'public/assets/characters/enemy/shooter-plant-spritesheet.png'
GRID, SCALE = 4, 2 / 3
CELL_W, CELL_H, CENTER_X, FLOOR_Y = 240, 220, 120, 208
ALPHA_NOISE, MIN_PART = 40, 90
BASE_X = 159  # tengah daun dasar di dalam sel sumber


def parts(image):
    w, h = image.size
    alpha = image.getchannel('A').tobytes()
    seen = bytearray(w * h)
    for start in range(w * h):
        if seen[start] or alpha[start] < ALPHA_NOISE:
            continue
        seen[start] = 1
        stack, found = [start], []
        while stack:
            p = stack.pop()
            found.append(p)
            x = p % w
            for q, ok in ((p + 1, x < w - 1), (p - 1, x > 0), (p + w, p + w < w * h), (p - w, p >= w)):
                if ok and not seen[q] and alpha[q] >= ALPHA_NOISE:
                    seen[q] = 1
                    stack.append(q)
        if len(found) >= MIN_PART:
            yield found


def main():
    source = Image.open(SOURCE).convert('RGBA')
    w, h = source.size
    step = w / GRID
    layers = [Image.new('RGBA', (w, h), (0, 0, 0, 0)) for _ in range(GRID * GRID)]
    src = source.load()
    biggest = [0] * len(layers)
    floor = [0] * len(layers)
    for found in parts(source):
        cx = sum(p % w for p in found) / len(found)
        cy = sum(p // w for p in found) / len(found)
        index = int(cy // step) * GRID + int(cx // step)
        out = layers[index].load()
        for p in found:
            out[p % w, p // w] = src[p % w, p // w]
        if len(found) > biggest[index]:
            biggest[index] = len(found)
            floor[index] = max(p // w for p in found)
    sheet = Image.new('RGBA', (CELL_W * 8, CELL_H * 2), (0, 0, 0, 0))
    for i, layer in enumerate(layers):
        left = (i % GRID) * step + BASE_X - CENTER_X / SCALE
        top = floor[i] - FLOOR_Y / SCALE
        box = (left, top, left + CELL_W / SCALE, top + CELL_H / SCALE)
        # transform: kotak sumber boleh keluar dari gambar dan bernilai pecahan.
        big = layer.convert('RGBa').transform((CELL_W * 4, CELL_H * 4), Image.EXTENT, box, Image.BICUBIC)
        cell = big.resize((CELL_W, CELL_H), Image.LANCZOS).convert('RGBA')
        bbox = layer.getbbox()
        assert bbox[0] >= box[0] and bbox[2] <= box[2] and bbox[1] >= box[1], f'frame {i} terpotong: {bbox} {box}'
        print(i, 'lantai', floor[i] - int(i // GRID * step), 'bbox', cell.getbbox())
        sheet.paste(cell, (i % 8 * CELL_W, i // 8 * CELL_H))
    sheet.save(OUT, optimize=True)


if __name__ == '__main__':
    main()
