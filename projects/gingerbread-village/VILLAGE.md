# Rules: the online village (Gingerbread village, Lab 5)
Read this only for the village cards. Follow `rules/storage.md` for the database, the endpoint style and the checks.

## What it does
Everyone who opens the live game can send their finished house to one shared village. The village page shows the newest 24 houses in a snowy street, each drawn small with its name. No sign-up.

## Files
`api/village.js` (server) and `village.js` (browser). The human connects the database in Vercel first.

## Server: `api/village.js`
- `GET` → `{ ok: true, houses: [design, …] }`, the newest 24: `LRANGE village 0 23`. Parse each one; skip broken entries.
- `POST { design }` → `{ ok: true }`. Store with `LPUSH village <json>`, then `LTRIM village 0 199` (keep the newest 200).
- Checks:
  - `name`: trimmed, 1 to 20 characters, matching `/^[\p{L}\p{N} '._-]+$/u`, and no word from `BLOCKED_WORDS` (start it empty).
  - `pieces`: an array of at most `maxPieces` (80). Each `type` from a fixed list that matches `DECORATIONS`. `x` and `y` from 0 to 400. `scale` from 0.6 to 2. `rotate` from −180 to 180.
  - Colours (`houseColour`, `icing`, piece `colour`) match `/^#[0-9a-fA-F]{6}$/`.
  - `style` from the fixed list of house styles; `night` a boolean.
- Rate limit: `SET rl:village:<ip> 1 NX EX 30` (one house per 30 seconds).
- Store only the checked fields.

## Browser: `village.js`
- Defines `window.Village` with `send(design)` and `show()`.
- `send(design)`: posts the house, then shows "Your house is in the village!" (and confetti, if the game has it).
- `show()`: opens the village page: a snowy street (CSS or SVG), houses in rows, each in its own small `<svg viewBox="0 0 400 400">` drawn with `window.renderHouse(svg, design)`, with the name under it (`textContent`). A Back button returns to the start screen.
- Loads `village.js` just before `game.js`. Styles go in `styles.css`.
- If the village cannot load, or the page runs from `file://`: "The village works on your live site". The builder keeps working.

## Hosts: moderation
- Remove a house: Upstash Data Browser → key `village` → delete the item.
- Block words: add them to `BLOCKED_WORDS` in `api/village.js`, then ship.
