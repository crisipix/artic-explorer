# FEAT-026 — Add flat triangular fish fins

Status: Completed

## Request

Make the rebuilt fish fins flatter and more triangular instead of rounded balls.

## Plan

- Add compact triangular pectoral and dorsal fin meshes with body-colored double-sided materials.
- Keep the versioned body, belly, eyes, rounded tail base, and fish gameplay lifecycle.
- Run syntax, unit, build, and browser smoke checks before publishing.

## Implementation

- Added shared triangular pectoral and dorsal geometries with cached body-colored `MeshBasicMaterial` instances and double-sided rendering.
- Kept the versioned fish body, belly, eyes, and rounded tail base; no black fin materials are used.

## Validation

`npm run check`, `npm test` (20 tests), `npm run build`, and `npm run test:browser` (five suites) pass.
