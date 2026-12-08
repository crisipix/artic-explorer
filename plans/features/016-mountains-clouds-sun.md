# FEAT-016: Mountains, iceberg layers, clouds and sun detail

Status: Completed.

Request: add mountain features and iceberg layers, plus clouds and a more visible sun.

Approach: add distant low-poly mountain ranges outside the playable boundary, non-colliding horizontal strata around iceberg bases, sparse drifting cloud groups above the water, and a layered sun/halo. Keep decorative geometry out of fish obstruction checks where possible and reduce cloud/mountain detail in Low graphics mode.

Implementation: added seeded mountain silhouettes beyond the play boundary, horizontal blue strata around submerged iceberg bases, drifting low-poly clouds, and a warm additive sun halo. Decorative objects remain outside the gameplay obstacle list, and Low graphics reduces mountain, cloud, and light detail.

Validation: `npm run check`, `npm test` (19 passing), `npm run build`, and all five browser suites pass. Surface/mobile and underwater screenshots were reviewed; no gameplay or control regressions were found.
