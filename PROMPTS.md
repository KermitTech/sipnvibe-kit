# Sip n Vibe prompt cards

## How to use a card
1. Copy the prompt.
2. Change the parts in [brackets] to your own choices.
3. Paste it into Bob and press Enter.
4. Read what Bob wants to change, then approve.
5. Test it: double-click `index.html`, or press F5 to reload it.

Every prompt has 4 parts: what you want, how it should work, the context (the files Bob reads), and "Done when" (how you check the result).

## Helper commands

| Command | What it does |
|---|---|
| `/save` | Saves a checkpoint. |
| `/stuck` | Bob asks you questions, then fixes the problem. |
| `/ship` | Puts your latest version online. |
| `/clear` | Starts fresh. Use it between cards. |
| `/check` | Bob checks your project against your plan. Changes nothing. |
| `/build 1-2` | Fast lane: builds tasks from your plan. Only when a host says so. |

## Difficulty
🟢 Easy: one prompt. 🟡 Medium: may need one fix. 🔴 Hard: plan for 2 to 3 prompts.

## Where the cards are

| Lab | What | Where |
|---|---|---|
| 0 | Pick your project | This file |
| 1 | Say hello to Bob | This file |
| 2-3 | Plan and build your project (the 1-hour core) | `projects/<your project>/PROMPTS.md` |
| 4 | Put it online | This file |
| 5 | Online features (leaderboard, village, everyone online) | `projects/<your project>/PROMPTS.md` |
| 6-8 | Level up, make it beautiful, extras (all optional) | `projects/<your project>/PROMPTS.md` |

## Lab 0: Pick your project (terminal, 2 min, no prompt)
Do this before you start Bob.
1. Open `PROJECT.md` in your project folder (Windows: `notepad PROJECT.md`; Mac: `open -e PROJECT.md`).
2. Write your project after `project:`, for example `project: party-planner`. For a remix, also fill in `remix of:`. Save the file.
3. In the terminal, run:
   ```
   node setup.js
   ```
   It shows ✅ and your project. Bob now reads only the rules for your project, which saves your Bobcoins.
4. Start Bob: `bob chat`.

Shortcut: `node setup.js party-planner` fills in `PROJECT.md` for you.
Want another project later? Change `PROJECT.md`, run `node setup.js` again, and restart Bob (Ctrl+C twice, then `bob chat`).

| Project | Write | Your cards |
|---|---|---|
| 🛷 Sleigh Dash | `sleigh-dash` | `projects/sleigh-dash/PROMPTS.md` |
| 🏠 Gingerbread village | `gingerbread-village` | `projects/gingerbread-village/PROMPTS.md` |
| 💌 Party planner | `party-planner` | `projects/party-planner/PROMPTS.md` |
| 💡 Your own idea | `my-idea` | `projects/my-idea/PROMPTS.md` |

## Lab 1: Say hello to Bob (Ask mode)
Type `/mode` and choose **Ask**. Ask mode only reads. It changes nothing.

### 1.1 Meet Bob
```
Hi Bob! I am new to coding. Read the project rules named in AGENTS.md. Tell me in 5 short bullet points: which project I picked, what I will build tonight, and which rules from AGENTS.md you will follow.
```
Bob says "No project yet"? Do Lab 0 again, then restart Bob.

### 1.2 Know your modes
```
What is the difference between Ask, Plan and Agent mode? Answer in 3 short lines with one example each.
```

Next, open `projects/<your project>/PROMPTS.md` for Labs 2 and 3. Come back here for Lab 4.

## Lab 4: Put it online (Agent mode)
The kit already put your project on GitHub. Now put it on the internet with Vercel.
Type `/clear` first.

### 4.1 Ship it
```
Put my project online.
1. Add all files, commit with a short message, and git push.
2. Deploy to Vercel. The project name is the name of this folder. Run npx --yes vercel@latest link --yes --project <folder name>, then npx --yes vercel@latest --prod --yes, then npx --yes vercel@latest git connect --yes.
3. In README.md, under "Live", write what my project is, how to use it, and the live URL. Commit and push again.
Stop and tell me if any command asks me to log in or asks a question.
Done when: you show me the live URL and I can open it on my phone.
```

Open the URL on your phone. From now on, every change follows the same loop: change, test, `/ship`. Your phone gets the new version about a minute later.

Next, go back to `projects/<your project>/PROMPTS.md` for Lab 5 and the extras.

## When something goes wrong
- Type `/stuck`. Bob asks you a few questions, then fixes the problem.
- Or describe it yourself:
  ```
  Something is wrong. I did: ___. I expected: ___. I saw: ___. Console error (F12): ___. Fix only this.
  ```
- Bob stopped with "Max configured Turns reached"? Do not type `/clear`. Type:
  ```
  You stopped because of the turn limit. Do not read big files from the top. Finish only the missing steps.
  ```
- Bob made it worse? Go back to your last `/save` (see "Undo" in the help sheet in the Applied Academy course), or ask a host.
