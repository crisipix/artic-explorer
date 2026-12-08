# FEAT-017: Fish-earned igloo and mobile fishing

Status: Completed.

Request: eating enough fish should build an igloo in unlockable layers, with an enterable interior, lights, a bed, and penguin comforts. Mobile players also need a fishing action because steering and fish taps compete for the same touch surface.

Approach: derive three igloo layers from saved fish milestones at 10, 20, and 30 points; render the shell at the safe starting ice with a visible interior, then add the bed and warm lights as later layers. Add a mobile Fish action that targets the nearest reachable fish while leaving joystick pointer ownership unchanged. Keep the existing desktop raycast click and save keys compatible.

Implementation: added `iglooLayers` save migration derived from fish totals, a three-stage translucent igloo at the safe starting ice, an interior bed, shelf, lamps, point lights, and comfort props. Added a mobile Fish action that selects the nearest unobstructed fish within range while preserving joystick and desktop pointer ownership.

Validation: `npm run check`, `npm test` (20 passing), `npm run build`, and all five browser suites pass. Surface/mobile igloo interior and mobile fishing behavior were visually reviewed.
