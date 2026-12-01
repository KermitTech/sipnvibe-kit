# Rules: online leaderboard
Read this only when a card asks for it. Follow `rules/storage.md` for the database, the endpoint style and the checks.

## What it does
Players type a nickname, with no sign-up. Everyone who plays the live game shares one top 10. Each nickname keeps its best score.

## Server: `api/scores.js`
- `GET` → `{ ok: true, top: [{ name, score }] }`, the top 10: `ZRANGE leaderboard 0 9 REV WITHSCORES`.
- `POST { name, score, seconds }` → `{ ok: true, rank, top }`.
- Checks:
  - `name`: trimmed, 1 to 12 characters, matching `/^[\p{L}\p{N} ._-]+$/u`, and no word from a `BLOCKED_WORDS` array (start it empty; hosts add words).
  - `score`: a whole number from 1 to 1,000,000.
  - `seconds`: a number from 3 to 3600. Reject a score above `seconds × 60 + 50` (nobody scores that fast).
- Rate limit: `SET rl:scores:<ip> 1 NX EX 10`.
- Save: `ZADD leaderboard GT <score> <name>` (keeps the best score per name). Rank: `ZREVRANK leaderboard <name>` + 1.

## Browser: `leaderboard.js`
- Defines `window.Leaderboard` with `init()` and `submit(score, seconds)`. `game.js` only calls `window.Leaderboard?.init()` once at start-up and `window.Leaderboard?.submit(score, seconds)` at game over.
- `init()`:
  - Adds a nickname field to the start screen, filled from `localStorage` key `game.name`. Saves the name when it changes.
  - Shows under the field: "Your nickname is public. Do not use your full name."
  - Shows a "🏆 Hall of fame" with the top 10 on the start screen.
- `submit(score, seconds)`:
  - Sends the score only if it is above 0 and the player has a nickname. No nickname: show "Add a nickname to join the Hall of fame".
  - Shows the player's rank and the top 10 on the game-over screen, with the player's own row highlighted.
- Rows show text with `textContent`.
- If a call fails or the page runs from `file://`: "The online leaderboard works on your live site". Never block play.
- Styles go in `styles.css`. Load `leaderboard.js` just before `game.js`.

## Hosts: moderation
- Remove a name: Upstash Data Browser → key `leaderboard` → delete the member.
- Block words: add them to `BLOCKED_WORDS` in `api/scores.js`, then ship.
