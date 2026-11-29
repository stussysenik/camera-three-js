# Tasks: luxury camera viewer

## 1. Workspace foundation

- [x] 1.1 Root `package.json`, `pnpm-workspace.yaml`, `turbo.json`, base `tsconfig`, `.gitignore`
  - Verify: `pnpm install` exit 0
- [x] 1.2 README, DOCS.md board, updated JOURNAL.md
  - Verify: docs carry roles and dated ledger

## 2. Contract and catalog

- [x] 2.1 `packages/contracts` with `Product`, `Part`, `Finish`, `Section` types
  - Verify: `pnpm --filter @atelier/contracts typecheck` exit 0
- [x] 2.2 `apps/api` Hono endpoints and `packages/catalog-client`
  - Verify: `pnpm --filter @atelier/api test` exit 0

## 3. Shared viewer

- [x] 3.1 `@atelier/viewer` state machine and DOM shell with honest states
  - Verify: `pnpm --filter @atelier/viewer test` exit 0
- [x] 3.2 three.js scene, orbit, part focus, explode, finish, reduced motion
  - Verify: typecheck and browser screenshot of the real surface
- [x] 3.3 Interactive mock at `docs/mocks/2026-11-29-viewer/` with visual proof
  - Verify: mock, live, exploded, platinum, focus, and Expo-web screenshots

## 4. Surfaces

- [x] 4.1 `apps/web` Vite React narrative shell on pinned port 5180
  - Verify: `pnpm --filter web build` exit 0 and browser screenshot
- [x] 4.2 `apps/mobile` Expo Router shell with DOM viewer and native AR action
  - Verify: `pnpm --filter mobile typecheck` exit 0 and native + web Expo exports
- [x] 4.3 Surface commands `dev`, `dev:web`, `dev:api`, `dev:mobile`, `device:release`
  - Verify: ports pinned and free after interrupt

## 5. Final gate

- [x] 5.1 Full workspace `pnpm build`, `pnpm test`, `pnpm typecheck`
  - Verify: all exit 0, numbered verdict, journal entry
