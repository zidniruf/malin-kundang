"""Memecah h-tangan-kiri/kanan (1024x1536) jadi dua ruas: tangan dan lengan, dengan sambungan (pergelangan) yang
memudar. Keluaran setengah resolusi ke public/assets/chapter-2/h-tangan-{kiri,kanan}-{tangan,lengan}.webp.
Cetak titik pivot (px, pada ruas keluaran) untuk dipakai di src/game/chapter2/sailing.js."""
import json
from PIL import Image, ImageChops

S = 0.5
SRC = 'art-source/chapter-2/hands/'
OUT = 'public/assets/chapter-2/'
# wrist = baris pergelangan; fist = pusat kepalan (px gambar asli)
SIDES = {'kiri': dict(wrist=470, fist=(525, 310)), 'kanan': dict(wrist=420, fist=(490, 240))}

def vfade(alpha, y0, y1, fade_in):
    """alpha dikalikan rampa vertikal antara y0..y1 (baris asli)."""
    ramp = Image.new('L', alpha.size)
    for y in range(alpha.height):
        t = min(1, max(0, (y - y0) / (y1 - y0)))
        ramp.paste(round(255 * (t if fade_in else 1 - t)), (0, y, alpha.width, y + 1))
    return ImageChops.multiply(alpha, ramp)

info = {}
for name, cfg in SIDES.items():
    im = Image.open(f'{SRC}h-tangan-{name}.png').convert('RGBA')
    alpha = im.split()[3].point(lambda v: v if v > 24 else 0)  # buang pinggiran samar
    im.putalpha(alpha)
    w = cfg['wrist']
    row = alpha.crop((0, w, 1024, w + 1))
    bb = row.point(lambda v: 255 if v > 40 else 0).getbbox()
    wx = (bb[0] + bb[2]) // 2
    def cut(img_alpha, y_from, y_to):
        a = img_alpha.copy()
        a.paste(0, (0, 0, a.width, y_from)); a.paste(0, (0, y_to, a.width, a.height))
        return a
    parts = {}
    hand = im.copy(); hand.putalpha(cut(vfade(alpha, w - 10, w + 70, False), 0, w + 70))
    parts['tangan'] = (hand, 0, w + 70)
    arm = im.copy(); arm.putalpha(cut(vfade(alpha, w - 90, w - 40, True), w - 90, alpha.height))
    parts['lengan'] = (arm, w - 90, alpha.height)
    info[name] = {}
    for part, (a, y0, y1) in parts.items():
        piece = a.crop((0, y0, 1024, y1))
        bb = piece.split()[3].getbbox()
        x0, x1 = bb[0], bb[2]
        piece = piece.crop((x0, 0, x1, piece.height))
        piece = piece.resize((round(piece.width * S), round(piece.height * S)), Image.LANCZOS)
        piece.save(f'{OUT}h-tangan-{name}-{part}.webp', quality=92, method=6)
        # pivot: tangan -> pusat kepalan; lengan -> titik pergelangan
        px, py = (cfg['fist'] if part == 'tangan' else (wx, w))
        info[name][part] = dict(w=piece.width, h=piece.height, pivot=[round((px - x0) * S), round((py - y0) * S)])
    info[name]['wrist_from_fist'] = [round((wx - cfg['fist'][0]) * S), round((w - cfg['fist'][1]) * S)]
print(json.dumps(info, indent=1))
