import { FINISH_IDS, PART_IDS, SECTION_IDS } from "@atelier/contracts";
import type { Catalog } from "@atelier/contracts";

export class CatalogError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CatalogError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function expectIdList(value: unknown, ids: readonly string[], label: string): void {
  if (!Array.isArray(value) || value.length !== ids.length) {
    throw new CatalogError(`${label}: expected ${ids.length} entries`);
  }
  for (let i = 0; i < ids.length; i += 1) {
    if (!isRecord(value[i]) || value[i].id !== ids[i]) {
      throw new CatalogError(`${label}: unexpected id at ${i}`);
    }
  }
}

export function parseCatalog(value: unknown): Catalog {
  if (!isRecord(value) || !isRecord(value.product)) {
    throw new CatalogError("catalog: missing product");
  }
  const product = value.product;
  if (
    typeof product.id !== "string" ||
    typeof product.name !== "string" ||
    typeof product.model !== "string"
  ) {
    throw new CatalogError("catalog: incomplete product");
  }
  expectIdList(value.parts, PART_IDS, "parts");
  expectIdList(value.finishes, FINISH_IDS, "finishes");
  expectIdList(value.sections, SECTION_IDS, "sections");
  return value as unknown as Catalog;
}

export interface CatalogClient {
  getCatalog(): Promise<Catalog>;
}

export function createCatalogClient(
  baseUrl: string,
  fetchImpl: typeof fetch = fetch,
): CatalogClient {
  const root = baseUrl.replace(/\/$/, "");
  return {
    async getCatalog() {
      const response = await fetchImpl(`${root}/catalog`);
      if (!response.ok) {
        throw new CatalogError(`catalog: HTTP ${response.status}`);
      }
      return parseCatalog(await response.json());
    },
  };
}
