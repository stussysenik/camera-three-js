# Atelier viewer

Cross-platform luxury camera product viewer. One React/three.js surface runs on web and inside an Expo DOM WebView. The hero asset is a brand-neutral, CC0-sourced rangefinder rebuilt in Blender with five independent parts.

## Run

| Command               | Surface                                            |
| --------------------- | -------------------------------------------------- |
| `pnpm install`        | Install the workspace                              |
| `pnpm dev`            | All local surfaces concurrently                    |
| `pnpm dev:web`        | Vite web app on `http://localhost:5180`            |
| `pnpm dev:api`        | Hono API and asset host on `http://localhost:8791` |
| `pnpm dev:mobile`     | Expo Router dev server on `http://localhost:8088`  |
| `pnpm device:release` | Local simulator release build — no cloud credit    |
| `pnpm build`          | Every app and package                              |
| `pnpm test`           | Unit tests                                         |
| `pnpm typecheck`      | Strict TypeScript                                  |

`dev:web` expects `dev:api` for catalog data and the GLB; `pnpm dev` starts both.

## Structure

```
apps/web/          Vite + React narrative shell
apps/api/          Hono catalog and asset host
apps/mobile/       Expo Router shell with native chrome
packages/viewer/   Shared three.js React viewer (DOM only)
packages/contracts/ Shared types
packages/catalog-client/ Typed API client
packages/assets/   GLB, USDZ, editable BLEND
docs/mocks/        Interactive mock and visual proof
openspec/changes/  Active specifications
```

## Asset

`packages/assets/rangefinder-luxe.glb` — CC0 Poly Haven `Camera_01` source, re-materialled in Blender to black leather, brushed silver, dark glass, and one gold ring. Five named parts with independent origins. Provenance: `docs/mocks/2026-11-29-rangefinder-luxe/design.md`.

## Decisions

- three.js is MIT; WebGI is commercial and is not used.
- Expo DOM components let the same Canvas/WebGL code run on iOS and Android without a native 3D rewrite.
- Product copy and material parameters come from the Hono API, never from hardcoded client strings.
