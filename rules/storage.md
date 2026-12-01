# Rules: online storage (all projects)
Read this only when a card asks for it. It is the base for every file in `api/`.

## The database
- Upstash Redis, connected to the project in Vercel by the human. Each participant has their own database.
- URL: `process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL`.
- Token: `process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN`.
- Never write the URL or the token in a file. Never log them.

## Talking to Redis (no SDK)
- No `npm install`. Use `fetch`: `POST <url>/pipeline` with `Authorization: Bearer <token>` and a JSON array of commands, for example `[["SET","a","1"],["GET","a"]]`.
- The answer is an array with one `{ result }` or `{ error }` per command, in the same order. Check for `error`.
- Write one small helper, `redis(commands)`, that sends a pipeline and returns the results. If a project has more than one file in `api/`, put the helper in `api/_db.js` (Vercel does not turn files that start with `_` into endpoints) and import it.
- Numbers come back as strings. Convert them with `Number()`.

## Endpoints
- Each file in `api/` is a Vercel Function: `export default { async fetch(request) { … } }`.
- Answer with JSON and the headers `Content-Type: application/json` and `Cache-Control: no-store`.
- Every answer has `ok: true` or `ok: false` with a short `error` text.
- Missing env variables → 503 `{ ok: false, error: "not configured" }`.
- Bad input → 400. Not allowed → 403. Not found → 404. Too many → 429. Server problem → 500, without details.
- Read JSON with `await request.json()` inside try/catch. Accept 10 KB or less.

## Checks (always on the server)
- Never trust the browser. Check every field: type, length, allowed characters or allowed values. Store only the fields you checked.
- Text from people: trim it, and check it with a pattern, for example names `/^[\p{L}\p{N} '._-]+$/u`.
- Rate limit by IP (from `x-forwarded-for`, first value): `SET rl:<file>:<ip> 1 NX EX <seconds>`. If the result is null, answer 429.
- Use expiry (`EX`, `EXAT`) for data that should go away, so the database cleans itself.

## Browser side
- One small browser file per feature (named by the project rules) defines a `window.<Name>` object. `game.js` calls it with `window.<Name>?.…`, so the app still works without it.
- Every call: 5-second timeout with `AbortController`.
- If a call fails, or the page runs from `file://`, show a friendly message ("… works on your live site") and keep the rest of the app working.
