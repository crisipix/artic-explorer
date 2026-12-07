# FEAT-008: Build and GitHub Pages

Status: Completed and published as `01d8b5d`; Pages run 47746846584 succeeded.

Request: bundle the game under /artic-explorer/ and deploy main through GitHub Actions. Preserve the local launcher and desktop gameplay.

Implementation: Vite production build, generated-asset path check, locked dependency, and separate build/deploy jobs with Pages permissions.

Validation: syntax checks, all 14 regression tests, desktop browser smoke, production build/path verification, built-site WebGL/start/pole-switch smoke, and git diff --check pass.

Publication: this phase is committed and pushed independently; remote deployment status is recorded in the subsequent changelog entry.
