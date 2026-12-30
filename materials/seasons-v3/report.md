# STYLISH! seasonal motion v3 — local pilot

No site change, PR, or push. Current preview: mock.html?direction=e&season=1-snow.

## Videos

14 real-time Playwright recordings, each 7 seconds, H.264, yuv420p, 25 fps, faststart. The initial loading period and at least 2 seconds after layout were discarded. Single videos contain an actual 390 px card (video 390×540, including caption).

A pixel counts as changed when its maximum RGB channel difference between 0.5 s and 1.5 s exceeds 20/255. Percentages cover the whole video frame. The same threshold was applied to previous videos.

| Video | v3 changed pixels | Previous |
| --- | ---: | ---: |
| motion-4-big-v3.mp4 | 8.41% | 0.62% |
| motion-all-v3.mp4 | 6.61% | 0.49% |
| motion/v3-e.mp4 | 3.33% | — |
| motion/v3-1-snow.mp4 | 10.72% | 0.64% |
| motion/v3-2-plum.mp4 | 6.02% | 0.43% |
| motion/v3-3-sakura.mp4 | 10.74% | 0.48% |
| motion/v3-4-green.mp4 | 5.17% | 0.35% |
| motion/v3-5a-summer-vacation.mp4 | 3.86% | 0.23% |
| motion/v3-5b-fireworks.mp4 | 6.39% | 0.73% |
| motion/v3-5c-festival.mp4 | 14.38% | 0.19% |
| motion/v3-5d-beach.mp4 | 4.42% | 0.21% |
| motion/v3-6a-autumn.mp4 | 7.76% | 0.72% |
| motion/v3-6b-temple.mp4 | 7.19% | 0.70% |
| motion/v3-7-christmas.mp4 | 11.23% | 0.19% |
| v3-checks/motion-4-big-v3-390.mp4 | 8.36% | — |

Per-card measurements:
- motion-4-big-v3.mp4: 1-snow 12.67%, 3-sakura 12.49%, 5b-fireworks 8.29%, 6a-autumn 8.11%
- motion-all-v3.mp4: e 4.14%, 1-snow 11.80%, 2-plum 6.96%, 3-sakura 11.92%, 4-green 6.13%, 5a-summer-vacation 4.51%, 5b-fireworks 8.26%, 5c-festival 13.92%, 5d-beach 5.01%, 6a-autumn 8.74%, 6b-temple 8.56%, 7-christmas 12.13%

The four-card video was downscaled to 390 px width: v3-checks/motion-4-big-v3-390.mp4. Visual inspection of v3-checks/mobile-390-0.5.png and mobile-390-1.5.png confirmed that snowflakes, cherry petals, fireworks, and maple leaves remain distinguishable.

## Motion by season

Falling particles travel from above the top to below the bottom in roughly 3–5 seconds, drifting, rotating, and fluttering. Distant particles are slightly smaller, dimmer, and blurred; nearer ones are larger.

- e New Year: 14 larger gold flakes and a pulsing glow around the rising sun. The old foreground gold flakes were removed so everything stays behind the product.
- 1-snow: 20 flakes (previously 10), a mix of crystals and soft white flakes.
- 2-plum: 12 petals and blossoms (previously 6).
- 3-sakura: 16 petals and blossoms (previously 8).
- 4-green: 10 fluttering leaves (previously 5), plus drifting patches of sunlight.
- 5a-summer-vacation: 3 clouds crossing the sky and 2 alternating dragonflies crossing the card.
- 5b-fireworks: regenerated indigo night sky, river, reeds, and foreground without any baked fireworks or reflections. Four large gold, pink, and blue animated bursts, one every 1.4 seconds, each with matching flickering river reflections.
- 5c-festival: regenerated background without fixed lanterns. Seven separate photographic lanterns now swing, with flickering warm light and floating warm lights. The previous overlapping lantern patches produced only weak motion.
- 5d-beach: 19 large twinkling stars and 8 moving highlights across the sea.
- 6a-autumn: 14 red, orange, and gold maple leaves (previously 7).
- 6b-temple: 12 maple leaves (previously 6).
- 7-christmas: 16 twinkling stars (previously 9) and 12 falling snowflakes (previously 5).

## Background review

Reviewed all 12 current plates. In the other plates, branches, blossoms, autumn leaves, and winter snow are mostly attached to trees; a few small petals or leaves rest at the edges of the tables. The temple plate has a couple of small separate leaves near its right edge, and the beach and snow plates contain small faint glints or specks. These are minor and were left unchanged. Summer and green retain their natural clouds and foliage as scenery. New Year and Christmas remain illustrations. The older legacy illustration plates remain available through &style=illustration and were not changed.

## Other checks

Only transform and opacity are animated; blur and shadows are static. Motion layers sit behind products and shadows. Reduced motion disables animation both initially and dynamically; under reduced motion the festival lanterns remain visible as static scenery. Offscreen cards pause and resume when visible. The season selector works. Comparing 24 combinations (4 seasons × all 6 drinks) with motion on and off, opaque product pixels differed by at most 7/255, with only tiny differences, and no visible change to labels. No browser errors occurred during recording or testing. Not tested on a physical phone.

## Files

- Record: uv run --with playwright python rec_v3.py
- Video checks: /workspace/tools/rb/bin/python verify_v3.py
- Browser checks: uv run --with playwright --with pillow --with numpy python verify_v3_browser.py
- Saved checks: v3-checks/
- Previous motion code, report, and replaced plates: previous-v2/
- Existing older videos and overview images are retained for comparison. motion-all-v3.jpg is the current grid poster.
