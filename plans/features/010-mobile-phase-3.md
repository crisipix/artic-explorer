# FEAT-010: Installable offline PWA

Status: Completed and published as `47246c7`; Pages run 47748483323 succeeded.

Request: installable app with relative manifest/icon/worker paths, reliable offline reload after first online load, and unchanged saved progress.

Design: exact PNG icons generated from a repository-native penguin SVG, build-generated version and complete precache asset list, network-first navigation and cache-first immutable bundles. App-only cache cleanup; no local-storage deletion. Registration is production-only. Physical Android/iOS installation remains a manual check.

Validation: syntax, 14 regression tests, desktop and touch smoke, production build, PNG dimensions, and PWA smoke pass. The PWA test waits for full worker activation, verifies old-cache cleanup without touching another app cache, then reloads offline and confirms fish/level/notes/rings/prizes and pole switching. Cache version includes worker code as well as every built asset. Physical installation prompts remain untested.
