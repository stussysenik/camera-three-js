import { readFileSync, statSync } from "node:fs";

const root = new URL("../", import.meta.url);
const path = (name) => new URL(name, root);

const expectedParts = ["Camera_Body", "Lens_Barrel", "Lens_Glass", "Strap", "Gold_Accent_Ring"];
const expectedMaterials = [
  "Luxe_Strap_Leather",
  "Luxe_Brushed_Silver",
  "Luxe_Optic_Glass",
  "Luxe_Black_Leather",
  "Luxe_Gold_Accent",
];

const glb = readFileSync(path("packages/assets/rangefinder-luxe.glb"));
if (glb.subarray(0, 4).toString() !== "glTF") throw new Error("GLB: bad magic");
const jsonLength = glb.readUInt32LE(12);
const json = JSON.parse(glb.subarray(20, 20 + jsonLength).toString("utf8"));
const nodes = json.nodes.map((node) => node.name);
const materials = json.materials.map((material) => material.name);

for (const part of expectedParts) {
  if (!nodes.includes(part)) throw new Error(`GLB: missing node ${part}`);
}
for (const material of expectedMaterials) {
  if (!materials.includes(material)) throw new Error(`GLB: missing material ${material}`);
}

const usdz = readFileSync(path("packages/assets/rangefinder-luxe.usdz"));
if (usdz.subarray(0, 2).toString() !== "PK") throw new Error("USDZ: not a zip");

const png = readFileSync(path("docs/mocks/2026-11-29-rangefinder-luxe/render.png"));
if (png.subarray(1, 4).toString() !== "PNG") throw new Error("render: not a PNG");

console.log(
  JSON.stringify(
    {
      verdict: "PASS",
      glbBytes: statSync(path("packages/assets/rangefinder-luxe.glb")).size,
      nodes,
      materials,
      usdzBytes: usdz.length,
      pngBytes: png.length,
    },
    null,
    2,
  ),
);
