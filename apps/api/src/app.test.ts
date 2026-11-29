import { describe, expect, it } from "vitest";
import { app } from "./app";

describe("catalog api", () => {
  it("serves a valid catalog with five parts", async () => {
    const response = await app.request("/catalog");
    expect(response.status).toBe(200);
    const body = (await response.json()) as { parts: unknown[]; finishes: unknown[] };
    expect(body.parts).toHaveLength(5);
    expect(body.finishes).toHaveLength(2);
  });

  it("reports health", async () => {
    const response = await app.request("/health");
    expect(await response.json()).toEqual({ ok: true });
  });

  it("streams the GLB with the right content type", async () => {
    const response = await app.request("/assets/rangefinder-luxe.glb");
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("model/gltf-binary");
    const bytes = await response.arrayBuffer();
    expect(new TextDecoder().decode(new Uint8Array(bytes).slice(0, 4))).toBe("glTF");
  });

  it("rejects an unknown asset", async () => {
    const response = await app.request("/assets/unknown.bin");
    expect(response.status).toBe(404);
  });
});
