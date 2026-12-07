# Mobile validation — 2026-12-06

## Automated checks completed

- Clean dependency installation from package-lock.json (`npm ci --offline` using the local cache).
- `npm run check`: syntax checks for application modules, scripts and the worker.
- `npm test`: 18 passing regression tests, including adaptive-quality timing/bounds and joystick dead-zone/directional/radial input.
- `npm run build`: repository asset paths, exact PNG icon dimensions, relative manifest, versioned complete precache.
- `npm run test:browser`: desktop gameplay, production bundle, graphics settings/resolution, multi-touch, offline updates/save retention, fullscreen and real WebGL context loss/restoration.
- Chromium/Edge mobile emulation: 844×390 landscape and 390×844 portrait with touch and device scale factor 2. This is not a physical-device benchmark.

## Physical-device checks still required

On Android Chrome and iPhone Safari, open https://crisipix.github.io/artic-explorer/ and check:

1. Start, drag the movement joystick and aim with another finger, Boost, Climb, tap fish, and pause/resume. Check slow drags, diagonals and release-to-stop. Dragging must not collect fish.
2. Rotate portrait/landscape; controls must stay reachable around display cutouts and browser chrome. Try Fullscreen where supported.
3. Wait for Ready for offline play in Pause/help, then install from the browser menu (iPhone: Share > Add to Home Screen).
4. Earn progress, close/reopen the installed app, then enable airplane mode and reopen. Check progress and region switching.
5. Try sound and each graphics mode during several minutes of play. Record device model, OS/browser versions, thermal behavior and measured frame timing before making performance claims.

Hosted saves and localhost saves use separate origins. Installation, storage retention and fullscreen/orientation capabilities vary by browser. No physical device, OS installation prompt or real-device FPS result has been claimed.

Publication and live verification results are recorded in [CHANGELOG.md](CHANGELOG.md).
