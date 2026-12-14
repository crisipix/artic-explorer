# FEAT-025 — Rebuild fish model from scratch

Status: Completed

## Request

Remove all existing fish rendering code and start again because black rods continue to appear in deployed fish.

## Plan

- Replace the existing fish assembly with a new versioned model using only body, belly, eyes and rounded tail meshes.
- Avoid all fin, cone, triangle, line, and black-material geometry in the fish model.
- Preserve fish group positions, targeting, collection, respawn, mobile fishing, saves, and quality modes.
- Run syntax, unit, build, and browser smoke checks before publishing.

## Implementation

- Replaced the previous fish builder with `fishModelV2`, a versioned assembly containing only body, belly, eyes and rounded tail meshes.
- Removed all fish fin and triangle geometry from the creation path; fish groups retain their existing gameplay lifecycle.

## Validation

`npm run check`, `npm test` (20 tests), `npm run build`, and `npm run test:browser` (five suites) pass.
