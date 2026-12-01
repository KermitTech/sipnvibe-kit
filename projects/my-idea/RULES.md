# Project rules: [project name]
<!-- TEMPLATE. In Lab 2, Bob rewrites this file for the human's idea: replace every [bracket], keep the sections, delete the options that do not apply and every comment like this one. -->
[2 to 4 sentences: what the player or user does, how a round or a visit starts and ends, and how they win, score, finish or share.]
These rules add to `AGENTS.md`. [Online part (Lab 5): `rules/leaderboard.md` | `rules/storage.md` plus the "Online" section below | none.]

## Files
- `index.html`: the screens and the script tags.
- `styles.css`: layout for phone and laptop.
- `game.js`: `CONFIG`, `TEXT`, the data tables, then the code.
- [Later: `leaderboard.js` and `api/scores.js` | other files in `api/` | none.]

## Screens and flow
1. **Start**: [the name, one line on how to play or use it, a big Start button].
2. **[Main screen]**: [what is on screen while the person plays or uses it, and what the HUD or toolbar shows].
3. **[End or result]**: [the result, the best score or saved result, Play again or Keep going].
- Screens are HTML elements above the game. Show one at a time with a class (`hidden`).
- Start and Play again reset every value from `CONFIG`.

## Engine
<!-- Pick ONE drawing option and delete the others. -->
- **Canvas** (fast action: things that move, fall, fly or collide):
  - One full-screen `<canvas>`, sized to CSS size × `devicePixelRatio` (max 2), and again on resize.
  - One `requestAnimationFrame` loop with `dt = min((now - last) / 1000, 0.05)`. All movement and timers use `dt`. No `setInterval` for gameplay.
  - Sizes use `unit = min(width, height)`. Max [40] moving things and [200] particles.
  - Emoji sprites: draw each emoji once to an offscreen canvas, then reuse it.
- **SVG** (drawing, decorating, building, maps):
  - One `<svg viewBox="0 0 [400] [400]">` that scales with CSS. Saved data uses viewBox units.
  - Pieces are `<symbol>` elements in `<defs>`, placed with `<use>`. Tap to place, using `getScreenCTM().inverse()`.
  - One state object; every change updates it, then draws again.
- **HTML elements** (cards, quizzes, menus, stories, planners, forms):
  - Buttons and cards are real HTML elements, styled with CSS. CSS transitions for movement.
  - One state object; every change updates it, then draws the screen again.

## Controls
- [Keys | tap | drag | buttons]: [what each one does].
- Every action works with touch and with a keyboard or mouse. Buttons at least 48 px.
- [Canvas or drag: `touch-action: none` on the play area, so the page does not scroll or zoom.]

## Rules of play
- [How it starts. What the player does. What gives points or progress. What goes wrong. How it gets harder. How it ends.]
- [Timers, lives, levels, limits: the numbers live in `CONFIG`.]

## Data tables (top of `game.js`)
- [For example `ITEMS`, `LEVELS`, `CARDS`, `QUESTIONS`, `PIECES`: one line each, with the fields of one row.]
- `CONFIG` for every number to tune, `TEXT` for every text on screen.

## Saving
- [What is saved on this device: the best score in `game.best`, the design in `game.<name>`, settings.] Always `localStorage` in try/catch, keys that start with `game.`.

## Look and feel
- Style: [colours as hex, mood, fonts]. Colours as CSS variables in `styles.css`.
- [Characters and art: drawn with shapes, emoji, or the human's own files in `assets/` with `assets/CREDITS.md`.] Original characters only.
- Phone first. Respect `prefers-reduced-motion`.

## Libraries and assets
- [None | from `rules/libraries.md`: names | other, with the exact version and why].
- [Sound: none | `rules/sound-and-music.md`.]

## Default CONFIG
```js
const CONFIG = { /* [every number the human may want to tune, with a sensible start value] */ };
```

## Online (Lab 5)
<!-- Pick ONE and delete the others. -->
- **Leaderboard**: higher score is better. At the end, call `window.Leaderboard?.submit(score, seconds)`. Follow `rules/leaderboard.md`.
- **Own online part**: [what is shared and who sees it]. Server in `api/[name].js`, browser in `[name].js` with `window.[Name]`. Follow `rules/storage.md`. Data: [keys, what each holds, when it expires]. Checks: [every field and its limits]. Privacy: [what is public, what is private].
- **None.**

## Spec tasks
Exactly 4 tasks. A beginner must be able to build each one with one prompt and test it in a browser.
1. **[Scene]:** the files, the background, the start screen, and [the main thing on screen].
2. **[Controls]:** [how the player acts].
3. **[Core rule]:** [what makes it a game or a useful app: score, lives, timer, matching, building, saving].
4. **[End]:** [the end or result screen, the best score or saved result, play again].

## Mistakes to avoid
- [Anything special for this idea that can go wrong.]
- A blurry canvas (use `devicePixelRatio`), a game that runs faster on fast screens (use `dt`), state that lives only on the screen (keep a state object).

"My choices" lists: [the choices the human makes: names, emoji, colours, numbers, content].
