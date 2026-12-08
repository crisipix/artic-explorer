# FEAT-018: Compact HUD and expandable bottom options

Status: Completed.

Request: add a button that removes the top and Antarctic information, collapsing the display to health, and allow the bottom options to be shown by pressing More options.

Approach: add a compact HUD toggle that hides expedition, field-note, and non-health tracker detail while retaining pause, region, and health access. Add a separate More options toggle for the footer action row. Keep the settings local to the current browser view and leave movement, fishing, saves, and mobile controls unchanged.

Implementation: added Compact HUD and More options controls. Compact HUD hides the expedition panel, field notes, and tracker detail while leaving health visible. More options reveals the footer row so sound, home, and fullscreen controls stay out of the way until requested. Mobile positioning keeps the new buttons clear of the joystick and action pad.

Validation: `npm run check`, `npm test` (20 passing), `npm run build`, and all five browser suites pass. Desktop and landscape/portrait mobile layouts were reviewed.
