# FEAT-023 — Remove remaining black fish fin bars

Status: Completed

## Request

Remove the remaining black rods visible around the front of fish in underwater views.

## Plan

- Remove triangle-based dorsal and tail fin meshes from the fish model.
- Use compact body-colored rounded pieces for the dorsal fin and tail lobes.
- Preserve eyes, body shape, fish targeting, collection, respawn, mobile fishing, and saves.

## Implementation

- Removed the remaining triangle-based dorsal and tail meshes that could appear edge-on as dark bars.
- Built the dorsal fin and two tail lobes from compact body-colored shared sphere pieces.

## Validation

`npm run check`, `npm test` (20 tests), `npm run build`, and `npm run test:browser` (five suites) pass.
