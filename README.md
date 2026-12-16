[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Andy74453533/makefun-best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Andy74453533/makefun-best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

# Twinlight Atelier — Spot the Difference

Entry for the make.fun bounty: https://make.fun/bounty/best-spot-the-difference-game-20261216-0400

Four twin paintings hang in a quiet atelier. Each pair looks identical —
but the right-hand twin has quietly changed a handful of details. Find
every change before the light fades.

## The paintings

1. **Harbour Dawn** (gentle, 8 differences) — gulls, sails, a lighthouse
   and a clock that cannot agree with itself.
2. **The Fern Greenhouse** (curious, 8 differences) — sunbeams, seedlings,
   hanging lanterns and a sleeping cat.
3. **Lantern Night Market** (tricky, 9 differences) — noodle prices, moon
   tea, balloons and string lights.
4. **The Observatory Library** (expert, 10 differences) — constellations,
   a brass telescope, bookcases and a stuffed owl.

Every scene is drawn procedurally in code — no image assets, no network,
no libraries. Both panels share one draw function per scene, so each
difference is an explicit, fair toggle: a repainted buoy, a missing gull,
a swapped pair of books, a sign that changed its number.

## How to play

- **Tap or click** a difference in *either* painting. A correct find rings
  it on both panels with a numbered badge, plays a chime and builds your
  streak bonus.
- The big counter at the top always shows how many differences **remain**,
  with found pips underneath.
- Wrong taps cost 5 seconds and 75 points; every three misses costs a
  heart. Lose all three hearts, or let the timer run out, and the light
  fades.
- **Hint (H)** pulses a ring around one hidden difference, for 150 points
  and 10 seconds. Hints are limited per painting.
- **Pause (P)**, **Restart (R)**, **Scenes (S)** for the gallery,
  **Sound (M)** to mute the synth chimes.
- Keyboard play: **arrow keys** move a crosshair across both panels,
  **Enter** or **Space** marks it. **1–4** picks a painting in the gallery.
- Finish a painting to earn up to three stars and unlock the next; time
  and hearts left over become bonus points. Best scores are kept locally.

## Running locally

```sh
node serve.ts          # serves game/ on http://localhost:8080
```

Node 22, standard library only. Deterministic screenshot states live at
`?shot=cover`, `?shot=greenhouse`, `?shot=hint` and `?shot=win`
(see `shots.json`).

To build the submission dossier exactly as the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Source layout

- `game/src/scene-*.js` — one procedural painting per file, each exporting
  its artwork and its difference zones.
- `game/src/scene-catalogue.js` — play order, difficulty, timers, hints.
- `game/src/game-state.js` — rules: scoring, hearts, hints, progression.
- `game/src/input-marking.js` — pointer and keyboard marking.
- `game/src/render-panels.js` — the twin frames, found rings, hint pulse.
- `game/src/render-hud.js` — remain counter, timer bar, buttons, overlays.
- `game/src/synth-audio.js` — WebAudio chimes, no audio files.
- `game/src/screenshot-scenes.js` — deterministic `?shot=` states.
- `main.ts` / `serve.ts` — dossier builder and local static server.
- `vendor/makefun-game.ts` — the make.fun kit library, copied unchanged.

## License

MIT — see `LICENSE`.
