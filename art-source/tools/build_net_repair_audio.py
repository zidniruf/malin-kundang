"""Generate original wooden taps and tool rasps for the 4.5 s net repair scene.

No recordings or external samples; deterministic mono PCM, using only stdlib.
Run from any directory: python3 art-source/tools/build_net_repair_audio.py
"""

from pathlib import Path
import math
import random
import struct
import wave


RATE = 22050
DURATION = 4.5
OUTPUT = Path(__file__).resolve().parents[2] / 'public/assets/audio/net-repair.wav'


def build():
    rng = random.Random(12122026)
    samples = [0.0] * round(RATE * DURATION)

    # Damped resonances and a brief noisy attack suggest a mallet on a wooden net frame.
    for start, strength in [(0.28, 0.8), (0.64, 0.68), (1.04, 0.76),
                            (2.48, 0.72), (2.86, 0.8), (4.06, 0.64)]:
        for i in range(round(0.28 * RATE)):
            t = i / RATE
            tone = sum(math.sin(math.tau * hz * t) * weight
                       for hz, weight in [(185, 0.55), (437, 0.3), (913, 0.15)])
            attack = rng.uniform(-1, 1) * math.exp(-t * 190)
            value = strength * (tone * math.exp(-t * 29) + attack * 0.45)
            samples[round(start * RATE) + i] += value

    # Short back-and-forth strokes: a rasp/saw-like scrape, quieter than the taps.
    for start in [1.48, 1.89, 3.28, 3.65]:
        previous = 0.0
        length = 0.28
        for i in range(round(length * RATE)):
            t = i / RATE
            noise = rng.uniform(-1, 1)
            filtered = noise - previous * 0.75
            previous = noise
            envelope = math.sin(math.pi * t / length) ** 1.3
            teeth = 0.6 + 0.4 * math.sin(math.tau * 67 * t)
            samples[round(start * RATE) + i] += filtered * envelope * teeth * 0.19

    peak = max(abs(value) for value in samples)
    pcm = b''.join(struct.pack('<h', round(value / peak * 0.78 * 32767)) for value in samples)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(OUTPUT), 'wb') as audio:
        audio.setnchannels(1)
        audio.setsampwidth(2)
        audio.setframerate(RATE)
        audio.writeframes(pcm)
    print(f'{OUTPUT}: {DURATION}s, mono PCM {RATE} Hz')


if __name__ == '__main__':
    build()
