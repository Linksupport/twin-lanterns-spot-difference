# Twin Lanterns — Spot the Difference

Offline, no-build spot-the-difference game. Open `game/index.html` in desktop
Chrome. Two near-identical code-drawn pictures sit side by side on one canvas;
the right picture differs in exactly 7 details per level. Click a difference on
either picture to mark it (ring + check on both pictures, chime, counter "n of
7 found"). Wrong click: shake, red X flash, mistake counted, +5s time penalty.

## Files
- `game/index.html` — page, HUD DOM, one 1280×560 canvas, loads style.css +
  module scripts (`src/scenes.js`, `src/audio.js`, `src/game.js`).
- `game/style.css` — all styling, system fonts, warm dusk palette.
- `game/src/scenes.js` — three scene painters + difference data; exposes
  `window.Scenes = [{ name, paint(ctx, w, h, flags), diffs: [{x,y,r}×7] }]`.
  `paint` draws one picture; `flags[i]` true renders difference i altered.
- `game/src/audio.js` — WebAudio-synthesized sounds via `window.AudioSys`
  (found arpeggio, wrong buzz, hint sparkle, level fanfare, click, mute).
- `game/src/game.js` — state, input, HUD, scoring, localStorage, shot modes.
- `main.ts` — dossier build entry (Node 22 stdlib; copies `game/` +
  `screenshots/` to `MAKEFUN_OUTPUT_DIR ?? /output`, writes `dossier.json`
  via `vendor/makefun-game.ts`).

## Levels
1. **Harbor at Dusk** — lighthouse, boats, gulls, crates, lanterns.
2. **Cottage Garden** — fence, flowers, cat, watering can, butterflies, sun.
3. **Night Bakery Window** — shelves, cakes, jars, cat, hanging sign, stars.

## Controls
- Click/tap either picture: mark a difference.
- `H` — hint (3 per level): pulses a circle around a random unfound
  difference on both pictures.
- `R` — restart level. `1`/`2`/`3` — jump to level. `M` — mute.
- Timer counts up. Score = speed + accuracy + hints unused (hints add
  bonus, misses subtract). Level complete panel shows 1–3 stars, next level
  button; after level 3 a finale panel with total score and play-again.
- Best stars/score per level persist in localStorage (`twin-lanterns.v1`).

## Screenshot modes (deterministic, no input)
- `?shot=play` — level 1 harbor, 3 differences ringed, counter 3 of 7,
  timer/score HUD visible, no overlay.
- `?shot=garden` — level 2, 4 differences ringed.
- `?shot=win` — level-complete panel over the bakery scene with ★★★ and
  score.

## Status
`game/src/scenes.js` is not yet written — `game.js` shows a "Scenes missing"
fallback panel until it defines `window.Scenes` (3 scenes × 7 diffs, picture
coords within `623×532` per side; r ≈ 24–45).
