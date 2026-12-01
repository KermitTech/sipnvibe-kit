# Rules: sound and music
Read this only when a card asks for it.

## Pick the simplest tool that works
| You want | Use |
|---|---|
| Short effects (blip, pop, thud) | Web Audio API, no files |
| Music made in code (melody, beat, bells) | Tone.js (`rules/libraries.md`) |
| Your own sound or music files | Howler.js (`rules/libraries.md`) with files in `assets/` |

## Files
- Only files the human made, or files that are free to use: CC0, or a licence that allows use in a public game. Write the source and licence in `assets/CREDITS.md`.
- No copyrighted songs, not even short clips. Old carols are fine as a melody you play in code, not as a recording someone else made.
- Use `.mp3` (plus `.ogg` if you have it). Each file 1 MB or less. Music loops: 30 to 60 seconds.

## Behaviour
- Start or resume audio only after the first tap or key press (browsers block sound before that). With Tone.js, call `Tone.start()` in the Start button handler.
- One 🔊/🔇 button mutes everything. Save it as `game.muted`.
- Music volume lower than effects (about 0.4 against 0.8). Music loops, effects do not.
- Stop or fade the music at game over. Never stack two copies of the same loop.
- On an iPhone, the silent switch can mute web audio. If there is no sound, tell the human to check it.
