# Rules: libraries
Read this only when a card asks for it, or before you add a library.

## Tested libraries (use these first)
| Library | For | Tag |
|---|---|---|
| GSAP 3.15 | animating HTML elements | `<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/gsap.min.js" defer></script>` |
| canvas-confetti 1.9 | confetti | `<script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9/dist/confetti.browser.min.js" defer></script>` |
| Howler.js 2.2.4 | playing sound and music files | `<script src="https://cdn.jsdelivr.net/npm/howler@2.2.4/dist/howler.min.js" defer></script>` |
| Tone.js 15.1.22 | making music in code (synths, beats) | `<script src="https://unpkg.com/tone@15.1.22" defer></script>` |
| Twemoji 17 | the same emoji art on every device | images from `https://cdn.jsdelivr.net/gh/jdecked/twemoji@17.0.2/assets/72x72/<codepoint>.png` |
| Bunny Fonts | festive fonts (EU-friendly mirror of Google Fonts) | `<link rel="stylesheet" href="https://fonts.bunny.net/css?family=mountains-of-christmas:700|fredoka:400,600&display=swap">` |

## Other libraries
Allowed when the human asks or the idea needs one (for example Phaser, p5.js, Matter.js, Three.js):
- Load it from jsDelivr or unpkg with an exact version number. No `npm install`, no build step.
- Tell the human the library name, version and what it does before you add it.
- Pick a library that has a browser build for a classic `<script>` tag if you can.
- Add one library at a time, and test before the next.

## Rules for every library
- Libraries load before `game.js`, with `defer`.
- Check that the library exists before you use it (`if (window.gsap) …`), so the game still starts without it.
- Twemoji: codepoint = `[...emoji].map(c => c.codePointAt(0).toString(16)).filter(h => h !== 'fe0f').join('-')`. Set `img.crossOrigin = 'anonymous'` before `img.src`. If an image fails, draw the native emoji.
- Confetti: always pass `disableForReducedMotion: true`.
- Fonts: always keep `system-ui, sans-serif` as a fallback.
