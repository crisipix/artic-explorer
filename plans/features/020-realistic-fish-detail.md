# FEAT-020 — Realistic fish detail

Status: Completed

## Request

Make the fish look more realistic by adding detail, eyes, and fins. Preserve fish collection, targeting, respawn, mobile fishing, saves, and performance modes.

## Plan

- Build each fish from a tapered body, eyes, paired fins, dorsal fin, and forked tail.
- Keep the existing fish group position and visibility lifecycle unchanged.
- Run syntax, unit, build, and browser smoke checks before publishing.

## Implementation

- Fish now use a shared tapered body, lighter belly, two eyes, paired pectoral fins, dorsal fin, and forked tail geometry.
- Shared fin geometries are retained safely across region rebuilds, while fish groups keep their existing position and visibility lifecycle.

## Validation

`npm run check`, `npm test` (20 tests), `npm run build`, and `npm run test:browser` (five suites) pass.
