# Mobile and Pages rollout

Source: Space Explorer MOBILE-PWA-PLAYBOOK.md and ARTIC-EXPLORER-MIGRATION.md, read 2026-12-06.

Target: C:/local/artic-explorer; package artic-explorer; crisipix/artic-explorer; https://crisipix.github.io/artic-explorer/.
Entry: index.html. Local start: npm start (port 4173). Build: npm run build.
Save keys: polar-drift-progress and polar-drift-notes. Hosted and localhost saves belong to separate browser origins; no automatic transfer.

| Phase | Feature | Acceptance |
| --- | --- | --- |
| 1 | [FEAT-008](features/008-mobile-phase-1.md) | Done: Vite bundle, repository paths, Actions build/deploy |
| 2 | [FEAT-009](features/009-mobile-phase-2.md) | Done: multi-touch steering/movement, tap fish, mobile HUD |
| 3 | [FEAT-010](features/010-mobile-phase-3.md) | Done: install icons, manifest, offline shell and save retention |
| 4 | [FEAT-011](features/011-mobile-phase-4.md) | Done: fullscreen, viewport/orientation, context recovery |
| 5 | [FEAT-012](features/012-mobile-phase-5.md) | Done: quality controls, successful Pages deployment and live offline-save verification |

Follow-up request: [FEAT-013](features/013-mobile-joystick.md) replaces the four mobile movement buttons with a Space Explorer-style analog joystick.

Each phase: syntax checks, npm test, desktop browser smoke, production build and relevant added browser checks; commit and push main after passing. Physical Android/iOS testing must be recorded separately from emulation.

Baseline: 14 tests and headless Edge desktop smoke passed on 2026-12-06. Existing node server and launcher remain available. Three.js local module imports are bundled without changing local serving.

GitHub prerequisite: Settings > Pages > Source = GitHub Actions. No custom domain needed.
