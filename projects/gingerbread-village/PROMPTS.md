# Gingerbread village prompt cards

Decorate your own gingerbread house, give it a name, and add it to an online village for friends and family.

How to use a card, the helper commands and Labs 0, 1 and 4 are in `PROMPTS.md` in the main folder.
Difficulty: 🟢 easy, 🟡 medium, 🔴 hard.

## Lab 2: Design your house (Plan mode)
Type `/mode` and choose **Plan**. Plan mode writes plans. It does not touch code.

### 2.1 Your house card (fill in every [bracket])
```
Help me design my Christmas game.
Project: Gingerbread village. Rules: @projects/gingerbread-village/RULES.md
Game name: [Pepperkakebyen]
My first house will be called: [Villa Krokan]
House style: [cosy cottage]          ideas: tall Bergen house, little church, log cabin
Decorations in my tray (5 to 8): [candy cane, gumdrop, peppermint, icing heart, star, window, door, snowflake]
Icing colours: [white, pink, mint, gold]
Background mood: [warm kitchen table on a winter evening]   ideas: snowy night, Christmas market, pink dream
Write the plan in specs/plan.md. Follow "The plan" in AGENTS.md and the spec tasks in the project rules. Do not write code.
Done when: I can open specs/plan.md and see my choices and 4 tasks.
```

Open `specs/plan.md` and read it. This is your plan. Edit it yourself, or ask Bob:

### 2.2 Change your plan (optional)
```
Change my plan: [add a tall Bergen house style / use only pink and white icing / add a gingerbread man decoration]. Only edit specs/plan.md.
```

## Lab 3: Build it, piece by piece (Agent mode)
Type `/clear`, then `/mode` and choose **Agent**. Now Bob can create files. You approve each change.
After each card, test it, then type `/save`.

### 3.1 Build the scene
```
Let's build the scene for my game (task 1 in @specs/plan.md).
Show my background mood, a start screen with my game name and a big "Start decorating" button.
When I press it, show a bare gingerbread house in my house style in the middle of the screen, on a plate, with puffy white icing on the roof edges. Make it really cute: follow "Layout and look: make it CUTE" in the project rules (round shapes, soft outlines and shading, a cute face, sprinkles, bokeh lights).
Done when: I double-click index.html, press the button, and see a cute, round house with a face and puffy icing, sharp on my laptop and on my phone.
```

### 3.2 Decorate
```
Let me decorate my house (task 2).
Add a tray with my decorations, drawn as SVG shapes. I tap a decoration to pick it, then tap the house to place it there.
Add Undo (removes the last piece), Clear (asks me to tap again first) and a counter like "12 pieces".
Done when: I can place every decoration where I tap, undo the last one, and clear the house.
```

### 3.3 Icing and colours
```
Add colours (task 3).
Add icing colour buttons with my icing colours. The chosen colour changes the icing on the roof edges and the colour of new icing hearts.
Add 3 house colours: light, classic and dark gingerbread.
Done when: changing the icing colour changes the roof icing, and changing the house colour changes the walls and the roof.
```

### 3.4 Name and save
```
Let me finish my house (task 4).
Add a name field for my house (max 20 letters) and a "Finished!" button. It shows my house big, with its name on a ribbon under it, and a "Keep decorating" button.
Save my house on this device after every change, so that it is still there after a reload.
Done when: I name my house, press Finished!, reload the page, and my house and its name are still there.
```

You have a real game now. Type `/save`.

Next, go to Lab 4 in `PROMPTS.md` in the main folder to put your game online. Then come back here for Lab 5.

## Lab 5: The online village (Agent mode)
Everyone who opens your live game can add a house to your village. No sign-up.
First, connect a database: follow the database task in your lab in the Applied Academy course.
Build the village in 3 small steps. Type `/clear` before each one.

### 5.1 Village server 🟢
```
Village step 1 of 3: the server.
Create api/village.js. Follow @projects/gingerbread-village/VILLAGE.md and @rules/storage.md.
Do not read or change game.js, index.html or styles.css.
Done when: node --check api/village.js passes, and the file has GET (the newest houses) and POST (add a house with all the checks).
```

### 5.2 Village screens 🟡
```
Village step 2 of 3: the screens.
Create village.js, following @projects/gingerbread-village/VILLAGE.md. It defines window.Village with:
- send(design): sends my house, then shows "Your house is in the village!".
- show(): opens a village page with all houses in a snowy street, each drawn small with its name under it.
Add a "🏘️ Visit the village" button on the start screen. Read index.html to find it. Add the styles to styles.css. Load village.js just before game.js.
If the village cannot load, show "The village works on your live site". Never block the builder.
Do not read or change game.js.
Done when: node --check village.js passes, and when I double-click index.html the village button shows the friendly message.
```

### 5.3 Connect it to the game 🟢
```
Village step 3 of 3: connect it to the game.
In game.js, search for the Finished! view and for the render function. Do not read the whole file.
1. Make the drawing code able to draw a design into any SVG element, at any size, so village.js can reuse it. Follow the drawHouse rule in @projects/gingerbread-village/RULES.md.
2. On the Finished! view, add a "Send to the village" button that calls window.Village?.send(design).
Done when: node --check game.js passes, and the builder still works as before when I double-click index.html.
```

Then type `/ship`, wait 1 minute, open your live URL, and send a house. Ask someone next to you to send one too. Both houses must show in the village.

## Lab 6: Make it yours (optional, pick any)
Use one card at a time: `/clear`, the card, test, then `/ship`.

### 6.1 Night mode 🟢
```
Add a 🌙/☀️ button. Night mode makes the background a dark winter night with stars, makes every window decoration glow warm yellow, and adds a soft glow around the house. Save the choice in the design.
Done when: night mode changes the scene, the windows glow, and the choice stays after a reload.
```

### 6.2 String lights 🟢
```
Add a "String lights" decoration: a curved wire along the roof edge with 9 small bulbs in red, gold and green. The bulbs twinkle slowly (CSS animation). It is one piece per house; tapping it again removes it.
Done when: I can add and remove the lights, and the bulbs twinkle, brightest in night mode.
```

### 6.3 Move, resize and turn 🟡
```
Let me change a piece after I place it: tap a placed piece to select it (show a dashed ring), then use buttons to make it bigger or smaller (scale 0.6 to 2), turn it (15 degrees each tap), or delete it. Tap empty space to deselect.
Done when: I can select any piece, resize it, turn it, and delete it, and the changes stay after a reload.
```

### 6.4 More house styles 🟡
```
Add a house style choice on the start screen: cosy cottage, tall Bergen house (narrow and tall with a steep roof), and little church (with a tower). Save the style in the design. Draw each style in the same viewBox so that pieces stay in place.
Done when: I can switch between the 3 styles, and each one looks different.
```

### 6.5 Snow on the roof 🟢
```
Add a "Let it snow" toggle: gentle falling snow in front of the scene (CSS or SVG, max 40 flakes) and a thick white snow layer on top of the roof and the chimney.
Done when: snow falls, the roof has a snow layer, and turning it off removes both.
```

### 6.6 Christmas postcard 🟡
```
On the Finished! view, add a "Make a postcard" button. It draws my house, its name and "God jul fra [my house name]!" on a card with a festive border, and downloads it as a PNG (draw the SVG into a canvas first). Fonts must have a fallback.
Done when: I press the button, a PNG downloads, and it shows my house exactly as on screen.
```

### 6.7 Gingerbread people 🟢
```
Add 2 new decorations to DECORATIONS: a gingerbread man and a gingerbread woman, with icing eyes, smile and buttons in the current icing colour.
Done when: both show in the tray and I can place them like the other pieces.
```

## Lab 7: Make it beautiful (optional, uses libraries)
These cards use the tested libraries in `rules/libraries.md`. The game still works if a library does not load.

### 7.1 Festive fonts 🟢
```
Use the Bunny Fonts link from @rules/libraries.md: "Mountains of Christmas" for the game title and the house name ribbon, "Fredoka" for everything else. Keep system-ui as a fallback.
Done when: the title and ribbon look festive, and the rest is easy to read.
```

### 7.2 Pop and sparkle 🟢
```
Add GSAP from @rules/libraries.md. When I place a piece, it pops in with a small bounce. The tray slides in when the builder opens, and the Finished! view zooms in gently. Check that gsap exists before using it.
Done when: placing a piece bounces, and the game works the same if GSAP does not load.
```

### 7.3 Confetti for a finished house 🟢
```
Add canvas-confetti from @rules/libraries.md. Fire confetti in red, gold and white when I press Finished! and when my house arrives in the village. Use disableForReducedMotion.
Done when: Finished! fires confetti, and the game works the same if the library does not load.
```

## Lab 8: Christmas extras (optional, pick any)

### 8.1 Crunchy sounds 🟢
```
Add sound, following @rules/sound-and-music.md: a soft "pop" when I place a piece, a "crunch" when I undo, and a little bell melody on Finished!. Add a 🔊/🔇 button that remembers my choice.
Done when: I hear the sounds after I press Start decorating, and mute still works after a reload.
```

### 8.2 Norsk / English 🟢
```
Add a language switch: a TEXT_NO object with Norwegian text and a 🇳🇴/🇬🇧 button on the start screen. Remember the choice.
Done when: all text changes language, and the choice stays after a reload.
```

### 8.3 Your own idea
```
Add [your idea]. It should work like this: [how]. Keep the builder working as before.
Done when: [how you will check it].
```

## When something goes wrong
See the end of `PROMPTS.md` in the main folder, or type `/stuck`.
