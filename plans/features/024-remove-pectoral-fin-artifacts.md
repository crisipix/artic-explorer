# FEAT-024 — Remove pectoral fin artifacts

Status: Completed

## Request

Remove the remaining black rod-like pectoral artifacts visible on fish in the deployed underwater view.

## Plan

- Remove pectoral fin meshes from the procedural fish model.
- Keep the body, eyes, belly, and rounded tail lobes.
- Run syntax, unit, build, and browser smoke checks before publishing.

## Implementation

- Removed pectoral fin meshes from `fishModel`; no rod-like pectoral geometry is created.
- Retained body, belly, eyes, and rounded tail lobes with the existing fish lifecycle.

## Validation

`npm run check`, `npm test` (20 tests), `npm run build`, and `npm run test:browser` (five suites) pass.
