# FEAT-029 — Make seal eyes visible

Status: Completed

## Request

Make the new seal eyes visible in the underwater view.

## Plan

- Move the eyes forward onto the head surface and add small white catchlights.
- Preserve seal behavior and existing model proportions.
- Run syntax, unit, build, and browser smoke checks before publishing.

## Implementation

- Positioned paired seal eyes at the front surface of the head and added small white catchlights.
- Kept seal proportions, flippers, spots, habitat, discovery, collision, threat and rescue behavior unchanged.

## Validation

`npm run check`, `npm test` (20 tests), `npm run build`, and `npm run test:browser` (five suites) pass.
