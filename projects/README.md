# Project menu

Pick one project, write its name in `PROJECT.md`, and run `node setup.js` (Lab 0 in `PROMPTS.md`). Bob then reads only that project's folder.

| Project | Type | Good for | Write in PROJECT.md | Status |
|---|---|---|---|---|
| 🛷 Sleigh Dash | Action game: catch gifts, dodge coal, online leaderboard | Competitive players | `sleigh-dash` | ✅ Ready |
| 🏠 Gingerbread village | Creative builder: decorate a house, share it in an online village | People who like to design and share | `gingerbread-village` | 🧪 In testing |
| 💌 Party planner | App: December calendar, postcard invitations, answers from guests, co-hosts | Planners and hosts | `party-planner` | 🧪 In testing |
| 💡 Your own idea | A new idea, or a remix of a project above | People with their own idea | `my-idea` | ✅ Ready |
| 🃏 Julekort Memory | Brain game: find the matching cards | Families, kids, calm players | (coming soon) | 🚧 |
| 🎅 Whack-a-Nisse | Reaction game: tap the nisser, not Krampus | Phone players, short rounds | (coming soon) | 🚧 |

## What is in a project folder

| File | What it is | Who reads it |
|---|---|---|
| `RULES.md` | The detailed rules for this project: screens, engine, data, look, the 4 tasks of the core | Bob, on every build card |
| Other `.md` files (for example `VILLAGE.md`, `SHARING.md`, `ONLINE.md`) | Rules for one feature | Bob, only when a card names them |
| `PROMPTS.md` | Your prompt cards for Labs 2, 3 and 5 to 8 | You (Bob never reads it) |

Shared rules for all projects are in `rules/`: storage, leaderboard, libraries, sound and music. Bob reads them only when a card names them.

## Your own idea
- **Remix** (safest): `project: my-idea` and `remix of: sleigh-dash` (or another project). Bob starts from that project's rules and changes what your idea needs.
- **New idea:** `project: my-idea`, and leave `remix of:` empty. Bob fills in the template in `projects/my-idea/RULES.md` with you, and first checks that the core fits in about 1 hour.

## How to add a project (for hosts)
1. Make a folder `projects/<new-project>/` with `RULES.md` and `PROMPTS.md`. Copy the sections of an existing `RULES.md`: Files, Screens and flow, Engine, Controls, Rules of play, Data tables, Look and feel, Default CONFIG, Online, Spec tasks (exactly 4), Mistakes to avoid, "My choices".
2. Put rules for one feature in their own file in the folder, and name that file in the cards that need it.
3. Add the project name to `PROJECTS` (and to `REMIX_BASES` if people may remix it) in `setup.js`, and to the tables in `PROJECT.md`, `PROMPTS.md` (Lab 0) and this file.
4. Run `node setup.js <new-project>` and check `.bobignore` and the "My project" block in `AGENTS.md`.
5. Run the 1-hour core yourself with a timer, and fill in the test log, before you mark it ✅ Ready.
