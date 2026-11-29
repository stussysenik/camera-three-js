import { createReadStream, statSync } from "node:fs";
import { resolve } from "node:path";
import { Readable } from "node:stream";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { catalog } from "./catalog";

const ASSET_DIR = resolve(process.cwd(), "../../packages/assets");
const ASSET_TYPES: Record<string, string> = {
  "rangefinder-luxe.glb": "model/gltf-binary",
  "rangefinder-luxe.usdz": "model/vnd.usdz+zip",
};

export function createApp() {
  const app = new Hono();

  app.use("*", cors());

  app.get("/health", (c) => c.json({ ok: true }));
  app.get("/product", (c) => c.json(catalog.product));
  app.get("/parts", (c) => c.json(catalog.parts));
  app.get("/finishes", (c) => c.json(catalog.finishes));
  app.get("/sections", (c) => c.json(catalog.sections));
  app.get("/catalog", (c) => c.json(catalog));

  app.get("/assets/:file", (c) => {
    const file = c.req.param("file");
    const type = ASSET_TYPES[file];
    if (!type) return c.notFound();
    const path = resolve(ASSET_DIR, file);
    const stat = statSync(path);
    const body = Readable.toWeb(createReadStream(path)) as ReadableStream;
    return new Response(body, {
      headers: {
        "Content-Type": type,
        "Content-Length": String(stat.size),
        "Cache-Control": "public, max-age=3600",
      },
    });
  });

  return app;
}

export const app = createApp();
