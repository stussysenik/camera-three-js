# Viewer interface mock — 2026-11-29

Target: web app first, with the same DOM surface inside the Expo WebView. Light theme is the base.

Tokens: paper `#f5f5f3`, ink `#171719`, muted `#707075`, hairline `#dededc`, accent `#a88038`. Chrome type 10–12px, rows 24px, gutters 8px, radii 2px. The 60/30/10 split is product surface / controls / state.

Interaction breakdown:

- Canvas — orbit by drag, zoom by wheel, raycast pick on a tap with no drag
- Parts rail — five named parts, one focused at a time; `FOCUS` shows the held value
- Finish rail — `Obsidian` / `Platinum`, active value shown on the control
- Assembly — `EXPLODE` / `ASSEMBLE` toggle plus `RESET` returning to factory state
- Section rail — five numbered sections driven by the API catalog and page scroll
- Status — `LOADING n%`, `READY`, or `ERROR` with `RETRY`; a blank canvas is never a success state

Visual proof from the real surface: `live-web.png` (assembled), `exploded.png`, `platinum.png`, `focus-optic.png`. Browser console had no errors or warnings after the environment-map and favicon fixes.
