# Your own idea: prompt cards

Bring your own idea. There are two ways to start:
- **Remix** a kit project and change it into your idea. This is the safest way: the hard parts already work. In `PROJECT.md`, write `project: my-idea` and `remix of: sleigh-dash` (or `gingerbread-village`, or `party-planner`), then run `node setup.js`.
- **New idea** from scratch. In `PROJECT.md`, write `project: my-idea` and leave `remix of:` empty. Bob first checks that the core fits in one hour.

How to use a card, the helper commands and Labs 0, 1 and 4 are in `PROMPTS.md` in the main folder.
Difficulty: 🟢 easy, 🟡 medium, 🔴 hard.

## Lab 2: Plan your idea (Plan mode)
Type `/mode` and choose **Plan**. Use card 2.1 **or** card 2.2.

### 2.1 Remix a kit project 🟢
First check `PROJECT.md`: it must say `remix of:` and the project you remix, and you must have run `node setup.js` after that. Otherwise Bob cannot see the other project.
```
I want to remix [Sleigh Dash] into my own idea: [penguins catch fish under the ice, and must dodge crabs].
Read @projects/[sleigh-dash]/RULES.md. Rewrite @projects/my-idea/RULES.md for my idea: keep the sections and the engine rules that still fit, and change only what my idea needs.
Then write specs/plan.md. Follow "The plan" in AGENTS.md. Do not write code.
Done when: both files exist, my rules have no [brackets] left, and the 4 tasks describe my idea.
```

### 2.2 A new idea 🟡
```
I want to build my own idea.
The idea: [a snowball fight where I tap to throw snowballs at moving snowmen]
How you play or use it: [tap to throw, 60 seconds, 1 point per hit]
What makes it Christmassy: [snow, a nisse hat on every snowman, jingle sounds]
Who plays or uses it: [friends on their phones at a party]
Online: [a leaderboard / something shared online: what / nothing]
First, check that a beginner can build the core in about 1 hour with 4 prompts. If not, suggest a smaller core and list the rest as extras.
Then fill in the template @projects/my-idea/RULES.md for my idea: replace every [bracket], pick one option where it asks, and delete the comments.
Then write specs/plan.md. Follow "The plan" in AGENTS.md. Do not write code.
Done when: both files exist, the core has exactly 4 tasks, and the extras are listed separately.
```

Read `projects/my-idea/RULES.md` and `specs/plan.md`. This is your plan. Edit it yourself, or ask Bob:

### 2.3 Make it smaller (if Bob says it is too big) 🟢
```
My plan is too big for one hour. Keep only [the most fun part]. Move everything else to Extras in specs/plan.md. Only edit specs/plan.md and projects/my-idea/RULES.md.
```

## Lab 3: Build it (Agent mode)
Type `/clear`, then `/mode` and choose **Agent**. Build one task per card. After each card, test it, then type `/save`.

### 3.1 to 3.4 Build a task 🟢
Use this card 4 times, for task 1, 2, 3 and 4:
```
Build task [1] from @specs/plan.md. Follow its "Done when" list and the project rules. Tell me exactly what to test.
```

### 3.5 A task is too hard 🟡
```
Task [3] did not work after one fix. Split it into 2 smaller tasks in specs/plan.md, then build only the first one.
```

You have a real project now. Type `/save`, then go to Lab 4 in `PROMPTS.md` in the main folder.

## Lab 5: Online (optional, Agent mode)
First, connect a database: follow the database task in your lab in the Applied Academy course. Then pick the cards that match the "Online" section in your rules.

### 5.1 Leaderboard (if higher scores are better) 🟡
Use these 3 cards, with `/clear` before each one:
```
Leaderboard step 1 of 3: create api/scores.js. Follow @rules/storage.md and @rules/leaderboard.md exactly. Do not read or change game.js, index.html or styles.css.
Done when: node --check api/scores.js passes, and it has GET (the top 10) and POST (save a score with all the checks).
```
```
Leaderboard step 2 of 3: create leaderboard.js, following the browser part of @rules/leaderboard.md. Read index.html to find the start and end screens. Add styles to styles.css. Load it just before game.js. Do not read or change game.js.
Done when: node --check leaderboard.js passes, and index.html shows the nickname field and a friendly Hall of fame message.
```
```
Leaderboard step 3 of 3: in game.js, search for the start-up code and the end of a round. Do not read the whole file. Call window.Leaderboard?.init() at start-up, and window.Leaderboard?.submit(score, seconds) at the end.
Done when: node --check game.js passes, and the game still plays as before.
```

### 5.2 Your own online part 🔴
Ask a host before you start. Use these 2 cards, with `/clear` before each one:
```
Online step 1 of 2: the server. Create the server file named in the "Online" section of the project rules. Follow @rules/storage.md and that section. Do not read or change game.js.
Done when: node --check passes on the new file, and every field has a check.
```
```
Online step 2 of 2: the browser. Create the browser file named in the "Online" section, load it just before game.js, and connect it in game.js (search for the places you need, do not read the whole file). If online does not work, the app keeps working with a friendly message.
Done when: node --check passes on every changed file, and the app works when I double-click index.html.
```
Then `/ship` and test it on your live URL with the person next to you.

## Labs 6 to 8: Make it yours (optional, pick any)
Use one card at a time: `/clear`, the card, test, then `/ship`.

### 6.1 Sound effects 🟢
```
Add short sound effects with the Web Audio API for [catching, missing, winning]. Follow @rules/sound-and-music.md. Add a 🔊/🔇 button.
Done when: I hear each sound after I press Start, and mute works after a reload.
```

### 6.2 Music 🟡
```
Add background music. Follow @rules/sound-and-music.md. Use [Tone.js to play a cheerful made-up Christmas melody | Howler.js to play my file assets/music.mp3]. Music is quieter than the effects and stops at the end.
Done when: music starts after Start, loops, stops at the end, and mute stops it.
```

### 6.3 A library for my idea 🟡
```
I want [physics / 3D / particles / a game engine] for [what]. Suggest one library from @rules/libraries.md or another well-known one, tell me its version and what it does, then add it following the rules there. Change as little as possible.
Done when: the new effect works, and the app still starts if the library does not load.
```

### 6.4 Juice it up 🟢
```
Make it feel good: small pop animations, floating "+points", a screen shake on a hit, and confetti on a new best (canvas-confetti from @rules/libraries.md). Keep the gameplay the same.
Done when: it feels livelier, and it still plays the same.
```

### 6.5 Share and postcard 🟡
```
On the end screen, add "Challenge a friend" (navigator.share on phones, copy link on laptops) and "Make a postcard" (draw the result on a canvas and download it as a PNG).
Done when: sharing opens on my phone, and the postcard downloads.
```

### 6.6 Norsk / English 🟢
```
Add a TEXT_NO object with Norwegian text and a 🇳🇴/🇬🇧 button on the start screen. Remember the choice.
Done when: all text changes language, and the choice stays after a reload.
```

### 6.7 Anything else
```
Add [your idea]. It should work like this: [how]. Keep it working as before.
Done when: [how you will check it].
```

## When something goes wrong
See the end of `PROMPTS.md` in the main folder, or type `/stuck`.
