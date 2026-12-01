# Project rules: Gingerbread village
A cosy builder. The player decorates a gingerbread house with sweets and icing, gives it a name, and later sends it to an online village where friends and family add their houses too. No score, no timer, no way to lose.
These rules add to `AGENTS.md`. The online village (Lab 5) follows `projects/gingerbread-village/VILLAGE.md`.

## Files
- `index.html`: the screens, the `<svg id="scene">` and the script tags.
- `styles.css`: layout for phone and laptop, tray, buttons, ribbon.
- `game.js`: `CONFIG`, `TEXT`, the data tables, then the builder code.
- Later: `village.js` and `api/village.js` (Lab 5).

## Screens and flow
1. **Start screen**: game name, the background mood, a big "Start decorating" button, and later "🏘️ Visit the village".
2. **Builder**: the scene with the house, the tray with decorations, and the tools (undo, clear, colours, name, Finished!).
3. **Finished!**: the house big, its name on a ribbon under it, "Keep decorating", and later "Send to the village".
- The house is saved after every change, so a reload brings the player back to the same house.

## The scene (SVG)
- One `<svg id="scene" viewBox="0 0 400 400">` that scales with CSS (`width: 100%`, `max-height` so it fits the screen). Saved data uses viewBox units, never screen pixels.
- Layers, back to front: background, plate or table shadow, house walls, roof, roof icing, windows and door, placed pieces.
- The house is drawn from shapes and paths in the house style: walls, a roof with a thick wavy icing edge (round-capped stroke), and a plate under it.
- Each decoration is an SVG `<symbol id="deco-<type>" viewBox="0 0 40 40">` in `<defs>`, drawn with paths and shapes. A placed piece is a `<use href="#deco-<type>">` with `x`, `y`, width and height from `pieceSize × scale`, and a `transform` for rotation around its centre.
- The tray buttons show the same symbols, so the tray and the house always match.
- No image files and no emoji as decorations.

## Placing pieces
- Tap to place: tap a tray item (it gets a highlight ring), then tap the scene. The piece appears where the finger or mouse is.
- Convert the pointer to viewBox units with `pt = svg.createSVGPoint()`, `pt.x = e.clientX`, `pt.y = e.clientY`, `pt.matrixTransform(svg.getScreenCTM().inverse())`.
- No drag and drop for placing: it is hard on phones.
- `touch-action: manipulation` on the scene, so a tap does not zoom.
- Undo removes the last piece. Clear needs a second tap within 3 seconds ("Tap again to clear"). A counter shows "12 pieces".
- At `CONFIG.maxPieces`, show a friendly message and place nothing more.

## The design object
- One `design` object holds everything: `{ name, style, houseColour, icing, night, pieces: [{ type, x, y, scale, rotate, colour }] }`.
- Every change updates `design` first, then draws the scene again from `design`. Never keep the state only in the SVG.
- Save `design` to `localStorage` key `game.house` after every change, and load it on start. If the saved data is broken, start a new house.

## The drawing function
- Name it `drawHouse(svg, design)`. It draws a full house into any SVG element, at any size, from `design` alone.
- If other code needs it, set `window.renderHouse = (svg, d) => drawHouse(svg, d)`.
- Never name the inner function `renderHouse`: in a classic script, a function declaration is also `window.renderHouse`, so the wrapper then calls itself forever and the page freezes.

## Data tables (top of `game.js`)
- `DECORATIONS`: `{ type, label, colourable: true|false }`, 5 to 8 rows from the human's choices (for example candy cane, gumdrop, peppermint, icing heart, star, window, door, snowflake).
- `ICING`: the icing colours as `{ name, hex }`.
- `HOUSE_COLOURS`: light, classic and dark gingerbread.
- `CONFIG` and `TEXT`.

## Layout and look: make it CUTE
The whole game must look like a cosy, cute storybook ("kawaii"). Ugly or flat is a bug. Follow these rules:
- **Shapes:** everything is round and soft. No sharp corners: walls with `rx` 14 or more, a roof with a soft curve, round windows and an arched door. Slightly chunky, toy-like proportions: a big roof, a short, wide house.
- **Outlines:** every shape has a darker outline of the same colour (2.5 to 3 units, `stroke-linejoin: round`), never black.
- **Shading:** soft depth on every part: a linear gradient (lighter top, darker bottom), a white shine spot on round sweets (a small ellipse, 50 % opacity), and a soft shadow under the house and under each piece (a blurred ellipse, 15 to 20 % opacity, or an SVG `feDropShadow`).
- **Icing:** thick, puffy and wavy, with round drips hanging down along the roof edge (circles of different sizes on the stroke). Icing has a soft shadow below it.
- **Face:** the house has a cute face: 2 round windows as eyes with a small white shine dot, rosy pink cheeks (pink ellipses, 40 % opacity) and a small smile above the door. The face can be turned off later.
- **Details:** sprinkles on the plate (tiny rounded rectangles in pastel colours, rotated), a gingerbread texture of small darker dots on the walls, a snowy roof top.
- **Colours:** warm pastels. Gingerbread `#E3A66B`, `#C98345`, outline `#8B5A2B`. Icing `#FFFDF8` (white), `#FFB3CF` (pink), `#B8F0D8` (mint), `#FFD966` (gold). Candy red `#FF6B6B`, candy green `#5DCB8A`. Never pure black or harsh, bright colours.
- **Background:** a soft, warm scene for the chosen mood: a gradient sky, round bokeh lights (big blurred circles at low opacity), gently falling snowflakes, and a round plate or a cloth with a pattern under the house.
- **Decorations:** each symbol is chunky and toy-like with the same outline, gradient and shine: candy canes with round ends, round gumdrops with sugar dots, peppermints with a swirl, puffy hearts, stars with round points.
- **Motion:** a small "pop" (scale 0.6 → 1.1 → 1, 250 ms) when a piece is placed, and a gentle wobble on the selected tray item. Turn off for `prefers-reduced-motion`.
- **Screens and buttons:** rounded pill buttons (radius 999 px) in candy colours with a soft shadow, a round, friendly font (`"Fredoka", "Nunito", system-ui`), a cream panel colour (`#FFF6EC`) and brown text (`#5A3825`).
- **Layout:** phone (portrait): the scene on top, the tray in one row at the bottom that scrolls sideways, tools above the tray. Laptop: the tray on the left as a column, the scene in the middle, tools on the right or below. Buttons at least 48 px, tray items at least 56 px.
- **Name ribbon:** a curved, puffy banner in candy red with a darker outline, the name in big, friendly white letters (`textContent`).

## Default CONFIG
```js
const CONFIG = { maxPieces: 80, pieceSize: 40, minScale: 0.6, maxScale: 2.0, nameMax: 20 };
```

## Spec tasks
1. **Scene:** the files, the background mood, the start screen, and a bare house in the human's house style in the middle, on a plate, with white icing on the roof edge.
2. **Decorate:** the tray with the decorations as SVG symbols, tap to place, undo, clear with a second tap, the piece counter.
3. **Icing and colours:** icing colour buttons (roof icing and colourable pieces), and 3 house colours.
4. **Name and save:** the name field (max 20 letters), save after every change, the Finished! view with the ribbon.

## Mistakes to avoid
- Saving screen pixels: always save viewBox units.
- Keeping state only in the SVG: update `design`, then draw.
- `window.renderHouse` calling itself (see "The drawing function").
- Pieces that jump on phones: use `getScreenCTM()`, not `offsetX`.
- A flat, plain house: follow every point in "Layout and look: make it CUTE".

"My choices" lists: game name, house name, house style, decorations (5 to 8), icing colours, background mood.
