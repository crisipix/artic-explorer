# FEAT-012: Graphics quality and final hosted validation

Status: Completed and published as `6b1c9d2`. Pages run 47749660063 succeeded; live graphics settings, manifest and offline saved-progress reload passed.

Request: auto/low/high graphics controls after desktop and mobile smoke checks, with real-device measurements distinguished from emulation.

Design: save a separate graphics preference; auto starts at a conservative touch-screen pixel ratio and adapts resolution with sustained slow/fast frame timing and hysteresis. Do not change movement, collision, fish or predator rules. No real-device FPS claims.

Validation: clean npm ci --offline from the lockfile, all JavaScript syntax checks, 16 regression tests, production path/icon/cache verification and all five browser suites pass. Quality unit tests verify sustained slow-frame reduction, bounded recovery, manual-mode stability and pause timing reset; browser tests verify actual render resolution and preference retention. Desktop controls, multi-touch, fish taps, offline/update save retention, fullscreen and context restoration remain covered.

Limitations: physical Android Chrome and iOS Safari install/rotation/fullscreen/audio/device-performance checks remain manual. No physical-device FPS claim is made. GitHub-hosted verification is recorded in the final changelog after deployment.
