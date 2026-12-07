# FEAT-014: Icebergs, seabed and underwater sunlight

Status: Completed and locally validated; ready for publication.

Request: more detailed icebergs and ground, more scenery below the surface, and light shining through the water.

Approach: refine iceberg meshes and layered coloration, add snow/crack detail, sculpt a gently rippled seabed with instanced pebble and polar benthic-life clusters, and add animated shafts of sunlight and moving caustic patterns. Keep the walkable ice surface and gameplay collision model unchanged. Decorative scenery and light effects must not intercept fish picking. Use shared/instanced resources and reduce extra effects on Low graphics.

Validation: visual review above/below water and on mobile; existing regression, desktop/touch, offline, and graphics restoration checks. Record limits rather than claiming physical-device performance.

Implemented: faceted 48-sided ice and submerged bases with color variation, snow caps, ridge chunks and blue fracture lines; displaced rippled seabed with instanced pebbles, sponges and sea fans; animated additive sunlight ribbons below the surface and shader-based moving caustic highlights. Low quality halves the pebble count, limits light ribbons and reduces caustic strength. Collision and fish obstruction logic continue to use the existing gameplay geometry rules.

Validation: `npm run check`, `npm test`, `npm run build`, and all five `npm run test:browser` suites pass. Wreck and whale underwater screenshots were reviewed; physical-device performance remains a manual check.
