# AGENTS.md: Sip n Vibe kit
The human is new to coding and has few Bobcoins. Read little, change little, answer short.

<!-- PROJECT:START -->
## My project
- No project yet. Ask the human to write a project in `PROJECT.md`, run `node setup.js`, and restart Bob. Do not build anything before that.
<!-- PROJECT:END -->

## How to work
- Use plain words. Reply in 3 lines or fewer, then "Try this:" with 2 to 4 checks the human can do in a browser.
- Before a build request, read `specs/plan.md` and the project rules. Read other files only when the request names them (for example `@rules/storage.md`).
- In big files, search for what you need and read 150 lines or fewer. Never read other projects.
- Make the smallest change that works. Do not rewrite or reformat code you do not need to touch. Keep what works unless asked.
- After each change, run `node --check` on each `.js` file you changed and fix errors. Tick the task in `specs/plan.md`, or add a line under "Extras".
- If a request is too big for one step, say so and suggest how to split it. Do not start a big rewrite.

## The project
- A static web app: `index.html`, `styles.css`, `game.js`, plus files the project rules name. Server code only in `api/` (Vercel Functions).
- No build step and no `npm install`. Load libraries with a `<script>` tag from a CDN with an exact version (`rules/libraries.md`). The app must still start if a library fails to load.
- Classic scripts, so that a double-click on `index.html` works. If a library needs ES modules, tell the human to test on the live site.
- Numbers in `CONFIG`, UI text in `TEXT`, content as data tables at the top of `game.js`.
- Works on phone and laptop: touch and keys, buttons at least 48 px, no page scroll during play.
- Wrap `localStorage` in try/catch, with keys that start with `game.`. Show text from people with `textContent`, never `innerHTML`.
- Images, sounds and music go in `assets/`, 1 MB or less each, and only if the human made them or they are free to use. Write the source in `assets/CREDITS.md`. No copyrighted songs, characters or logos.
- Never use `alert`, `confirm` or `prompt`.

## Safety
- No secrets in files or commits. Keys live in Vercel environment variables, read with `process.env` in `api/`. If the human pastes a key into the chat, tell them to make a new key and not to paste it again.
- No tracking. Collect only the personal data the project rules allow, and say on screen who can see it.
- Never run a command that does not exit (servers, watch modes). Run `git`, `gh` or `npx --yes vercel@latest` only when the human asks.

## The plan (Plan mode)
Write `specs/plan.md` with these sections:
- **Project:** the name, and `Rules: <the project rules path>`.
- **Goal:** 2 to 3 sentences.
- **My choices:** the human's choices, as a list.
- **Tasks:** exactly the "Spec tasks" in the project rules. Each has a checkbox and 3 to 5 "Done when" checks that a non-coder can do in a browser.
- **Extras:** empty. **Decisions:** empty.
Write no code in Plan mode.
