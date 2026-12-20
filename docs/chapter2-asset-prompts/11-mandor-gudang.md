# 11 — Mandor gudang pelabuhan

Opsional. Game sudah memakai sprite NPC yang ada (buruh dermaga); buat aset ini hanya bila ingin karakter
khusus Chapter 2. Format sama dengan sprite NPC lain: kanvas 800×648, 4 kolom × 3 baris, tiap frame
200×216, kaki di y=210. Baris 1 (frame 0–3) diam, baris 2 (4–7) berjalan, baris 3 (8–11) aksi/bicara.
Hasil: `mandor-gudang.png`, alpha asli.

## Langkah a — Konsep satu pose

**Lampirkan:** R2 (gaya karakter) dan `public/assets/characters/npc/npc-kapten-kapal.png` (format NPC).

```text
A stern but fair middle-aged Minangkabau harbour foreman: darker sun-tanned skin, short moustache, simple brown head cloth, sleeveless vest, rolled trousers, bare feet, holding a wooden tally board. Full body, standing pose facing right, plain light background, in the same hand-painted style,
proportions and outline weight as the attached characters. One character only, no text. + STYLE (tanpa kapal)
```

**Periksa:** proporsi dan gaya sama dengan karakter lain; pakaian sesuai peran.

## Langkah b — Lembar sprite

**Lampirkan:** hasil langkah a dan sprite NPC contoh.

```text
Create a 4×3 sprite sheet (800×648, each cell 200×216, feet on the same baseline at y=210 in every cell)
of the attached character, same design. Row 1: idle, 4 frames of gentle breathing. Row 2: walking right,
4 frames. Row 3: talking and pointing to the left, tallying on the board, nodding, arms crossed. Transparent background (true alpha), no grid lines, no text.
```

**Periksa:** desain sama di semua frame; kaki sejajar; latar transparan.

Kembali ke [README](README.md)
