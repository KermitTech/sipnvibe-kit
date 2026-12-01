---
description: Commit all changes and push to GitHub. Vercel puts the new version online.
---
1. Run `git status --short`. If nothing changed, say so and stop.
2. Check the changed files for secrets (keys, tokens, passwords, URLs with tokens) and for `.env` or `.vercel/` files. If you find any, stop and report them.
3. Run `node --check` on every changed `.js` file. If a check fails, stop and report the error.
4. Run `git add -A`, then `git commit -m "<message>"` with a short message from the diff (60 characters or fewer).
5. Run `git push`.
6. Reply in two lines: the commit hash and message, then "Live in about 1 minute. Reload the site on your phone."
