# Design: luxury camera viewer

## Architecture

```mermaid
flowchart LR
    A[packages/assets GLB+USDZ] --> V[packages/viewer]
    M[catalog-api metadata] --> V
    V --> W[apps/web Vite React]
    V --> D[apps/mobile expo/dom WebView]
    D --> N[apps/mobile native chrome]
    API[apps/api Hono] --> M
```

The viewer owns all pixels of the product surface. Apps own navigation, chrome, and platform actions. No viewer code imports `react-native`, and no app reimplements viewer state.

## Decisions

- **three.js over WebGi** — MIT versus commercial licence; the reference's WebGi viewer is a dependency cost we do not need to ship.
- **Expo DOM over a native 3D rewrite** — Canvas and WebGL run verbatim in WKWebView and Android WebView. Sharing one component keeps web and mobile behaviour identical and avoids two codebases.
- **Plain React state over GSAP ScrollTrigger** — section changes are discrete states; IntersectionObserver and CSS transitions carry the narrative without a second animation dependency.
- **Part separation in the asset** — `Camera_Body`, `Lens_Barrel`, `Lens_Glass`, `Strap`, `Gold_Accent_Ring` each have an own origin, so focus and explode are transforms, not geometry edits at runtime.
- **Finish as material parameters** — change colour, metalness, and roughness on the existing PBR materials. No second GLB download.
- **State machine** — `loading → ready → error`, plus independent `focusedPart: PartId | null`, `exploded: boolean`, `finish: FinishId`, `section: SectionId`. Illegal combinations are unrepresentable in the TypeScript contract.
- **Reduced motion** — auto-rotate and section transitions are disabled from `prefers-reduced-motion`; every state remains reachable by control.

## Boundaries

- Viewer is DOM-only and receives all serialisable props; native actions are injected async functions from the native parent.
- API is the single source of product copy. Apps never hardcode part names or prices.
- USDZ stays a native-platform link; the web app shows a disabled acquisition action rather than a broken download.

## Risks

- WebGL inside a WebView needs a real-device check; a DOM component alone does not prove GPU availability. The mobile app ships a DOM fallback for context loss.
- GLB is 1.25 MB uncompressed; acceptable for a single hero asset, but the viewer reports load progress so the loading state is honest.
