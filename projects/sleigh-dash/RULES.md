# Project rules: Sleigh Dash
A catch-and-dodge game. The hero moves along the bottom of the screen. Good things fall from the sky and give points; bad things cost a life. The game gets faster as the score goes up. A round lasts until the hero has no lives left, usually 1 to 3 minutes.
These rules add to `AGENTS.md`. The online leaderboard (Lab 5) follows `rules/leaderboard.md`.

## Files
- `index.html`: the canvas, the HTML screens (start, HUD, game over) and the script tags.
- `styles.css`: full-screen layout, screens, buttons, HUD.
- `game.js`: `CONFIG`, `TEXT`, the data tables, then the game code.
- Later: `leaderboard.js` and `api/scores.js` (Lab 5), files in `assets/` (Lab 6 to 8).

## Screens and flow
1. **Start screen** (HTML overlay): game name, one line on how to play, a big Start button. Space or Enter also starts.
2. **Play**: the canvas, plus a HUD at the top: score on the left, lives as ❤️ on the right, and space for the level, combo or power-ups later.
3. **Game over** (HTML overlay): "Game over", the score, the best score, "New best!" when it is a record, and a big Play again button. Space or Enter also plays again.
- Start and Play again reset every value from `CONFIG`. Nothing from the last round may stay (items, effects, timers, speed).
- Screens and the HUD are HTML, never text drawn on the canvas. Hide a screen with a class (`hidden`), not by removing it.

## Canvas and the loop
- One full-viewport `<canvas id="game">`, `height: 100dvh` with `100vh` as a fallback. The body never scrolls (`overflow: hidden`).
- Size the canvas to its CSS size × `devicePixelRatio` (max 2), then `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)`, so that it is sharp on phones. Do this again on `resize`.
- `unit = min(cssWidth, cssHeight)`. Sizes use `unit` (for example `heroSize × unit`). Fall speeds use the CSS height per second, so the game feels the same on any screen.
- One `requestAnimationFrame` loop. `dt = min((now - last) / 1000, CONFIG.maxDt)`. All movement, timers and spawning use `dt`. Never `setInterval` for gameplay.
- Pause when the tab is hidden (`visibilitychange`), and reset `last` when it comes back, so nothing jumps.

## Drawing
- Emoji sprites: draw each emoji once to a small offscreen canvas after each resize, then draw that canvas each frame. Never draw emoji text every frame.
- Background first, then items, then the hero, then particles.
- Max 40 falling items and 200 particles. Remove items and particles that leave the screen.

## Controls
- Keys: ArrowLeft/ArrowRight and A/D move the hero at `heroKeySpeed × cssWidth` per second.
- Pointer (mouse and finger): on `pointerdown` and `pointermove`, set `targetX`. Each frame: `x += (targetX - x) × min(1, dt × followEase)`.
- Clamp the hero inside the screen. The canvas has `touch-action: none`, so dragging never scrolls or zooms.
- Keyboard and pointer both work at the same time.

## Rules of play
- Hero: centre `y = height − heroSize × unit`. Collision uses circles: radius `0.45 × size` for the hero and for items.
- Spawning: a timer counts down from `spawnEvery`. Pick an item by `weight` from `ITEMS`. The chance of a bad item starts at `badWeight` and goes up by `badStep` per level, up to `maxBad`.
- Good item caught: add its points, remove it, small effect.
- Bad item hit: −1 life (unless a shield blocks it), then `invulnerableTime` seconds of blinking with no more hits. 0 lives: game over.
- An item that falls past the bottom disappears with no penalty.
- Level: `level = floor(score / 10)`, unless the game has a `LEVELS` table. Each level: fall speed `+ fallSpeedStep` (max `maxFallSpeed`), spawn time `− spawnStep` (min `minSpawnEvery`).
- Best score: `localStorage` key `game.best`.

## Data first
All content lives in tables at the top of `game.js`, so that new features add rows and not new code paths:
- `ITEMS`: `{ id, emoji, kind: "good"|"bad"|"power", points, weight, speed, move: "straight"|"zigzag"|"fast"|"split" }`. `speed` is a multiplier (1 = normal).
- Later, when a card adds them: `HEROES`, `LEVELS`, `MISSIONS`, `TROPHIES`.
- One `effects` object holds timed power-ups (for example `{ magnet: 0, cocoa: 0, star: 0, shield: false }`). `update(dt)` counts the timers down. Game code asks `effects.magnet > 0`.

## Look and feel
- Colours from the human's style, as CSS variables in `styles.css` (`--sky`, `--accent`, `--text`) and the same hex values in `CONFIG.colors`.
- Buttons: at least 48 px high, big text, rounded, clear focus outline.
- Text in the HUD has a soft shadow so that it is readable on any sky.
- Respect `prefers-reduced-motion`: no screen shake and fewer particles.

## Default CONFIG
```js
const CONFIG = {
  lives: 3, heroSize: 0.14, itemSize: 0.09, heroKeySpeed: 1.2, followEase: 15,
  startFallSpeed: 0.30, fallSpeedStep: 0.03, maxFallSpeed: 0.90,
  startSpawnEvery: 0.90, spawnStep: 0.05, minSpawnEvery: 0.35,
  badWeight: 0.25, badStep: 0.02, maxBad: 0.40,
  invulnerableTime: 1.0, maxDt: 0.05, maxItems: 40, maxParticles: 200,
  colors: { sky: "#0B1E3F", accent: "#F4C542", text: "#FFFFFF" }
};
```

## Leaderboard score
Higher is better. At game over, send the final score and the round length in seconds (`window.Leaderboard?.submit(score, seconds)`).

## Spec tasks
1. **World:** the files, the full-screen sky in the human's style, the start screen, and the hero at the bottom centre after Start.
2. **Movement:** keys, mouse and finger; smooth, inside the screen, no scrolling.
3. **Falling things:** spawning from `ITEMS`, catching, score, lives, blinking, HUD, speed-up per level.
4. **Game over:** the overlay, best score saved on the device, Play again with a full reset.

## Mistakes to avoid
- A blurry canvas: set the size with `devicePixelRatio`, and again on resize.
- A game that speeds up on fast screens: use `dt` for everything.
- Old items or timers that stay after Play again: reset everything.
- Reading all of `game.js` for a small change: search for the function you need.

"My choices" lists: game name, hero emoji, good items (emoji and points), bad item, lives, style colours (hex).
