# Party planner prompt cards

Plan your Christmas parties on a December calendar. Send a cute postcard invitation with a link, let guests answer (are they coming, food and allergies, kids, pets), and see every answer with your co-hosts.

How to use a card, the helper commands and Labs 0, 1 and 4 are in `PROMPTS.md` in the main folder.
Difficulty: 🟢 easy, 🟡 medium, 🔴 hard.

## Lab 2: Plan your app (Plan mode)
Type `/mode` and choose **Plan**. Plan mode writes plans. It does not touch code.

### 2.1 Your party card (fill in every [bracket])
```
Help me plan my Christmas party app.
Project: Party planner. Rules: @projects/party-planner/RULES.md
App name: [Julebordet]
My first party: [Grandma's Christmas lunch], on [19 December], [13:00 to 17:00], at [Grandma's house, Bærum]
Scene: [snowy village at night]          ideas: cosy fireplace, winter forest, Christmas market
Character on the card: [a snowman with a red scarf]   ideas: reindeer, gingerbread person, nisse, fox in a hat
Colours: [classic red and green]   ideas: Nordic blue and white, candy pink, gold on dark green
Questions for my guests: [food and allergies, kids, pets]
Guests can send their answer to: [my phone +47 900 00 000 / my email / nobody]
Write the plan in specs/plan.md. Follow "The plan" in AGENTS.md and the spec tasks in the project rules. Do not write code.
Done when: I can open specs/plan.md and see my choices and 4 tasks.
```

Open `specs/plan.md` and read it. This is your plan. Edit it yourself, or ask Bob:

### 2.2 Change your plan (optional)
```
Change my plan: [do not ask about kids / add a dress code / use a fox instead of a snowman]. Only edit specs/plan.md.
```

## Lab 3: Build it, step by step (Agent mode)
Type `/clear`, then `/mode` and choose **Agent**. Now Bob can create files. You approve each change.
After each card, test it, then type `/save`.

### 3.1 Me and the card maker
```
Let's build the start of my app (task 1 in @specs/plan.md).
1. On the first visit, ask "Who are you?": a nickname and an avatar to pick. Save it on this device and show it as a small chip at the top.
2. Show my app name and a big "Plan a party" button.
3. The button opens a form: party name, date, start and end time, place, a short message, my phone or email for answers (optional, with "Guests can see this"), the questions to ask, and choices for scene, character and colours.
4. Next to the form (under it on a phone), show the invitation card. It updates while I type: my illustration at the top, then the party name, the date written out (for example "Saturday 19 December"), the time, the place and "From [my nickname]".
Done when: I double-click index.html, pick a nickname, fill in the form, and the card changes with every choice, sharp on my laptop and on my phone.
```

### 3.2 The postcard
```
Let me send my card as a postcard (task 2). Follow @projects/party-planner/SHARING.md.
Add a "Create invitation" button under the form. It saves the party in My parties and opens a share screen with:
- my card, big, and "Share postcard" (on a phone: the picture plus the invite text with the link; on a laptop: download the picture and copy the text)
- WhatsApp, SMS and Email buttons, and Copy link
- "Open the party page", so I can see what my guests see
Done when: I create a party, Share postcard sends the picture and the link on my phone, and the WhatsApp, SMS and email buttons open with the text and the link.
```

### 3.3 The party page
```
Let guests answer (task 3). Use @projects/party-planner/SHARING.md for "Add to calendar" and "Send my answer".
When someone opens the party link, show the card and a "Reply" button. If they have no nickname yet, ask "Who are you?" first.
Then ask one question per step, with big buttons and a Back button, following "Replies" in the project rules: can you come, how many people, food, pets, a note.
Show the privacy line from the project rules under the steps. End with a thank-you screen with "Add to calendar", "Change my answer", and "Send my answer to [host]" if the host added a phone or email.
For now, save the answer on this device.
Done when: I open my party link in a new tab, answer all steps, the .ics file opens in my calendar at the right time, and my answer is still there after a reload.
```

### 3.4 Calendar and host view
```
Let me plan and see who comes (task 4).
1. Make the start screen a December calendar: my parties on their days with a 🎄 host badge, a small mark on 24 December, and a "My parties" list under it on a phone. Tap an empty day to plan a party on that date. Tap a party to open its host view.
2. The host view shows totals (yes, maybe, no, adults, kids, dogs, other pets), a food summary, the list of replies, and a "Show demo guests" switch, following "Host view" in the project rules.
Done when: my party shows on the right day, tapping an empty day opens the form with that date, and my test answer from card 3.3 shows in the host view.
```

You have a real app now. Type `/save`.

Your guests can already answer: they press "Send my answer" and you get a message. Lab 5 makes it all online: nicknames that work on every device, answers in your host view, and co-hosts.

Next, go to Lab 4 in `PROMPTS.md` in the main folder to put your app online. Then come back here for Lab 5.

## Lab 5: Everyone online (Agent mode)
After this lab, everyone has a nickname and a PIN that work on every device. Guests answer from their own phones, parties show on everyone's calendar, and you can add co-hosts.
This lab has more cards than the others. Do them in order, and type `/clear` before each one.

### 5.1 Connect a database (in the browser, about 5 min, no prompt)
Follow the database task in your lab in the Applied Academy course. At the end, your Vercel project has `KV_REST_API_URL` and `KV_REST_API_TOKEN`.

### 5.2 Profiles server 🟡
```
Online step 1 of 6: profiles on the server.
Create api/_db.js and api/me.js. Follow @rules/storage.md and the parts "Identity", "Files", "Keys in Redis", "PIN" and "api/me.js" in @projects/party-planner/ONLINE.md.
Do not read or change game.js, index.html or styles.css.
Done when: node --check passes on both files, and me.js handles signup, login, me, logout and delete-me with all the checks and the 5-tries lock.
```

### 5.3 Parties server 🟡
```
Online step 2 of 6: parties on the server.
Create api/party.js. It uses api/_db.js. Follow "api/party.js" and "Checks" in @projects/party-planner/ONLINE.md.
Do not read or change game.js, index.html or styles.css.
Done when: node --check api/party.js passes, and it handles create, get, update, reply, mine, list, cohost-add, cohost-remove, remove-reply and delete, each with the right role.
```

### 5.4 Browser code 🟢
```
Online step 3 of 6: the browser code.
Create online.js. Follow "Browser: online.js" in @projects/party-planner/ONLINE.md. Load it in index.html just before game.js.
Do not read or change game.js.
Done when: node --check online.js passes, and the app still works when I double-click index.html.
```

### 5.5 Nickname and PIN 🟡
```
Online step 4 of 6: nickname and PIN.
In game.js, search for "Who are you?" and the profile chip. Do not read the whole file.
Change them as in "Screens after Lab 5" in @projects/party-planner/ONLINE.md: the 2 tabs (New here, I have a nickname), the PIN, the profile chip menu with Sign out and Delete my profile.
If online does not work, keep the local nickname as before.
Done when: node --check game.js passes, and the app still works as before when I double-click index.html.
```

### 5.6 Parties online 🟡
```
Online step 5 of 6: parties online.
In game.js, search for "Create invitation", the calendar and the party page. Do not read the whole file. Follow "Screens after Lab 5" in @projects/party-planner/ONLINE.md:
1. Create invitation calls window.Online?.createParty. The party link becomes #e=<id>.
2. The calendar loads my parties with window.Online?.mine, with role badges. Old local parties get "Put online".
3. The party page opens #e=<id> links with getParty, and sends answers with reply. After a good answer, show "The hosts have your answer".
Done when: node --check game.js passes, and the app still works when I double-click index.html.
```

Type `/ship`, wait 1 minute, and open your live URL. Make a profile, create a party, and send the postcard to the person next to you. They make their own profile and answer. Your party must show on their calendar as ✉️.

### 5.7 Host view and co-hosts 🟡
```
Online step 6 of 6: the host view and co-hosts.
In game.js, search for the host view. Do not read the whole file. Follow "Screens after Lab 5" in @projects/party-planner/ONLINE.md:
1. Load the answers with window.Online?.list, with a Refresh button.
2. "Edit party" for the host and co-hosts.
3. For the host only: the Co-hosts box (add by nickname, remove), Remove on each reply, and "Delete party", each with a second tap.
Done when: node --check game.js passes, and the app still works when I double-click index.html.
```

Type `/ship`. Add the person next to you as a co-host with their nickname. The party must show on their calendar with 🤝, and they must see all answers. Remove them: the host view must close for them.

### 5.8 Email me when someone answers 🟡 (optional)
This sends an email to you only, also for parties that friends make with your app. Co-hosts see the answers in the host view.
First, set up email. Never paste the key into Bob.
1. Sign up at [resend.com](https://resend.com) with the email where you want the messages.
2. Click **API Keys** → **Create API Key**, with **Sending access**. Copy the key.
3. In Vercel, open your project → **Settings** → **Environment Variables**. Add `RESEND_API_KEY` (the key) and `NOTIFY_EMAIL` (your Resend email).
```
In api/party.js, after a reply is stored, send me an email. Follow "Email to me" in @projects/party-planner/ONLINE.md.
Subject: "🎄 [nickname] said [yes/maybe/no] to [party title]". Do not put food, allergy or pet data in the email.
Done when: node --check api/party.js passes, and a reply still works when the email variables are missing.
```
Type `/ship`, then answer your own party. The email comes from `onboarding@resend.dev`. Look in your spam folder too.

## Lab 6: Make it yours (optional, pick any)
Use one card at a time: `/clear`, the card, test, then `/ship`.

### 6.1 Open the envelope 🟡
```
On the party page, show the card first inside a closed envelope with a wax seal and "Tap to open". When I tap, the flap opens and the card slides up (CSS animation, about 1 second). Skip the animation if the user prefers reduced motion.
Done when: the party link shows the envelope, and tapping it opens the card.
```

### 6.2 QR code on the postcard 🟡 (after Lab 5)
```
Add a QR code to the bottom corner of the postcard picture, with the short party link (#e=<id>), so that people can scan a printed or forwarded postcard. Use a small QR library from a CDN, following "Other libraries" in @rules/libraries.md. If the library does not load, make the postcard without the QR code.
Done when: I scan the QR code on the postcard with my phone, and it opens the party page.
```

### 6.3 Potluck: who brings what 🟡
```
Let me add a potluck list to a party (for example dessert, salad, drinks, gløgg). On the party page, add a step where the guest picks one thing to bring, or "Nothing". Show who brings what in the host view.
If my app is online (Lab 5), add the new field and its check to api/party.js too.
Done when: a guest can pick a dish, and the host view shows who brings what.
```

### 6.4 Countdown 🟢
```
Show "12 days to go!" (or "Today!") on the party page and in the host view, and a small countdown on each party in the calendar. Do not change the card picture.
Done when: the countdown shows the right number of days, and "Today!" on the party date.
```

### 6.5 More characters and scenes 🟢
```
Add 2 new characters to CHARACTERS ([a penguin in a bobble hat], [a cat in a gift box]) and 1 new scene to SCENES ([a mountain cabin with northern lights]), drawn with SVG shapes in the same style.
If my app is online (Lab 5), nothing else changes: the server only checks the id format.
Done when: the new choices show in the form and draw on the card.
```

### 6.6 Food plan for the host 🟢
```
In the host view, add a "Food plan" box: the number of people who said yes, the food needs grouped (for example "Make 3 plates vegetarian. No nuts in any dish."), and a Print button that prints only this box and the guest list.
Done when: the food plan matches the replies, and the print view shows only the plan and the list.
```

### 6.7 Reminder in the calendar file 🟢
```
Add a reminder to the .ics file: an alarm 1 day before the party with the text "[party name] tomorrow!". Follow @projects/party-planner/SHARING.md.
Done when: I add the party to my calendar and the event has a reminder 1 day before.
```

### 6.8 Dress code 🟢
```
Add an optional dress code to the party (for example "Christmas jumper", "Red and gold", "Pyjamas"). Show it on the card as a small badge, and in the invite text.
If my app is online (Lab 5), add the field and its check to api/party.js too.
Done when: the badge shows on the card only when I choose a dress code.
```

### 6.9 My whole December 🟢
```
On the calendar, add a "Share my December" button: a picture of my calendar month with my parties (titles and badges only, no answers), made with a canvas like the postcard, shared or downloaded the same way.
Done when: the picture shows my December with my parties, and no private answers.
```

## Lab 7: Make it beautiful (optional, uses libraries)
These cards use the tested libraries in `rules/libraries.md`. The app still works if a library does not load.

### 7.1 Festive fonts 🟢
```
Use the Bunny Fonts link from @rules/libraries.md: "Mountains of Christmas" for the party name on the card and the app title, "Fredoka" for everything else. Keep system-ui as a fallback. The postcard picture keeps system fonts.
Done when: the card title looks festive, and the rest is easy to read.
```

### 7.2 Smooth steps 🟢
```
Add GSAP from @rules/libraries.md. The reply steps slide in from the right, one at a time, calendar chips pop in when the month loads, and the card does a small bounce when it opens. Check that gsap exists before using it.
Done when: the steps slide, and the app works the same if GSAP does not load.
```

### 7.3 Confetti for "Yes!" 🟢
```
Add canvas-confetti from @rules/libraries.md. Fire confetti in the party colours when a guest answers Yes. Use disableForReducedMotion.
Done when: Yes fires confetti, and the app works the same if the library does not load.
```

## Lab 8: Christmas extras (optional, pick any)

### 8.1 A jingle when the card opens 🟢
```
Add sound, following @rules/sound-and-music.md: a short sleigh-bell jingle when the guest opens the card, and a soft "ding" on Yes. Add a 🔊/🔇 button that remembers the choice.
Done when: I hear the jingle after I tap the card, and mute still works after a reload.
```

### 8.2 Norsk / English 🟢
```
Add a language switch: a TEXT_NO object with Norwegian text and a 🇳🇴/🇬🇧 button. Save the language in the party, so that guests see the party page in the host's language. Dates must follow the language ("lørdag 19. desember").
Done when: all text and dates change language, and the party page uses the party's language.
```

### 8.3 Your own idea
```
Add [your idea]. It should work like this: [how]. Keep the app working as before.
Done when: [how you will check it].
```

## When something goes wrong
See the end of `PROMPTS.md` in the main folder, or type `/stuck`.
