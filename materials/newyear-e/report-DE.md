# STYLISH! New Year pilot: variants D and E

Local mock only. No site changes, PR, or push.
All paths are relative to /workspace/stylish-pv-growth/newyear-pilot-20261230/.

## Files
- mock.html: switch between Before, A, B, C, D, and E, or open ?direction=d / ?direction=e. The mobile switcher shows letters A–E to fit 390px.
- screens/{d,e}-mobile-card{1-6}.png: twelve individual 390x844 viewport screenshots.
- screens/{d,e}-desktop-row{1,2}.png: four individual 1440x900 viewport screenshots.
- comparison-mobile-DE.png: Before, D, and E, with all six cards in each row, captured at 390px mobile width.
- motion-DE-mobile.mp4: 5 seconds, D and E side by side, 390x844 each (780x844 total), showing the white KIMINO can.
- edge-check-DE-1.png, edge-check-DE-2.png, edge-check-DE-close.png: product, edge, and shadow checks.

## Variants
- D, 紅白と金: generated ivory washi plate with a vermilion top band, a red-and-white mizuhiki knot, gold-leaf flecks, pine, bamboo, and red plum blossoms in the corners, and a faint seigaiha wave pattern near the edges. Four small gold flakes drift in front near the edges; a faint light moves across the top band.
- E, 初日の出と富士: generated Rinpa-style painted plate with a red rising sun over blue Mount Fuji, two cranes, and gold clouds like a folding screen. The sun and Fuji summit sit on the left so the products do not hide them. Same four sparse gold flakes, plus a soft glow around the sun.
- Both backgrounds were newly generated; no third-party photos were used. Neither background contains text or characters.

## Recommendation
D is the strongest choice for the drink cards. The red top band makes it immediately recognizable as Japanese New Year, even when several cards repeat in a grid, and the plain ivory center gives every product a calm background. E is more scenic and would also work well for a larger banner or featured card.

## Self-check
- Both variants use real alpha cutouts with normal blending. Cheerio keeps its existing alpha; the other five were cut out with the local U2-Net model. Cutouts retain the original RGB pixel values. Rendered product interiors are identical between D and E, so the background does not tint white packaging.
- No clear white halos or cut-off product parts at 2x mobile resolution. The low-resolution POM bottle and its clear cap remain slightly soft, as in the source.
- All six labels remain readable.
- Original baked shadows are stored as separate multiplied layers, and the existing CSS floor shadow remains. A hard edge found in the first shadow extraction was corrected with a gradual fade. The floor shadow is softer in appearance on D and E than on the original plain background, but it is still visible. As on the live site, that floor shadow sits below most products.
- Four foreground flakes per card: across 32 sampled times in the 8-second loop, none overlapped the products or labels. They do not receive pointer events.
- Motion animates only transform and opacity, loops every 8 seconds, and is disabled under prefers-reduced-motion (zero running animations on mobile and desktop).
- Existing Japanese card copy is unchanged. Before, A, B, and C render identically to the previous mock in the mobile regression check.
- No page errors or horizontal overflow were recorded.

## Limitations
- In E, wider or taller products partially cover the cranes on the right; the sun and Fuji summit remain visible.
- D's red-band design is busier than the current cards, especially when many cards appear together, though the center of each card stays calm.
- Cutouts exist only for these six pilot products. A wider rollout needs cutouts or a fallback for other products, and the existing 320px thumbnails would need to preserve alpha.
- Background file sizes: D 146.6 KB and E 63.3 KB at 800x1000; 400x500 versions are 32.1 KB and 13.9 KB.
