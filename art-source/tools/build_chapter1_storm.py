"""Convert user-supplied storm assets to trimmed runtime WebP. Run from any directory."""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'art-source/chapter-1/storm-source'
OUT = ROOT / 'public/assets/chapter-1/storm'
ASSETS = {
    'Genangan Lumpur Cokelat Bergaya Lukis.png': 'mud',
    'Serpihan Pelepah Kelapa Badai Tropis.png': 'debris',
    'Rintangan Pohon Tropis Tumbang.png': 'fallen-tree',
}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for filename, name in ASSETS.items():
        image = Image.open(SOURCE / filename).convert('RGBA')
        # Ignore nearly invisible alpha noise when measuring transparent padding.
        bounds = image.getchannel('A').point(lambda a: 255 if a > 32 else 0).getbbox()
        image = image.crop(bounds)
        image.thumbnail((1024, 512), Image.Resampling.LANCZOS)
        image.save(OUT / f'{name}.webp', quality=90, method=6)
        print(name, image.size)


if __name__ == '__main__':
    main()
