# Change: Luxury camera viewer

## Why

`https://camera-webgi.vercel.app/` proves the shape of the product: one high-quality camera, a scroll narrative, and a viewer that makes the object feel ownable. Its stack is WebGi 0.4.5 (commercial licence), GSAP ScrollTrigger, and a 2.8 MB branded Canon GLB. This change builds the same category of experience on MIT-licensed three.js, with a brand-neutral CC0 asset and one React surface that runs on web and inside an Expo DOM component.

## What Changes

- Add a Turborepo workspace: `apps/web` (Vite + React), `apps/api` (Hono), `apps/mobile` (Expo Router), `packages/viewer` (shared three.js React viewer), `packages/assets` (GLB + USDZ).
- Add `@atelier/viewer`: a single DOM-based React component — orbit, zoom, finish, focus, explode, reset, section state, reduced motion, and error/empty/loading states. Web and mobile consume the same component.
- Add a Hono API serving product, finish, and part metadata plus a typed client consumed by both apps.
- Add an Expo Router app that embeds the viewer through `expo/dom` and adds native chrome (header, AR Quick Look action).
- Add proof: interactive mock captured from the real browser, unit tests for the viewer state and API, and build verification for every app.

## Capabilities

### New Capabilities

- `camera-viewer` — shared three.js product viewer with part focus, explode, finishes, and deterministic state transitions.
- `catalog-api` — Hono product/finish/part endpoints and a typed client.
- `cross-platform-shell` — one viewer surface on web (Vite) and native (Expo DOM + WebView).

### Modified Capabilities

None — the repository has no prior capabilities.

## Impact

- New repository structure and toolchain (pnpm workspaces, Turborepo, strict TypeScript).
- Runtime dependency on three.js only; WebGI is excluded for licensing.
- Asset already produced: `packages/assets/rangefinder-luxe.glb` (1,250,544 bytes, 5 parts) and `.usdz`.
- No publishing, PR, or remote action is part of this change.
