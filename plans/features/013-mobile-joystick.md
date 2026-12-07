# FEAT-013: Mobile movement joystick

Status: Completed and published as `dda4474`. [Pages run 47751018939](https://github.com/crisipix/artic-explorer/actions/runs/47751018939) succeeded. Live github.io joystick/mobile and hosted offline-save tests passed.

Reference reviewed: Space Explorer uses a 132px circular pad, 48px mint knob and 42px maximum travel, anchored at the lower left. Arctic Explorer adopts that visual treatment and captured radial input, with a small center dead zone and analog swim speed. Ocean aiming and right-side Boost/Climb remain independent.

Request: replace the four mobile movement buttons with a joystick like Space Explorer's. Inspect that implementation before adapting it to penguin movement.

Acceptance: captured analog forward/back/left/right movement with a center dead zone and visible knob; simultaneous ocean aiming and Boost/Climb; neutral on release, cancellation, lost capture, pause, home and pole switch; desktop behavior and saves unchanged. Verify real touch input, diagonal movement, cleanup, desktop regressions and hosted deployment before completion.

Validation: 18 regression tests, full syntax/build checks and all five browser suites pass. Real emulated touch verifies all directions, proportional speed, center dead zone, diagonals beyond the pad, independent aiming/boost, and release/cancel/pause/home/blur cleanup. Fish drag/tap rules, desktop gameplay, offline updates, saved progress, fullscreen and graphics recovery remain covered. Portrait screenshot reviewed. Physical-phone testing remains manual.
