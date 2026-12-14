# FEAT-021 — Fish silhouette refinement

Status: Completed

## Request

Use the supplied fish references to refine the procedural fish meshes so they read as fish rather than airplanes, while keeping eyes, fins, targeting, collection, respawn, mobile fishing, saves, and quality modes intact.

## Plan

- Replace oversized cone fins with compact swept triangular fins.
- Add a narrow tail stem and vertical forked caudal fin.
- Keep fish groups and gameplay lifecycle unchanged.
- Run syntax, unit, build, and browser smoke checks before publishing.

## Implementation

- Replaced the large cone fins with small swept triangular pectoral fins and a compact vertical dorsal fin.
- Added a narrow caudal stem and vertical two-lobed tail geometry using shared buffers retained across world rebuilds.
- Kept fish groups, eyes, targeting, collection, respawn, and mobile fishing behavior unchanged.

## Validation

`npm run check`, `npm test` (20 tests), `npm run build`, and `npm run test:browser` (five suites) pass.
