# FEAT-028 — Make seals more realistic

Status: Completed

## Request

Make the seals look more like realistic low-poly polar animals while preserving existing behavior.

## Plan

- Replace the simple seal stack with a fuller torso, head, muzzle, eyes, front flippers, and rear flippers.
- Keep seal positions, habitat rules, discovery, collision, threat behavior, and saves unchanged.
- Run syntax, unit, build, and browser smoke checks before publishing.

## Implementation

- Rebuilt the seal branch with a fuller torso, raised head, pale muzzle, paired eyes, front flippers, rear flippers, and small gray spots.
- Preserved seal type, positions, swim flags, habitat rules, discovery, threat contact, and rescue behavior.

## Validation

`npm run check`, `npm test` (20 tests), `npm run build`, and `npm run test:browser` (five suites) pass.
