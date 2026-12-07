# FEAT-009: Mobile touch gameplay

Status: Completed and published as `b5fc3e9`; Pages run 47747972363 succeeded. FEAT-013 subsequently replaces the four movement buttons with a joystick.

Request: mobile movement, steering, boost, climb and tap-to-eat without changing desktop controls.

Design: canvas aiming uses one captured pointer; independent buttons support simultaneous touches. Only short stationary canvas taps collect fish. Pause, blur, hidden tab, home and pole switching clear held input. Safe-area HUD supports portrait and landscape, with a nonblocking landscape hint.

Validation: syntax, 14 unit tests, build, desktop smoke, and mobile-smoke.mjs pass. Real CDP touch input verifies simultaneous forward/aim/boost, cancellation, pause cleanup, no drag collection, tap collection, and portrait control bounds. Physical-device testing remains manual.
