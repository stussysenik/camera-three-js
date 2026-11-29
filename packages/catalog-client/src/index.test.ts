import { describe, expect, it } from "vitest";
import { CatalogError, createCatalogClient, parseCatalog } from "./index";

const catalog = {
  product: {
    id: "rangefinder-01",
    name: "Rangefinder No. 01",
    subtitle: "Analog instrument",
    description: "A studio study in leather and metal.",
    model: "rangefinder-luxe.glb",
    usdz: "rangefinder-luxe.usdz",
  },
  parts: ["Camera_Body", "Lens_Barrel", "Lens_Glass", "Strap", "Gold_Accent_Ring"].map((id) => ({
    id,
    label: id,
    description: "part",
  })),
  finishes: ["obsidian", "platinum"].map((id) => ({
    id,
    label: id,
    body: { color: "#000000", metalness: 0, roughness: 0.5 },
  })),
  sections: ["overview", "materials", "anatomy", "optics", "enquire"].map((id) => ({
    id,
    index: "01",
    title: id,
    body: "copy",
  })),
};

describe("catalog client", () => {
  it("parses a valid catalog", () => {
    expect(parseCatalog(catalog).parts).toHaveLength(5);
  });

  it("rejects a malformed part id", () => {
    const bad = { ...catalog, parts: catalog.parts.slice(1) };
    expect(() => parseCatalog(bad)).toThrow(CatalogError);
  });

  it("fetches from a configurable base url", async () => {
    let requested = "";
    const fakeFetch = (async (url: string) => {
      requested = url;
      return { ok: true, json: async () => catalog } as Response;
    }) as typeof fetch;
    await createCatalogClient("http://example.test/api/", fakeFetch).getCatalog();
    expect(requested).toBe("http://example.test/api/catalog");
  });

  it("raises on a failed response", async () => {
    const fakeFetch = (async () => ({ ok: false, status: 503 }) as Response) as typeof fetch;
    await expect(
      createCatalogClient("http://example.test", fakeFetch).getCatalog(),
    ).rejects.toThrow("HTTP 503");
  });
});
