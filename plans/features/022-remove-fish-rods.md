# FEAT-022 — Remove dark rod-like fish fins

Status: Completed

## Request

Remove the unexplained black rods visible on the fish and keep the fins compact and natural.

## Plan

- Replace edge-on triangular pectoral meshes with rounded body-colored fin pieces.
- Preserve the dorsal fin, forked tail, eyes, and all fish gameplay behavior.
- Run syntax, unit, build, and browser smoke checks before publishing.

## Implementation

- Removed the shared triangular pectoral fin geometry that produced long dark rods in perspective.
- Added compact body-colored fin pieces attached close to each fish body; dorsal and forked tail geometry remain in place.

## Validation

`npm run check`, `npm test` (20 tests), `npm run build`, and `npm run test:browser` (five suites) pass.
