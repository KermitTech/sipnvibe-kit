# Rules: postcard, sharing and calendar (Party planner)
Read this only when a card asks for it (cards 3.2, 3.3 and some Lab 6 cards).

## The party link
- Before Lab 5: `#p=<data>`, where `<data>` is the party as base64url of UTF-8 JSON. Use `TextEncoder` and `TextDecoder`, so that æøå and emoji work. On load, decode it in try/catch; a broken link shows "This invitation link is broken. Ask the host for a new one."
- After Lab 5: `#e=<id>` (short). The party page loads the details from the server. Old `#p=` links still work.
- The link is `location.origin + location.pathname + '#…'`. On `file://`, show the link anyway, with "Links work on your live site".

## The invite text
"[host] invites you to [title] on [date written out] at [start]. Answer here: [link]"
Keep it under 300 characters. Never put answers, food or pet data in it.

## The postcard
- Draw the card SVG into a canvas at 2x size (800 × 1120): serialize the SVG, load it as an image (`data:image/svg+xml;charset=utf-8,…`), draw it, then `canvas.toBlob(…, "image/png")`.
- The postcard uses system fonts (web fonts do not load inside an SVG image).
- Under the card, on the postcard only: a strip with "Open the link to answer 💌".
- "Share postcard":
  - If `navigator.canShare && navigator.canShare({ files: [file] })`: `navigator.share({ files: [file], title, text })` with the invite text.
  - Otherwise: download the PNG (`party-<title>.png`) and copy the invite text, then show "Postcard saved. The invite text is copied: paste it with the picture."
- Some apps drop the text when they share a picture. Under the button: "Send the link too, if your app does not show it."

## Share buttons
All open the person's own app with the invite text. The person picks who gets it there.
- WhatsApp: `https://wa.me/?text=<text>`.
- SMS: `sms:?&body=<text>`.
- Email: `mailto:?subject=<title>&body=<text>`.
- Copy link: `navigator.clipboard.writeText`, then "Link copied!".
- Encode the text with `encodeURIComponent`. Open links with `location.href` (SMS, email) or a new tab (WhatsApp).

## Add to calendar
- An `.ics` file:
  - Lines end with CRLF (`\r\n`).
  - `BEGIN:VCALENDAR`, `VERSION:2.0`, `PRODID:-//Sip n Vibe//Party planner//EN`, then one `VEVENT` with `UID:<id>@sipnvibe`, `DTSTAMP` (UTC, with `Z`), `DTSTART` and `DTEND` in local time without `Z` (`20261219T180000`), `SUMMARY`, `LOCATION`, `DESCRIPTION` (the message and the party link).
  - Escape `\`, `;`, `,` and new lines in text.
  - Download it as `<title>.ics` with type `text/calendar`.
- A Google Calendar link: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=…&dates=<start>/<end>&details=…&location=…&ctz=<zone>`, with the zone from `Intl.DateTimeFormat().resolvedOptions().timeZone`.
- Show both for Yes and Maybe on the thank-you screen, and in the host view.

## Send my answer to [host]
- Only if `party.contact` is set. A phone (starts with `+` or a digit): WhatsApp `https://wa.me/<digits>?text=<line>` and SMS `sms:<phone>?&body=<line>`. An email: `mailto:<email>?subject=<title>&body=<line>`.
- The line: "[nick]: Yes! 2 adults, 1 kid. Vegetarian. Bringing the dog. Note: …". Only the parts the guest answered.
- Before Lab 5: always show it. After Lab 5: show it only if the online answer failed.
