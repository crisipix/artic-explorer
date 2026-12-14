# Arctic Explorer project status

Last updated: 2026-12-07

## Current state

Arctic Explorer is a local and GitHub Pages browser game where a penguin explores procedural Antarctic and Arctic oceans. The hosted build supports mobile touch controls, installation and offline reload.

Completed:

- Third-person penguin movement on ice and underwater.
- Mouse-directed swimming: point up or down to control depth while holding W or right mouse.
- Clickable fish collection with obstruction and distance checks.
- Fish-eating tracker, health recovery, saved progress, and level-ups every 10 fish.
- Arctic and Antarctic region switching.
- Icebergs with climb and swim-around collision behavior.
- Antarctic penguin colonies and seals.
- Arctic polar bears, walruses, and seals.
- Predator warnings, pursuit, damage, recovery protection, and rescue to starting ice.
- Two open shipwrecks per region: The Aurora and The Endeavour.
- Twelve underwater hoop routes per region.
- Large blue whales and dangerous killer whales.
- Local map, field notes, touch controls, pause screen, and synthesized ambient sound.
- Local launcher and loopback server.
- Regression tests and Edge browser smoke tests.
- GitHub Actions production build and Pages deployment at https://crisipix.github.io/artic-explorer/.
- Multi-touch controls, safe-area layout, installable PWA and versioned offline caching.
- Fullscreen, viewport/orientation handling, graphics context recovery and saved Auto/Low/High quality settings.
- Detailed iceberg surfaces, rippled seabed, clustered underwater flora and pebbles, and animated underwater sunlight shafts/caustics.

## Verification

- `npm test` passes.
- `npm run check`, `npm run build` and all five suites in `npm run test:browser` pass; see [mobile validation](MOBILE-VALIDATION.md) for coverage and physical-device checks still required.
- `node browser-smoke.mjs` passes in headless Edge.
- Browser smoke coverage includes mouse depth control, real fish clicks, level-up, predator rescue, hoop traversal, wreck discovery, pole switching, persistence, pause, and responsive layout.

## Current design decisions

- Fish are collected by left-clicking when within 9 meters and not behind an obstacle.
- Holding W or right mouse propels the penguin toward the mouse aim direction.
- Contact with a predator costs one health point; losing all health returns the penguin to safe starting ice.
- Fish, level progress, hoops, and notes persist in browser local storage. Position and health reset on a rescue or region switch.
- The game remains a stylized, offline-friendly local WebGL experience rather than a networked simulation.

## Next useful work

1. Improve underwater visibility and lighting around wreck interiors.
2. Add collectible shell items or crab interactions beyond discovery notes.
3. Add a clearer predator distance indicator and a short warning sound.
4. Add more iceberg geometry and optional hidden caves.
5. Add a lightweight settings panel for mouse sensitivity, graphics quality, and sound.
6. Add a formal release checklist and versioned save-data migration.

## Incremental feature requests

Use this log for small requests. Add a row before implementation, then move it through `Planned`, `In progress`, `Done`, or `Deferred`.

| ID | Request | Status | Notes |
| --- | --- | --- | --- |
| FEAT-001 | Click fish to eat and track fish-based levels | Done | Added to the current build. |
| FEAT-002 | Aim swimming and depth with the mouse | Done | Hold W or right mouse while pointing. |
| FEAT-003 | Avoid seals, polar bears, and killer whales | Done | Includes warnings, damage, boost escape, and rescue. |
| FEAT-004 | Explore shipwrecks and pass through more hoops | Done | Two wrecks and twelve hoops per region. |
| FEAT-005 | Add huge whales and dangerous killer whales | Done | Blue whales are peaceful; orcas are predators. |
| FEAT-006 | Improve wreck interiors and underwater lighting | Planned | Keep scope to a focused visual pass. |
| FEAT-007 | Add fish species, crabs, ring completion resets, and iceberg fish prizes | Done | Anchovies, salmon, lanternfish, bottom crabs, repeatable ring sets, and saved iceberg prizes. |

## Mobile rollout requested 2026-12-06

Preserve desktop gameplay and save keys `polar-drift-progress` and `polar-drift-notes`.
Implement, validate, commit, and push each phase to main separately:

| ID | Request | Status | Acceptance |
| --- | --- | --- | --- |
| FEAT-008 | Build and GitHub Pages | Done | Production build, 14 tests, desktop and built-path smoke pass. |
| FEAT-009 | Mobile touch gameplay | Done | Multi-touch dive/boost, cancellation, pause cleanup, tap/drag tests and portrait layout pass. |
| FEAT-010 | Installable offline PWA | Done | Exact PNG icons; versioned full precache; offline/update/save-retention smoke passes. |
| FEAT-011 | Fullscreen and viewport recovery | Done | Enter/exit/fallback, orientation-size changes, real WebGL loss/restore tests pass. |
| FEAT-012 | Graphics quality and final validation | Done | Auto/low/high quality; all five browser suites and live Pages offline-save verification pass. Physical Android/iOS checks remain manual. |
| FEAT-013 | Replace mobile movement buttons with a Space Explorer-style joystick | Done | Analog directions/dead zone/diagonals, multi-touch, release/cancel/pause/home/blur cleanup tested; 18 regression tests and all five browser suites pass. |

Baseline: all 14 tests and headless Edge desktop smoke passed on 2026-12-06.
Reference: Space Explorer plans/MOBILE-PWA-PLAYBOOK.md and ARTIC-EXPLORER-MIGRATION.md.

### Request template

## Environment detail requested 2026-12-06

| ID | Request | Status | Acceptance |
| --- | --- | --- | --- |
| FEAT-014 | Detailed icebergs, seabed and underwater sunlight | Done | Sculpted ice faces, snow/cracks, rippled ground, clustered seabed detail, animated light shafts and caustics. Collision, fish targeting, controls, mobile and offline checks pass. |
| FEAT-015 | Auto turbo at the mobile joystick edge | Done | Outer-edge pushes in every direction activate turbo with a visible Boost highlight; easing inward or releasing disables it. Desktop controls and the visible Boost button remain unchanged. |
| FEAT-016 | Add mountains, iceberg layers, clouds and sun detail | Done | Distant low-poly polar mountains, non-colliding iceberg strata, drifting cloud groups, and a layered sun halo. Low graphics trims decorative density; collision, controls, saves, build, and browser checks pass. |
| FEAT-017 | Build and enter a fish-earned igloo with mobile fishing | Done | Fish milestones at 10, 20, and 30 points unlock the shelter, bed/shelf, and warm lights/comforts. The igloo is enterable at starting ice, saves migrate safely, and the mobile Fish action collects the nearest reachable fish without interrupting joystick steering. 20 regression tests and all five browser suites pass. |
| FEAT-018 | Add compact HUD and expandable bottom options | Done | Compact HUD hides expedition and field-note panels plus tracker detail while keeping health visible. More options reveals or hides the bottom action row, including fullscreen, without affecting gameplay, mobile controls, or saves. 20 regression tests and all five browser suites pass. |
| FEAT-019 | Increase realism of rocks, water, light rays and animals | Done | Faceted rocks, layered water motion and reflections, softer animated underwater rays, and higher-detail animal meshes preserve gameplay, low-quality mode, and performance checks. All 20 regression tests and five browser suites pass. |
| FEAT-020 | Add realistic fish detail, eyes and fins | Done | Fish read as complete animals rather than squid-like silhouettes, with visible eyes, body taper, paired fins and a forked tail while preserving collection, targeting, respawn, mobile fishing and performance checks. All 20 regression tests and five browser suites pass. |
| FEAT-021 | Refine fish silhouettes from reference images | Done | Fish have compact swept fins, a narrow tail stem and a vertical forked tail so they read as fish rather than aircraft, with eyes and collection behavior preserved. All 20 regression tests and five browser suites pass. |
| FEAT-022 | Remove dark rod-like fish fins | Done | Replace the edge-on pectoral fin triangles with compact attached fins that remain visible as fins without black rods or airplane-like bars. All 20 regression tests and five browser suites pass. |
| FEAT-023 | Remove remaining black fish fin bars | Done | Eliminate edge-on triangle fin meshes entirely and use compact body-colored dorsal and tail lobes so fish contain no unexplained black rods. All 20 regression tests and five browser suites pass. |
| FEAT-024 | Remove all pectoral fin artifacts | Done | Fish no longer create any pectoral fin mesh, eliminating the stale black rod silhouette while retaining eyes, belly, body shape and rounded tail lobes. All 20 regression tests and five browser suites pass. |
| FEAT-025 | Rebuild fish model from scratch | Done | Replace the entire fish assembly with a clean versioned body, belly, eyes and rounded tail model containing no fin or rod meshes, while preserving fish gameplay behavior. All 20 regression tests and five browser suites pass. |
| FEAT-026 | Add flat triangular fish fins | Done | Add compact body-colored triangular pectoral and dorsal fins with stable underwater shading, without restoring black rod artifacts or changing fish gameplay. All 20 regression tests and five browser suites pass. |
| FEAT-027 | Flatten fish tail lobes | Done | Replace rounded tail balls with two compact triangular tail fins using stable body-colored shading and preserve fish movement and collection behavior. All 20 regression tests and five browser suites pass. |
| FEAT-028 | Make seals more realistic | Done | Seals gain a fuller torso, distinct head and muzzle, visible eyes, front flippers and rear flippers while preserving habitat, discovery, collision and rescue behavior. All 20 regression tests and five browser suites pass. |
| FEAT-029 | Make seal eyes visible | Done | Move seal eyes to the head surface and add small catchlights so they remain visible in underwater views. All 20 regression tests and five browser suites pass. |

Copy this block for each new small request:

```md
| FEAT-### | Short request | Planned | Acceptance criteria: ... |
```

## Working agreement

- Keep requests small enough to implement and verify independently.
- Update this file whenever a feature is requested, completed, deferred, or materially redesigned.
- Run the relevant tests after each implementation slice.
- Record player-facing behavior and controls here so README instructions can be updated deliberately.
