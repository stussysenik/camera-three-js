export const PART_IDS = [
  "Camera_Body",
  "Lens_Barrel",
  "Lens_Glass",
  "Strap",
  "Gold_Accent_Ring",
] as const;

export type PartId = (typeof PART_IDS)[number];

export const FINISH_IDS = ["obsidian", "platinum"] as const;
export type FinishId = (typeof FINISH_IDS)[number];

export const SECTION_IDS = ["overview", "materials", "anatomy", "optics", "enquire"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export interface Part {
  id: PartId;
  label: string;
  description: string;
}

export interface FinishParameters {
  color: string;
  metalness: number;
  roughness: number;
}

export interface Finish {
  id: FinishId;
  label: string;
  body: FinishParameters;
}

export interface Section {
  id: SectionId;
  index: string;
  title: string;
  body: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  model: string;
  usdz: string | null;
}

export interface Catalog {
  product: Product;
  parts: Part[];
  finishes: Finish[];
  sections: Section[];
}

export function isPartId(value: unknown): value is PartId {
  return typeof value === "string" && (PART_IDS as readonly string[]).includes(value);
}

export function isFinishId(value: unknown): value is FinishId {
  return typeof value === "string" && (FINISH_IDS as readonly string[]).includes(value);
}

export function isSectionId(value: unknown): value is SectionId {
  return typeof value === "string" && (SECTION_IDS as readonly string[]).includes(value);
}
