import type { Catalog } from "@atelier/contracts";

export const catalog: Catalog = {
  product: {
    id: "rangefinder-01",
    name: "Rangefinder No. 01",
    subtitle: "An analog instrument",
    description:
      "A compact rangefinder assembled from brushed metal, leather, and a single gold ring. Five parts, every one reachable.",
    model: "rangefinder-luxe.glb",
    usdz: "rangefinder-luxe.usdz",
  },
  parts: [
    {
      id: "Camera_Body",
      label: "Body",
      description: "Black leather over a brushed alloy shell",
    },
    {
      id: "Lens_Barrel",
      label: "Lens barrel",
      description: "Machined silver, knurled focus ring",
    },
    {
      id: "Lens_Glass",
      label: "Optic",
      description: "Recessed dark glass with transmission",
    },
    {
      id: "Strap",
      label: "Strap",
      description: "Matte leather, hand-stitched edge",
    },
    {
      id: "Gold_Accent_Ring",
      label: "Accent ring",
      description: "One gilded ring at the lens front",
    },
  ],
  finishes: [
    {
      id: "obsidian",
      label: "Obsidian",
      body: { color: "#0c0c0e", metalness: 0, roughness: 0.62 },
    },
    {
      id: "platinum",
      label: "Platinum",
      body: { color: "#8a8f96", metalness: 0.85, roughness: 0.28 },
    },
  ],
  sections: [
    {
      id: "overview",
      index: "01",
      title: "Rangefinder No. 01",
      body: "Drag to turn the instrument. Scroll to move through the study.",
    },
    {
      id: "materials",
      index: "02",
      title: "Leather and metal",
      body: "Matte black leather against brushed silver. One gold ring marks the lens.",
    },
    {
      id: "anatomy",
      index: "03",
      title: "Five parts",
      body: "Select a part to isolate it. Explode the assembly to see how it fits.",
    },
    {
      id: "optics",
      index: "04",
      title: "The optic",
      body: "Recessed glass, dark until the light finds it.",
    },
    {
      id: "enquire",
      index: "05",
      title: "Enquire",
      body: "Made to order. Open the archive to request a private viewing.",
    },
  ],
};
