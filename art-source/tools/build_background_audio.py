"""Build small game clips from the user's local Remotion Malin audio library."""
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[2]
SOURCE = Path('/home/makrupp123/Development/remotion-video/public/malin')
DEST = ROOT / 'public/assets/audio'
CLIPS = [
    ('score', 'music-theme', 25.6, -22),
    ('surf', 'surf', 18, -29),
    ('wind', 'wind', 16, -31),
    ('rain', 'rain', 14, -28),
    ('creak', 'creak', 11, -30),
    ('thunder', 'thunder', 3, -23),
]

if __name__ == '__main__':
    DEST.mkdir(parents=True, exist_ok=True)
    for source, name, seconds, loudness in CLIPS:
        subprocess.run([
            'ffmpeg', '-hide_banner', '-loglevel', 'error', '-y',
            '-i', str(SOURCE / f'{source}.wav'), '-t', str(seconds),
            '-af', f'loudnorm=I={loudness}:TP=-3:LRA=7,afade=t=in:d=0.12,afade=t=out:st={seconds - .25}:d=0.25',
            '-ar', '24000', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '64k',
            str(DEST / f'{name}.mp3'),
        ], check=True)
    print(f'{len(CLIPS)} clips, {sum(p.stat().st_size for p in DEST.glob("*.mp3")):,} bytes')
