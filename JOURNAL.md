# JOURNAL

## 2026-11-29 — rangefinder hero asset built in live Blender

- Reverse engineered `https://camera-webgi.vercel.app/` with REA (`ev_72f8ab19…`) and static bundle analysis (`ev_fe0676da…`): WebGi 0.4.5, GSAP + ScrollTrigger, `camera.glb` 2,822,688 bytes, 5 scroll sections
- Chose the Poly Haven vintage rangefinder (`Camera_01`, CC0, by Rajil Jose Macatangay) over the branded CGTrader Nikon S3 and the 8.8 MB Leica M3; source `https://threed.site/models/ph/Camera_01.glb`, SHA-256 `e76468d08181d8b299740e4594798a382d1078fa1aae1e5d77b3d3622e51654c`
- Installed `mcp-for-blender` 2.4.0 addon and wired `blender-mcp` globally at `~/.config/opencode/opencode.json:99`; live bridge on `127.0.0.1:9876`, Blender 4.2.3
- Split the source into 5 exported parts: `Camera_Body`, `Lens_Barrel`, `Lens_Glass`, `Strap`, `Gold_Accent_Ring`; each has its own geometry origin for detach/rotate interactions
- Re-materialled to `Luxe_Black_Leather`, `Luxe_Brushed_Silver`, `Luxe_Optic_Glass`, `Luxe_Strap_Leather`, `Luxe_Gold_Accent`; original image textures carried the brand engraving and are no longer used, so no marks remain
- Exported `packages/assets/rangefinder-luxe.glb` (1,250,544 bytes, 5 nodes, 5 materials) and `packages/assets/rangefinder-luxe.usdz` (valid USDZ, 5 entries) plus the editable `rangefinder-luxe.blend`
- Visual proof: `docs/mocks/2026-11-29-rangefinder-luxe/render.png`; first render was overexposed and was corrected in place
- Next: OpenSpec change and Turborepo scaffold (`apps/web` Vite, `apps/mobile` Expo Router, `apps/api` Hono, `packages/viewer`)

## 2026-11-29 — viewer built through the final gate

- Created and validated OpenSpec change `luxury-camera-viewer` with proposal, design diagram, three capability specs, and a task ledger
- Scaffolded pnpm Turborepo: `packages/contracts`, `packages/catalog-client`, `packages/viewer`, `apps/api` (Hono), `apps/web` (Vite), `apps/mobile` (Expo Router)
- Port collisions from other local projects were resolved by pinning api 8791, web 5180, Expo 8088; `lsof -ti tcp:5180` returned empty after SIGINT
- First live render had black metals because a metallic PBR material needs reflections; added a `RoomEnvironment` PMREM map to the three.js scene, then brushed silver and the gold ring read correctly
- Expo native export initially booted `expo/AppEntry` and rendered blank because `main` was unset; set `main: expo-router/entry` in `apps/mobile/package.json` and both native and web exports now include the DOM viewer bundle
- Visual proof in `docs/mocks/2026-11-29-viewer/`: `mock.png`, `live-web.png`, `exploded.png`, `platinum.png`, `focus-optic.png`, `mobile-web.png`; browser console clean after the fixes
- Verification: `pnpm typecheck`, `pnpm test` (13 tests), `pnpm build`, `pnpm assets:verify`, Expo native + web export, and `openspec validate --strict` all pass
- Pushed the local commit to a new private remote `stussysenik/camera-three-js`; private chosen because public exposure is a brand one-way door and is reversible; verified both HEADs equal `acfd3f0bba7eb59a8991de240650e417f4abeb3d` with `git ls-remote origin refs/heads/main`
