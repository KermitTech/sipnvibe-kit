# Sip n Vibe Christmas kit

<img src="images/pip-gift.png" alt="Pip, the Kermit Tech frog, in a Santa hat with a green gift" width="140">

Build your own Christmas game or app with IBM Bob, then put it online with GitHub and Vercel. Pick a project, or bring your own idea.
Kermit Tech made this kit for Sip n Vibe: Christmas Edition. The setup guide, the step-by-step labs, the help sheet and the slides are in the [Applied Academy course](https://appliedacademy.io/c/E-Ks18Rx). This repo holds what Bob and your project need.

## Start here
1. Set up your laptop: follow *Before you come* in the [Applied Academy course](https://appliedacademy.io/c/E-Ks18Rx).
2. Make your own copy of this kit (a fork), pick your project, and start Bob. Your lab in the course has every step. In short:
   ```
   gh repo fork KermitTech/sipnvibe-kit --clone --fork-name my-project-name
   cd my-project-name
   node setup.js party-planner
   bob chat
   ```
3. Follow the prompt cards: Labs 0, 1 and 4 in [PROMPTS.md](PROMPTS.md), the rest in your project folder.

## Pick a project

| Project | What you build | Write in `PROJECT.md` | Prompt cards |
|---|---|---|---|
| 🛷 Sleigh Dash | Catch gifts, dodge coal, beat the leaderboard | `sleigh-dash` | [projects/sleigh-dash/PROMPTS.md](projects/sleigh-dash/PROMPTS.md) |
| 🏠 Gingerbread village | Decorate a house and add it to an online village | `gingerbread-village` | [projects/gingerbread-village/PROMPTS.md](projects/gingerbread-village/PROMPTS.md) |
| 💌 Party planner | A December calendar, postcard invitations, answers from guests, co-hosts | `party-planner` | [projects/party-planner/PROMPTS.md](projects/party-planner/PROMPTS.md) |
| 💡 Your own idea | A new idea, or a remix of a project above | `my-idea` | [projects/my-idea/PROMPTS.md](projects/my-idea/PROMPTS.md) |

More about each project: [projects/README.md](projects/README.md).

## Why you pick a project first
Bob has detailed rules for each project. `node setup.js` reads your choice in `PROJECT.md`, hides the other projects from Bob, and tells Bob where your rules are. Bob then reads only what your project needs, so your Bobcoins go to building.

## What is in this kit

| File or folder | What it is | Who reads it |
|---|---|---|
| `PROJECT.md` | You write your project here | You, `setup.js` |
| `setup.js` | Sets up Bob for your project | You run it once |
| `PROMPTS.md` | Prompt cards for Labs 0, 1 and 4, and help | You |
| `projects/` | One folder per project: detailed rules and prompt cards | Bob (only your project), you (cards) |
| `rules/` | Shared rules: storage, leaderboard, libraries, sound and music | Bob, only when a card names them |
| `AGENTS.md` | Short rules Bob reads on every request, with your project | Bob |
| `.bob/commands/` | Helper commands: `/save`, `/ship`, `/stuck`, `/check`, `/build` | You |
| `specs/` | Bob writes your plan here in Lab 2 (`specs/plan.md`) | Both |
| `images/` | Pip, for this page | Nobody |

## Live
`<Bob adds your Vercel URL here in Lab 4>`
