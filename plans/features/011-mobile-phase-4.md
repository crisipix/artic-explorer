# FEAT-011: Fullscreen and viewport recovery

Status: Completed and published as `06a9ef5`; Pages run 47748928169 succeeded.

Request: fullscreen with optional landscape lock, dynamic viewport sizing, orientation/fullscreen/visual-viewport resize handling, overscroll prevention, and WebGL loss/recovery.

Design: recalculate camera and renderer from the canvas CSS rectangle; resize events share one path. Graphics loss pauses and disables resume until restoration; Three.js restores its resources, and the game waits for explicit resume. Unsupported fullscreen gives an inline explanation.

Validation: 14 regression tests, syntax/build, desktop/mobile/PWA smoke pass. viewport-smoke.mjs verifies actual fullscreen entry/exit, unsupported fallback, portrait/landscape canvas sizes and WEBGL_lose_context loss/restoration. Escape cannot resume a lost context; recovery requires explicit Continue. Physical devices remain untested.
