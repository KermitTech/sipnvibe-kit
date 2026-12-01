# Rules: online profiles, parties and co-hosts (Party planner, Lab 5)
Read this only for the Lab 5 cards. Follow `rules/storage.md` for the database, the endpoint style and the checks.

## Identity: nickname and PIN
- No email, no password, no sign-up form. A profile is a nickname, an avatar and a 4-digit PIN.
- The same nickname and PIN work on every device. The device remembers the person with a session code.
- This is a light identity for a party app, not real security. The screen says: "Pick a 4-digit PIN. Do not use your bank PIN."
- Forgot the PIN: there is no way to recover it. The person makes a new nickname, and the host adds them again.

## Files
- `api/_db.js`: the `redis(commands)` helper from `rules/storage.md`, plus `json(status, body)`, `rateLimit(request, name, seconds)`, `randomId(length)` (`a-z0-9`), `hashPin(salt, pin)` and `whoAmI(request)`.
- `api/me.js`: profiles and sessions.
- `api/party.js`: parties, replies and co-hosts.
- `online.js` (browser): `window.Online`.
All endpoints are `POST` with JSON `{ action, … }`. The session code goes in the header `Authorization: Bearer <session>`.

## Keys in Redis
| Key | Type | Holds | Expires |
|---|---|---|---|
| `nick:<nickname in lower case>` | string | uid | 60 days after the last sign-in |
| `user:<uid>` | hash | `nick`, `avatar`, `salt`, `pin`, `created` | 60 days after the last sign-in |
| `session:<code>` | string | uid | 30 days |
| `fail:<nickname in lower case>` | number | wrong PIN count | 15 minutes |
| `user:<uid>:parties` | hash | party id → `host`, `cohost` or `guest` | 60 days after the last sign-in |
| `party:<id>` | string | party JSON | the party's end |
| `party:<id>:host` | string | the host's uid | the party's end |
| `party:<id>:cohosts` | set | co-host uids | the party's end |
| `party:<id>:replies` | hash | uid → reply JSON | the party's end |
- uid: 8 random `a-z0-9` characters. Session code: 32 random `a-z0-9` characters.
- The party's end (`EXAT`): the party date + `deleteDaysAfter` days, at most 60 days from now. Set it on every `party:<id>…` key.

## PIN
- `pin` is 4 digits (`/^\d{4}$/`). Store only `hashPin(salt, pin)`: SHA-256 of `salt + ":" + pin` with `crypto.subtle.digest`, as hex. `salt`: 16 random characters per user.
- Never store, log or return the PIN or the hash.
- Wrong nickname and wrong PIN give the same answer: 401 "Wrong nickname or PIN".
- After 5 wrong tries for a nickname (`INCR fail:<nick>`, `EXPIRE … 900` on the first), answer 429 "Too many tries. Wait 15 minutes."

## `api/me.js`
- `signup { nick, avatar, pin }` → nickname 3 to 20 characters matching `/^[\p{L}\p{N}._-]+$/u`; avatar from the `AVATARS` list; pin 4 digits. `SET nick:<lower> <uid> NX EX 5184000`; null → 409 "This nickname is taken". Then `HSET user:<uid> …`, `EXPIRE` 60 days, make a session. Answer `{ ok, session, me: { uid, nick, avatar } }`.
- `login { nick, pin }` → check the lock, find the uid, compare the hash. Good: `DEL fail:<nick>`, refresh the 60-day expiry of `nick:`, `user:` and `user:<uid>:parties`, make a session.
- `me` (session) → `{ ok, me }`, and refresh the 60-day expiry. Bad session → 401.
- `logout` (session) → `DEL session:<code>`.
- `delete-me { pin }` (session) → check the PIN. Delete the parties this user hosts (all their `party:<id>…` keys), then `nick:`, `user:`, `user:<uid>:parties` and the session. Answers given at other parties stay until those parties end; say this on screen.
- Rate limit: `rl:me:<ip>` 2 seconds.

## `api/party.js`
- "Role" of a signed-in user for a party: `host` if `party:<id>:host` is their uid, `cohost` if they are in `party:<id>:cohosts`, else `guest`.
- `create { party }` (session) → check the party fields. `SET party:<id> <json> NX EXAT <end>`; null → 409 (the browser makes a new id and tries again). Set `party:<id>:host`. `HSET user:<uid>:parties <id> host`.
- `get { id }` (no session needed) → `{ ok, party, host: { nick, avatar } }`. With a session, also `role` and `myReply`. Missing → 404 "This party is over or was deleted".
- `update { id, party }` (host or co-host) → check the fields, `SET party:<id>`, then `EXPIREAT` every key of the party with the new end.
- `reply { id, reply }` (session) → the party must exist. A new guest when `HLEN` is `maxGuests` → 409. Store the checked reply with the user's `nick` and `avatar` from their profile (never from the browser). `HSET party:<id>:replies <uid> <json>`, `EXPIREAT`, and `HSETNX user:<uid>:parties <id> guest`.
- `mine` (session) → all parties in `user:<uid>:parties`, with their role, the party details and the user's own reply. Remove ids whose party is gone (`HDEL`).
- `list { id }` (host or co-host) → `{ ok, role, replies: [...], cohosts: [{ nick, avatar }] }`.
- `cohost-add { id, nick }` (host) → find the uid by nickname (404 "No one has this nickname"). Not the host. At most `maxCohosts`. `SADD party:<id>:cohosts <uid>`, `EXPIREAT`, `HSET user:<cuid>:parties <id> cohost`.
- `cohost-remove { id, nick }` (host) → `SREM`, and `HDEL user:<cuid>:parties <id>`.
- `remove-reply { id, nick }` (host) → `HDEL party:<id>:replies <uid>`.
- `delete { id }` (host) → `DEL` every key of the party, and `HDEL` it from the host's list.
- Wrong role → 403. Rate limit: `rl:party:<ip>` 1 second.

## Checks
- Party: `id` `/^[a-z0-9]{8}$/`; `title` 1 to `titleMax`, `place` up to `placeMax`, `message` up to `messageMax` characters; `date` `YYYY-MM-DD` from today to 400 days ahead; `start` and `end` `HH:MM`; `scene`, `character` and `palette` `/^[a-z0-9-]{1,20}$/`; `ask` with 3 booleans; `contact` 60 characters or fewer. `host` is always the host's own nickname from the profile.
- Reply: `answer` yes, maybe or no; `adults` and `kids` 0 to `maxPeople`; `food` ids from `FOOD_OPTIONS`; `foodOther` and `petNote` 60 characters or fewer; `pet` from `PET_OPTIONS`; `note` up to `noteMax`.
- The server keeps its own copies of the `AVATARS`, `FOOD_OPTIONS` and `PET_OPTIONS` ids.

## Browser: `online.js`
- Defines `window.Online` with: `signup`, `login`, `me`, `logout`, `deleteMe`, `createParty`, `getParty`, `updateParty`, `reply`, `mine`, `list`, `addCohost`, `removeCohost`, `removeReply`, `deleteParty`.
- Keeps the session in `localStorage` key `game.session`, and sends it in the `Authorization` header. A 401 clears the session and opens "Who are you?".
- 5-second timeout. On failure or on `file://`: "Online parts work on your live site". The local version keeps working.
- Load `online.js` just before `game.js`.

## Screens after Lab 5
- **Who are you?** has 2 tabs. "New here": nickname, avatar, PIN twice, "Do not use your bank PIN", and "Hosts of parties you answer see your nickname. Your profile is deleted after 60 days without use." "I have a nickname": nickname and PIN.
- **Profile chip**: avatar and nickname. Its menu: Sign out, Delete my profile (asks for the PIN, then a second tap).
- **Calendar**: parties from `mine`, with their role badge. Parties made on this device before Lab 5 show "Put online", which calls `createParty`.
- **Party page**: opens `#e=<id>` and `#p=` links. Not signed in: the reply starts with "Who are you?". The nickname replaces the name question. After a good answer: "The hosts have your answer". The party is now on the guest's calendar.
- **Host view**: loads `list`, with a Refresh button. "Edit party" (host and co-hosts). The host also gets: a Co-hosts box (a nickname field, "Add co-host", and the co-hosts with Remove), Remove on each reply (second tap), and "Delete party" (second tap).
- After adding a co-host, offer the share buttons with "I added you as co-host of [title]. Open: [link]".

## Email to me (card 5.8, optional)
- Env variables `RESEND_API_KEY` and `NOTIFY_EMAIL` (the email of the participant's own Resend account). If one is missing, skip it.
- After a reply is stored: `POST https://api.resend.com/emails` with `Authorization: Bearer <key>` and `{ from: "Party planner <onboarding@resend.dev>", to: [NOTIFY_EMAIL], subject, text }`. Timeout 3 seconds. If it fails, the reply is still saved.
- The email has the nickname, the answer and the party title. No food, allergy or pet data. Free Resend accounts only email their own address.
