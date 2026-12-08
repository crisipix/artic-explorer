# FEAT-015: Auto turbo at the mobile joystick edge

Status: Completed and locally validated; ready for publication.

Request: make mobile turbo easier to activate by enabling it when the movement joystick is pushed fully in any direction.

Acceptance: a deliberate outer-ring push (forward, backward, left, right, or diagonal) activates turbo while held; easing inward below the threshold or releasing disables it. Desktop keyboard/right-click behavior, the visible Boost button, saves, and touch aiming remain unchanged.

Validation: joystick unit tests, mobile movement-speed test, full regression suite, and browser smoke checks.

Implementation: the joystick uses a 0.92 radial threshold, so only an outer-ring push auto-turbos. The Boost control highlights gold while auto-turbo is active and clears on inward movement, release, cancellation, pause, home, blur, and resize. The existing explicit Boost button and desktop Shift controls remain unchanged.

Validation: 19 regression tests, build, desktop, mobile, offline, fullscreen, WebGL recovery and graphics browser suites pass. Mobile emulation confirms edge speed is at least 1.35× the inward joystick speed.
