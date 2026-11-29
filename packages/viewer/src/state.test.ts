import { describe, expect, it } from "vitest";
import { initialViewerState, viewerReducer } from "./state";

describe("viewer state", () => {
  it("moves from loading to ready with full progress", () => {
    const state = viewerReducer(initialViewerState, { type: "loaded" });
    expect(state.status).toBe("ready");
    expect(state.progress).toBe(100);
  });

  it("records an error message", () => {
    const state = viewerReducer(initialViewerState, { type: "failed", message: "no webgl" });
    expect(state).toMatchObject({ status: "error", error: "no webgl" });
  });

  it("toggles explode and clears it on reset", () => {
    const exploded = viewerReducer(initialViewerState, { type: "explode" });
    expect(exploded.exploded).toBe(true);
    const reset = viewerReducer(exploded, { type: "reset" });
    expect(reset.exploded).toBe(false);
  });

  it("focuses one part and clears focus with null", () => {
    const focused = viewerReducer(initialViewerState, { type: "focus", part: "Lens_Glass" });
    expect(focused.focusedPart).toBe("Lens_Glass");
    expect(viewerReducer(focused, { type: "focus", part: null }).focusedPart).toBeNull();
  });

  it("keeps progress out of the ready state", () => {
    const loading = viewerReducer(initialViewerState, { type: "progress", value: 40 });
    expect(loading.progress).toBe(40);
    const ready = viewerReducer(loading, { type: "loaded" });
    expect(viewerReducer(ready, { type: "progress", value: 10 }).progress).toBe(100);
  });
});
