# DOCS — developer board

## Active

- OpenSpec change `luxury-camera-viewer` is implemented; ledger at `openspec/changes/luxury-camera-viewer/tasks.md`
- Product copy and material parameters: `apps/api/src/catalog.ts`
- 3D surface: `packages/viewer` — one DOM component for web and Expo WebView
- Ports: api 8791, web 5180, Expo 8088 — chosen to avoid collisions with other local projects
- Expo entry is `expo-router/entry`, declared in `apps/mobile/package.json`; without it the native export boots `expo/AppEntry` and renders blank

## Tasks

- 2026-11-29 — built and verified the five-part CC0 rangefinder asset in live Blender; render proof at `docs/mocks/2026-11-29-rangefinder-luxe/render.png`
- 2026-11-29 — created and validated OpenSpec change `luxury-camera-viewer`
- 2026-11-29 — scaffolded Turborepo workspace, contracts, Hono catalog API, typed client, three.js viewer, web shell, and Expo shell
- 2026-11-29 — added a three.js environment map so brushed silver and gold read under studio light; first render had black metals
- 2026-11-29 — captured mock and live-surface proof at `docs/mocks/2026-11-29-viewer/`
- 2026-11-29 — Expo native and web exports pass; DOM viewer bundle ships at `/www.bundle/*.js`
