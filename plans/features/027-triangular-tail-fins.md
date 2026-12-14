# FEAT-027 — Flatten fish tail lobes

Status: Completed

## Request

Replace the rounded tail balls with flatter, more triangular tail fins.

## Plan

- Add a shared two-lobed triangular tail geometry using the existing body-colored fin material.
- Preserve the fish body, eyes, belly, front fins, targeting, collection, respawn, and mobile fishing.
- Run syntax, unit, build, and browser smoke checks before publishing.

## Implementation

- Added shared two-lobed triangular tail geometry with body-colored double-sided shading.
- Kept the body, belly, eyes, triangular front/dorsal fins, fish movement, targeting, collection, and respawn behavior unchanged.

## Validation

`npm run check`, `npm test` (20 tests), `npm run build`, and `npm run test:browser` (five suites) pass.
