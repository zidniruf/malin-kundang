"""Bangun titian (gangway) dan palka 3 keadaan untuk misi memuat karung ke kapal (Chapter 1).

Jalankan dari root proyek:  python3 art-source/tools/build_chapter1_cargo.py [--preview FILE]

Masukan : art-source/chapter-1/titian-source.png  (1 papan miring, hasil MUAT-KAPAL-PROMPT.md A)
          art-source/chapter-1/palka-source.png   (3x1: kosong, isi, tutup; hasil prompt B)
Keluaran: public/assets/chapter-1/kit/gangway.webp
          public/assets/chapter-1/kit/hatch-{kosong,isi,tutup}.webp (kanvas sama, palka di posisi sama)
          src/game/chapter1/cargo.json  ukuran tekstur + garis pijakan titian (piksel tekstur)

Perbaikan sumber:
  - Alpha 249-253 di badan palka digenapkan ke 255 (generator membuatnya sedikit tembus pandang).
  - Serpihan kayu melayang di sel palka kosong dibuang (hanya komponen besar yang disimpan).
  - Posisi palka bergeser antar-sel (sampai ~50 px): dijajarkan ulang pada tengah bingkai bawah dan
    garis dasar, sehingga berganti keadaan tidak membuat gambar meloncat.
"""
import json
import sys

from PIL import Image

from build_chapter1_kit import keep_main_parts
from build_malin_climb_sheet import ROOT

SRC = ROOT / 'art-source/chapter-1'
OUT = ROOT / 'public/assets/chapter-1/kit'
JSON_OUT = ROOT / 'src/game/chapter1/cargo.json'
QUALITY = 88
ALPHA_NOISE = 10
SOLID_FROM = 249

# Titian: garis pijakan = tengah permukaan atas papan (tampak sedikit dari atas). Diukur dari profil
# kolom sumber: tepi atas papan y=530 di x=450 dan y=299 di x=1650 (kemiringan 0.1925), +35 px ke
# tengah permukaan. Ujung kiri bertumpu di dermaga (dasar papan y=687 di x=200).
GANGWAY_W = 480  # lebar tekstur keluaran (± 1.25x lebar tampil)
FOOT_LINE = ((200, 565 + 0.1925 * 250), (1800, 565 - 0.1925 * 1350))  # (x, y) sumber, kiri dan kanan
FOOT_BASE = (200, 687)  # dasar papan di ujung kiri: diletakkan di permukaan dermaga

# Palka: bingkai bawah (bukan karung/tutup) dipakai sebagai jangkar.
HATCH_STATES = ['kosong', 'isi', 'tutup']
HATCH_FRAME_W = 190  # lebar bingkai di tekstur keluaran
FRAME_BAND = 60  # baris sumber di atas dasar untuk mengukur lebar bingkai


def clean(img, solidify=False):
    top = SOLID_FROM if solidify else 256
    img.putalpha(img.getchannel('A').point(lambda a: 0 if a < ALPHA_NOISE else 255 if a >= top else a))
    return img


def resize(img, size):
    return img.convert('RGBa').resize(size, Image.LANCZOS).convert('RGBA')


def build_gangway():
    src = clean(Image.open(SRC / 'titian-source.png').convert('RGBA'))
    left, top, right, bottom = src.getchannel('A').getbbox()
    img = src.crop((left, top, right, bottom))
    k = GANGWAY_W / img.width
    out = resize(img, (GANGWAY_W, round(img.height * k)))
    out.save(OUT / 'gangway.webp', 'WEBP', quality=QUALITY, method=6)
    to_tex = lambda p: [round((p[0] - left) * k, 1), round((p[1] - top) * k, 1)]
    return out, {
        'url': 'assets/chapter-1/kit/gangway.webp', 'texW': out.width, 'texH': out.height,
        'foot': [to_tex(p) for p in FOOT_LINE], 'base': to_tex(FOOT_BASE),
    }


def frame_anchor(cell):
    """Tengah dan dasar bingkai palka (pita bawah, tanpa karung/tutup di atasnya)."""
    alpha = cell.getchannel('A')
    bottom = alpha.getbbox()[3]
    band = alpha.crop((0, bottom - FRAME_BAND, cell.width, bottom)).point(lambda a: 255 if a > 128 else 0).getbbox()
    return (band[0] + band[2]) / 2, band[2] - band[0], bottom


def build_hatches():
    sheet = clean(Image.open(SRC / 'palka-source.png').convert('RGBA'), solidify=True)
    cw = sheet.width / len(HATCH_STATES)
    cells = [keep_main_parts(sheet.crop((round(i * cw), 0, round((i + 1) * cw), sheet.height)), min_share=0.2)
             for i in range(len(HATCH_STATES))]
    anchors = [frame_anchor(c) for c in cells]
    width = sum(a[1] for a in anchors) / len(anchors)
    k = HATCH_FRAME_W / width
    # Kanvas bersama: cukup untuk semua keadaan setelah dijajarkan (tengah bingkai, dasar).
    boxes = [c.getchannel('A').getbbox() for c in cells]
    half = max(max(cx - b[0], b[2] - cx) for (cx, _, _), b in zip(anchors, boxes))
    high = max(bot - b[1] for (_, _, bot), b in zip(anchors, boxes))
    tex_w, tex_h = round(2 * half * k) + 4, round(high * k) + 2
    outs = []
    for name, cell, (cx, _, bot) in zip(HATCH_STATES, cells, anchors):
        scaled = resize(cell, (round(cell.width * k), round(cell.height * k)))
        canvas = Image.new('RGBA', (tex_w, tex_h), (0, 0, 0, 0))
        canvas.alpha_composite(scaled, (round(tex_w / 2 - cx * k), round(tex_h - bot * k)))
        canvas.save(OUT / f'hatch-{name}.webp', 'WEBP', quality=QUALITY, method=6)
        outs.append(canvas)
    return outs, {
        'urls': {name: f'assets/chapter-1/kit/hatch-{name}.webp' for name in HATCH_STATES},
        'texW': tex_w, 'texH': tex_h, 'frameW': HATCH_FRAME_W,
    }


def main():
    gangway, gangway_info = build_gangway()
    hatches, hatch_info = build_hatches()
    JSON_OUT.write_text(json.dumps({
        '_generated': 'art-source/tools/build_chapter1_cargo.py — jangan diedit manual',
        'gangway': gangway_info, 'hatch': hatch_info,
    }, indent=2) + '\n')
    print('ok: gangway', gangway.size, 'hatch', hatches[0].size)
    if '--preview' in sys.argv:
        path = sys.argv[sys.argv.index('--preview') + 1]
        w = gangway.width + sum(h.width for h in hatches) + 40
        preview = Image.new('RGBA', (w, max(gangway.height, hatches[0].height) + 20), (255, 0, 255, 255))
        preview.alpha_composite(gangway, (5, 5))
        x = gangway.width + 15
        for h in hatches:
            preview.alpha_composite(h, (x, 5))
            x += h.width + 5
        foot = gangway_info['foot']
        from PIL import ImageDraw
        ImageDraw.Draw(preview).line([(5 + foot[0][0], 5 + foot[0][1]), (5 + foot[1][0], 5 + foot[1][1])], fill=(0, 255, 0, 255), width=2)
        preview.convert('RGB').save(path)


if __name__ == '__main__':
    main()
