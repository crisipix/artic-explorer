# FEAT-019 — Realistic rocks, water, rays and animal detail

Status: Completed

## Request

Improve the realism of rocks, water, underwater light rays, and animals with more detailed polygon meshes while preserving existing gameplay, mobile controls, saves, and the Low quality rendering path.

## Plan

- Give seabed rocks a shared higher-detail faceted mesh and varied wet materials.
- Add layered wave motion and stronger controlled surface highlights.
- Refine underwater ray falloff and shimmer without increasing the Low quality ray count.
- Increase shared animal mesh resolution and fish tail segments.
- Run unit, build, and browser smoke suites before publishing.

## Implementation

- Shared seabed rock geometry now uses a denser faceted icosahedron with varied wet shading and natural rotation.
- Water uses a denser grid, layered swell/chop displacement, and sharper specular highlights.
- Underwater rays combine broad shafts, side lobes, depth fade, and animated shimmer while retaining the Low quality count limit.
- Shared animal spheres use higher resolution and fish tails use six-sided cones for cleaner silhouettes.

## Validation

`npm run check`, `npm test` (20 tests), `npm run build`, and `npm run test:browser` (five suites) pass.
