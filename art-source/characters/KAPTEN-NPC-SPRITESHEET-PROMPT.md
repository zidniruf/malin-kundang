# Prompt sprite sheet NPC Kapten Kapal Dagang

Untuk Chapter 1 Bagian "Membantu di Pelabuhan" dan Bagian 7 (naik kapal).

**Lampirkan sebagai referensi gaya:**
1. `public/assets/characters/npc/npc-nelayan.png`
2. `public/assets/characters/npc/npc-buruh-pelabuhan.png`

**Setelah dibuat:** simpan sumber di `art-source/characters/npc-pack-source/`, lalu bangun ulang
lewat `art-source/tools/build_npc_sheets.py` (dijangkar ke format 4×3, frame 200×216, kaki y=210).
Catat alat, tanggal, dan prompt ini di `ASSET_PROVENANCE.md`.

---

Create ONE production-ready 2D game NPC sprite sheet only, not a concept board: the captain of a traditional merchant sailing ship in a West Sumatran (Minangkabau) fishing village.

REFERENCE
- Images 1 and 2 (game NPC sheets): match their soft hand-painted cartoon style, proportions, head-to-body ratio, dark outline thickness, warm lighting and color saturation exactly. Use them for style and scale only; do not copy their clothing.

LAYOUT
- Exactly 4 columns x 3 rows = 12 equal-sized cells. Read left to right, top row first.
- PNG with real transparent alpha background. No colored fringe, halo, ground shadow or stray pixels.
- No labels, text, numbers, borders, grid lines, panels or scenery.
- Exactly one character per cell, full body head to feet, with at least 10% empty padding on every side. Nothing crosses a cell edge.

CHARACTER (original design)
- An experienced merchant ship captain, about 50 years old, kind but authoritative. Sturdy, slightly broad build, upright posture. Same adult height as the fisherman in Image 1.
- Sun-tanned skin, short neat grey-black beard and moustache, warm confident eyes, friendly smile lines.
- Head: a Minangkabau "deta" head cloth folded into a pointed shape, deep red with small gold songket motifs.
- Clothing: a long-sleeved loose dark indigo shirt (baju gunting Cina style) with a thin gold trim at the collar and cuffs; a maroon songket sarong wrapped around the waist over dark brown trousers that end above the ankle; a wide brown cloth belt.
- Barefoot like the other villagers.
- Readable silhouette at small size, clearly different from the fisherman (no net) and the porter (no crate). He is richer and tidier than the villagers but not a king or a soldier.
- Side view facing RIGHT in every frame.

CONSISTENCY (most important)
- Same character, scale, colors, outfit and outline in all 12 cells.
- Feet stand on the same ground baseline in every cell; the head stays at the same height in idle and talk frames.

ROW 1 - IDLE LOOP (frames 1-4)
1. Standing relaxed, hands clasped behind his back, looking right.
2. Chest rises slightly (breathing), small smile.
3. Same as 1, blinking.
4. Weight shifted slightly to the front foot. Loops smoothly to frame 1.

ROW 2 - WALK CYCLE (frames 5-8)
5-8. Calm, confident walk to the right, arms swinging naturally, sarong moving with the legs. Smooth 4-frame loop.

ROW 3 - TALK AND GESTURE (frames 9-12)
9. Talking, one open palm raised at chest height toward the listener on the right.
10. Pointing forward and slightly up to the right with the whole arm, as if showing his ship.
11. Hand on chest, slight nod, warm smile (welcoming / thanking).
12. Laughing kindly, head tilted back a little, one hand on his belt.

AVOID: pirate look, eye patch, tricorn hat, European naval uniform, sword, weapons, pipe, cigarette, modern clothes, shoes or boots, anime style, realistic photo style, facing left, front view, extra characters, props in the hands, ground or scenery, cropped feet or head, text.
