# Project rules: Party planner
A Christmas party planner. Each person has a simple identity (a nickname and an avatar). The start screen is a December calendar with the parties the person hosts, co-hosts or is invited to. A host makes an illustrated invitation card, sends it as a postcard with a link, and guests answer on the party page: if they come, how many people, food and allergies, and pets. The host and co-hosts see all answers in the host view.
These rules add to `AGENTS.md`. Sharing (cards 3.2 and 3.3): `projects/party-planner/SHARING.md`. Online parts, PIN and co-hosts (Lab 5): `projects/party-planner/ONLINE.md`.

## Files
- `index.html`: the screens, the card `<svg>` and the script tags.
- `styles.css`: layout for phone and laptop, calendar grid, forms, steps, buttons.
- `game.js`: `CONFIG`, `TEXT`, the data tables, then the app code.
- Later (Lab 5): `online.js`, `api/_db.js`, `api/me.js`, `api/party.js`.

## Screens and flow
1. **Who are you?** (first visit only): a nickname and an avatar from `AVATARS`. Before Lab 5 it is saved on this device only. Lab 5 adds a 4-digit PIN, so the same identity works on every device.
2. **Calendar** (start screen): December as a month grid, with a profile chip (avatar and nickname) at the top and a "Plan a party" button.
3. **Card maker**: the party form and a live card.
4. **Share**: the postcard and the share buttons.
5. **Party page** (what guests see): the card and the reply steps.
6. **Host view**: totals, food summary and all replies.
- Show one screen at a time. Hide the others with a class (`hidden`).
- On load, read the link: a party link opens the party page; no link opens the calendar (or "Who are you?" on the first visit).

## Identity before Lab 5
- `game.me` in `localStorage`: `{ nick, avatar }`. Nickname: 3 to 20 letters, numbers, dots, dashes or underscores. Show: "Hosts of parties you answer see your nickname."
- Parties made on this device are saved in `game.parties` with `role: "host"`. The host view opens from the calendar, not from a link.
- A guest's own answer is saved in `game.replies.<partyId>`. Show "Preview: answers stay on this device".
- Lab 5 replaces this with online profiles. Keep the code for identity in a few small functions (`getMe`, `setMe`), so Lab 5 can swap them.

## The calendar
- A grid for December of the current year (Monday first), with the day numbers and a small 🎄 on 24 December.
- Each party shows on its day as a chip with the title and a role badge: 🎄 host, 🤝 co-host, ✉️ guest. The chip of a guest shows the guest's answer (✅ ❔ ❌).
- Tap a party: host or co-host → host view; guest → party page. Tap an empty day → card maker with that date.
- Phone: the grid fits the width; chips show the badge and a short title. Under the grid, a list "My parties" in date order.

## The party
- `party`: `{ id, title, host, contact, date, start, end, place, message, scene, character, palette, ask: { food, kids, pets } }`.
- `id`: 8 random `a-z0-9` characters from `crypto.getRandomValues`. `host` is the host's nickname. `date` is `YYYY-MM-DD`; `start` and `end` are `HH:MM`.
- `contact`: the host's phone (with country code) or email, optional, only for "Send my answer". Next to the field: "Guests can see this."
- `ask`: which questions guests get. All 3 are on by default.

## The card (SVG)
- One `<svg id="card" viewBox="0 0 400 560">` that scales with CSS. The same function draws the live card, the postcard and the party page card.
- Name the drawing function `drawCard(svg, party)`. If other code needs it, set `window.drawPartyCard = (svg, p) => drawCard(svg, p)`. Never give a `window` function the same name as the function it calls: in a classic script it then calls itself forever.
- Top 320 units: the illustration. Bottom: the title (big, made smaller to fit if it is long), the date written out ("Saturday 19 December"), the time, the place, and "From [host]". A frame in the palette colours around it.
- The illustration is drawn from SVG shapes and paths in a cute, rounded style: the scene from `SCENES` in the back, the character from `CHARACTERS` in front, small decorations (snowflakes, stars, lights). No image files, no emoji, no AI images.
- Card text is set with `textContent`.

## Replies
- A reply: `{ nick, avatar, answer: "yes"|"maybe"|"no", adults, kids, food: [], foodOther, pet, petNote, note }`.
- The party page asks one question per step, with big buttons and a Back button:
  1. Can you come? Yes / Maybe / No (No skips to the note).
  2. How many adults, and how many kids (kids only if `ask.kids`). Steppers, 0 to 10.
  3. Food (only if `ask.food`): buttons from `FOOD_OPTIONS`, several allowed, plus "Other" with a short text.
  4. Pets (only if `ask.pets`): buttons from `PET_OPTIONS`, plus a short note.
  5. A note for the hosts (optional).
- Then a thank-you screen ("See you there!", "Hope to see you next time!") with the buttons from `SHARING.md` and "Change my answer".
- When a guest opens the party again, show their answer and "Change my answer".

## Host view
- Totals at the top: ✅ yes, ❔ maybe, ❌ no, adults, kids, 🐕 dogs, other pets.
- A food summary for the people who said yes or maybe, for example "2 vegetarian, 1 nut allergy (kari.b), 1 other: no mushrooms".
- A list of replies: avatar, nickname, answer, people, food, pet, note.
- A "Show demo guests" switch adds `DEMO_REPLIES`, so the host can see a full party before anyone answers. Demo rows are marked "demo".

## Data tables (top of `game.js`)
- `SCENES`: `{ id, label }`, at least 3 (for example snowy village at night, cosy fireplace, winter forest, Christmas market).
- `CHARACTERS`: `{ id, label }`, at least 3 (for example snowman with a scarf, reindeer, gingerbread person, nisse, fox in a hat). Original characters only.
- `PALETTES`: `{ id, label, bg, accent, text }`, at least 3 (for example classic red and green, Nordic blue and white, candy pink, gold on dark green).
- `AVATARS`: 12 emoji for the profile chip (for example 🦊 🐧 ⛄ 🦌 🎅 🧝 🐻 🐱 🐶 🦉 🍪 🎄).
- `FOOD_OPTIONS`: `{ id, label }`: vegetarian, vegan, halal, gluten-free, lactose-free, nut allergy, fish or shellfish allergy, no pork, no alcohol.
- `PET_OPTIONS`: `{ id, label }`: no pet, dog, other.
- `DEMO_REPLIES`: 6 made-up replies with a mix of answers, food and pets.

## Privacy
- Ask guests only for a nickname. Never ask for email, phone, address, age, or the names of children. Food and pet questions are optional.
- Under the reply steps: "Only the hosts of this party see your answers. They are deleted 14 days after the party."
- Guests see only their own answer. All answers show only in the host view.
- Do not put food, allergy or pet data in a link, a share text or a notification. Only "Send my answer" (which the guest presses) may include it.

## Look and feel
- Warm and cute: rounded corners, soft shadows, big friendly buttons (at least 48 px), the palette colours of the party on the card and the party page.
- Phone first: one column, the form above the card. Laptop: the form next to the card.
- Dates and times in the user's language (`toLocaleDateString`).
- Respect `prefers-reduced-motion`.

## Default CONFIG
```js
const CONFIG = { maxGuests: 60, maxCohosts: 5, deleteDaysAfter: 14, nickMin: 3, nickMax: 20,
  titleMax: 30, placeMax: 40, messageMax: 140, noteMax: 120, maxPeople: 10 };
```

## Spec tasks
1. **Me and the card maker:** the files, "Who are you?" (nickname and avatar, saved on this device), the form, and the live card with the illustration (scene, character, palette).
2. **Postcard and share:** save the party in My parties, the party link, the postcard picture, Share postcard, WhatsApp, SMS, email and copy (follow `SHARING.md`).
3. **Party page:** the link opens the card and the reply steps, then the thank-you screen with "Add to calendar" and "Send my answer to [host]" (follow `SHARING.md`).
4. **Calendar and host view:** the December calendar start screen with my parties; the host view with totals, food summary, replies and the demo switch.

## Mistakes to avoid
- Storing the whole state only in the screen: keep `party`, `me` and replies in variables and `localStorage`, then draw.
- Dates that shift by a day: build dates from `YYYY-MM-DD` parts in local time, never with `new Date("2026-12-19")` alone.
- `window.drawPartyCard` calling itself (see "The card").
- Putting private answers in links or share texts.

"My choices" lists: app name, first party (title, date, time, place), scene, character, colours, questions to ask (food, kids, pets), contact for answers (phone, email or nobody).
