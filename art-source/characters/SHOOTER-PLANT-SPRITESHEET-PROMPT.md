# Prompt aset tanaman penembak biji (kantong semar)

Create ONE production-ready 2D game enemy sprite sheet only, not a concept board: a living pitcher plant that charges up, spits seeds, and can be stomped flat.

REFERENCE
- Image 1 (game jungle sheet): match its painted cartoon style, leaf greens, grey stones, dark outline thickness and lighting. Use it for style only.

LAYOUT
- Exactly 4 columns x 4 rows = 16 equal-sized square cells on a square 1:1 canvas. Read left to right, top row first.
- PNG with real transparent alpha background. No colored fringe, halo, shadow or stray pixels.
- No labels, text, numbers, borders, grid lines, panels or scenery.
- Exactly one plant per cell, with at least 10% empty padding on every side. Nothing crosses a cell edge.

CHARACTER (original design)
A small, mischievous carnivorous pitcher plant (Nepenthes, native to Sumatra) come to life.
- Head: one upright, slightly tilted pitcher shaped like a tall jug with a wide belly, yellow-green with maroon-red speckles and two leafy ridges down its front.
- Mouth: the pitcher's open top on the upper LEFT side, with a thick striped maroon-and-cream rim and a few tiny blunt teeth. The inside is dark red.
- Lid: one heart-shaped leaf hinged at the back of the rim. It works as the upper jaw, so opening and closing the lid opens and closes the mouth.
- Face: two small golden almond-shaped eyes on the belly below the rim, with short leaf eyebrows. Cheeky, grumpy expression.
- Stem: short, thick and curled like a spring, brown-green, with one thin curly tendril.
- Base: a rosette of four pointed leaves with two small grey stones.
- Side view facing LEFT in every frame.

CONSISTENCY (most important)
- The leaf rosette and stones stay at exactly the same position, size and ground baseline in all 16 cells. Only the stem, pitcher, lid and eyes move.
- Same plant scale, colors, speckle pattern and outline in every frame.
- In idle frames the plant is about 60% of the cell height, leaving room to stretch.

ROW 1 - IDLE LOOP (frames 1-4)
1. Neutral pose, lid half open, eyes looking left.
2. Leaning slightly left, lid a little more open.
3. Neutral, blinking, lid half open.
4. Leaning slightly right, lid a little more closed. Loops smoothly to frame 1.

ROW 2 - CHARGING ENERGY (frames 5-8)
5. Lid starts to close, eyes narrow, stem begins to compress.
6. Lid fully shut, belly swelling, cheeks puffed, faint yellow-green glow through the belly.
7. Belly swollen to its largest, leaning back to the right, brighter glow, three tiny light motes drawn close around the rim, eyebrows angry.
8. Maximum charge: stem fully compressed like a spring, strong golden glow leaking from the rim, eyes squeezed shut.

ROW 3 - SHOOTING AND RECOVERY (frames 9-12)
9. Head snaps forward to the left, lid flung wide open, mouth aimed horizontally left, bright flash inside the mouth.
10. Fully stretched to the left, mouth widest open, small puff of green spores at the rim, belly already thin.
11. Recoil: head springs back to the right, lid flapping, eyes surprised.
12. Returning to neutral, lid half open, small wisp of smoke. Leads smoothly to frame 1.

ROW 4 - STOMPED FROM ABOVE (frames 13-16)
13. First stomp: pitcher squashed to about 70% height and wider, eyes wide in shock, lid crumpled. Still able to spring back.
14. Second stomp: squashed to about 45% height, eyes as dizzy spirals, stem folded, one leaf bent.
15. Third stomp: completely flattened like a pancake to about 15% height, very wide, eyes as two small X marks, lid flat on top.
16. Defeated: flattened and wilted to dull brown-green, drooping leaves, a tiny puff of dust. No gore.

Do NOT draw the flying seed or any projectile; the game draws it separately.

AVOID: copying any existing game character; a smooth round ball head, a tube or trumpet snout, big black oval eyes, pea pods; red spotted pipe plants; blood, gore, human features, extra heads, changing leaf base, facing right, cropped edges, text.
