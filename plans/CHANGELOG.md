# Running changelog

## 2026-12-13 — FEAT-029 seal eyes validated

Moved seal eyes forward onto the head surface and added small white catchlights for underwater visibility. All validation suites pass.

## 2026-12-13 — FEAT-029 seal eyes requested

Logged a correction to move seal eyes onto the visible head surface and add catchlights.

## 2026-12-13 — FEAT-028 realistic seals validated

Reshaped seals with fuller low-poly torsos, distinct heads and muzzles, visible eyes, front and rear flippers, and subtle spotted markings. Existing habitat, discovery, collision and rescue behavior remains intact; all validation suites pass.

## 2026-12-13 — FEAT-028 realistic seals requested

Logged a request to reshape seals toward the supplied polar-animal reference with a fuller body, distinct head, muzzle, eyes, and flippers.

## 2026-12-13 — FEAT-027 triangular tail fins validated

Replaced rounded tail balls with two compact triangular tail fins using the same body-colored double-sided material. All validation suites pass.

## 2026-12-13 — FEAT-027 triangular tail fins requested

Logged a refinement to replace the rounded fish tail lobes with flatter triangular fins.

## 2026-12-13 — FEAT-026 triangular fish fins validated

Added compact flat triangular pectoral and dorsal fins using body-colored double-sided materials, keeping the fins visible underwater without the previous black rod artifact. All validation suites pass.

## 2026-12-13 — FEAT-026 triangular fish fins requested

Logged a request to replace the rounded fin-like pieces with flatter triangular pectoral and dorsal fins while keeping the rebuilt fish model free of black rod artifacts.

## 2026-12-13 — FEAT-025 fish model reset validated

Replaced the prior fish assembly with versioned `fish-model-v2` body, belly, eye, and rounded tail meshes. No fin, cone, triangle, line, or black-material geometry is created by the fish path. All validation suites pass.

## 2026-12-13 — FEAT-025 fish model reset requested

Logged a full fish-model reset after black rods continued appearing in deployed screenshots. The replacement will contain only body, belly, eyes and rounded tail meshes.

## 2026-12-13 — FEAT-024 pectoral fin artifacts validated

Removed pectoral fin meshes entirely so stale or edge-on fin geometry cannot render as black rods. Fish retain eyes, belly detail, body shape and rounded tail lobes; all validation suites pass.

## 2026-12-13 — FEAT-024 pectoral fin artifacts requested

Logged a follow-up to remove the remaining pectoral fin pieces entirely so an older or cached renderer cannot show them as black rods.

## 2026-12-13 — FEAT-023 remaining black fish bars validated

Removed all triangle-based dorsal and tail fin meshes and replaced them with compact body-colored rounded lobes. Fish no longer produce unexplained black rods in underwater views; all validation suites pass.

## 2026-12-13 — FEAT-023 remaining black fish bars requested

Logged a follow-up after review found the remaining triangle-based dorsal/tail meshes still appearing as black rods underwater. They will be replaced with compact body-colored pieces.

## 2026-12-13 — FEAT-022 dark fish rods correction validated

Removed the edge-on pectoral fin triangles that appeared as dark rods and replaced them with small body-colored attached fins. All regression, build, and browser suites pass.

## 2026-12-13 — FEAT-022 dark fish rods correction requested

Logged a correction after review showed the pectoral fin triangles rendering as dark rods. They will be replaced with compact attached fins.

## 2026-12-13 — FEAT-021 fish silhouette refinement validated

Replaced oversized fin cones with compact swept triangular fins, a narrow tail stem, and a vertical forked tail. Fish now read as fish instead of airplane-like shapes; gameplay and all validation suites pass.

## 2026-12-13 — FEAT-021 fish silhouette refinement requested

Reference images showed the new fins reading as airplane wings. Logged a refinement to make fish profiles more natural with compact swept fins and vertical forked tails while preserving gameplay.

## 2026-12-13 — FEAT-020 realistic fish detail validated

Rebuilt fish presentation with tapered bodies, contrasting bellies, visible eyes, paired fins, dorsal fins, and forked tails. Existing targeting, collection, respawn, mobile fishing, saves, and quality modes remain intact. All 20 regression tests and five browser suites pass.

## 2026-12-13 — FEAT-020 realistic fish detail requested

Logged a request to replace the squid-like fish silhouette with detailed fish bodies, eyes, fins, and tails while preserving existing fish gameplay. Implementation and validation are in progress.

## 2026-12-11 — FEAT-019 rocks, water, rays and animal detail validated

Improved seabed rocks with denser faceted geometry and wet material variation, layered the water surface with swell and chop highlights, refined animated underwater rays, and increased animal/fish mesh detail. All 20 regression tests, build checks, and five browser suites pass.

## 2026-12-11 — FEAT-019 rocks, water, rays and animal detail requested

Logged a request to improve the realism of seabed rocks, surface water, underwater light rays, and animal meshes while preserving gameplay and the Low quality path. Implementation and validation are in progress.

## 2026-12-07 — FEAT-016 mountains and sky detail requested

Added seeded polar mountain silhouettes beyond the play boundary, blue iceberg strata, drifting cloud groups, and a warm layered sun halo. Low graphics trims decorative density; all regression, build, and browser suites pass.

## 2026-12-07 — FEAT-017 igloo and mobile fishing requested

Added fish-earned igloo construction at 10, 20, and 30 fish points, an enterable furnished interior with bed, shelf, warm lamps, and comforts, plus a mobile Fish action for the nearest reachable fish. Existing saves migrate safely; 20 regression tests and all five browser suites pass.

## 2026-12-07 — FEAT-018 compact HUD requested

Added Compact HUD to hide expedition, field-note, and tracker detail while keeping health visible. More options now reveals the bottom sound, home, and fullscreen controls on demand; desktop and mobile smoke coverage passes.

## 2026-12-07 — FEAT-015 mobile auto turbo validated

The mobile joystick now activates turbo at its outer edge in any direction, with a gold Boost highlight while active. Inward movement and release clear it. 19 regression tests and all five browser suites pass; publication follows this validation.

## 2026-12-07 — FEAT-015 mobile turbo request

Logged a request to auto-activate turbo when the mobile movement joystick reaches its outer edge. Implementation and validation are in progress.

## 2026-12-07 — FEAT-014 environment detail validated

Added faceted, snow-capped ice surfaces with fracture detail; a displaced rippled seabed; instanced pebbles, sponges and sea fans; and animated underwater sunlight/caustic lighting. Existing collision and fish rules remain unchanged. All 18 unit tests and five browser suites pass, including offline, mobile and WebGL recovery checks.

## 2026-12-06 — Phase 5 published and live verified; joystick requested

Phase 5 pushed as `6b1c9d2`; [Pages run 47749660063](https://github.com/crisipix/artic-explorer/actions/runs/47749660063) succeeded. Live github.io browser verification passed for rendering, pole switching, graphics preference/resolution, manifest and offline saved-progress reload.
FEAT-013 was logged before implementation, then published as `dda4474`: Space Explorer-style analog joystick replaces the four mobile movement buttons. [Pages run 47751018939](https://github.com/crisipix/artic-explorer/actions/runs/47751018939) succeeded. All 18 regression tests and five browser suites pass. Live github.io mobile joystick and hosted offline/save checks also pass. Physical Android/iOS installation and hardware performance remain manual checks.

## 2026-12-06 — Phase 5 validated; Phase 4 published

Phase 4 pushed as `06a9ef5`; [Pages run 47748928169](https://github.com/crisipix/artic-explorer/actions/runs/47748928169) succeeded.
FEAT-012 adds saved graphics preferences and bounded adaptive resolution. A clean lockfile install, syntax checks, 16 tests, build, and all five browser suites pass before publication. Physical-device testing remains manual.

## 2026-12-06 — Phase 4 validated; Phase 3 published

Phase 3 pushed as `47246c7`; [Pages run 47748483323](https://github.com/crisipix/artic-explorer/actions/runs/47748483323) succeeded.
FEAT-011 adds fullscreen/fallback, dynamic viewport sizing and graphics recovery. Desktop, mobile, offline, fullscreen and actual context-loss tests pass before publication.

## 2026-12-06 — Phase 3 validated; Phase 2 published

Phase 2 pushed as `b5fc3e9`; [Pages run 47747972363](https://github.com/crisipix/artic-explorer/actions/runs/47747972363) succeeded.
FEAT-010 adds install icons, a relative manifest, offline readiness text and a complete versioned cache. Build, desktop/mobile checks and worker-update/offline/save-retention tests pass before publication.

## 2026-12-06 — Phase 2 validated

FEAT-009 adds independent captured touch controls and a compact safe-area HUD. Desktop regression and mobile multi-touch smoke pass, including tap-versus-drag fish collection. Phase 2 is ready for its separate push.

## 2026-12-06 — Phase 1 published

Pushed `01d8b5d` to main. [Pages run 47746846584](https://github.com/crisipix/artic-explorer/actions/runs/47746846584) completed successfully. No further Pages setting change required.

## 2026-12-06 — Phase 1 validated

FEAT-008 adds Vite bundling, repository-path verification, and the Actions Pages workflow. Syntax, 14 tests, desktop smoke and built-site smoke pass. Local launcher retained. Publication follows these checks.

## 2026-12-06 — Mobile rollout planned

Five phases logged as FEAT-008 through FEAT-012 before implementation. Baseline regression and desktop smoke passed.
