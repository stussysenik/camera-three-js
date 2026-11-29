"use dom";

import { CameraViewer } from "@atelier/viewer";
import type { Catalog } from "@atelier/contracts";
import type { DOMProps } from "expo/dom";

interface Props {
  modelUrl: string;
  catalog: Catalog;
  dom?: DOMProps;
}

const resetCss = `
  html, body { margin: 0; padding: 0; background: #f5f5f3; }
  #root { min-height: 100%; }
`;

export default function CameraSurface({ modelUrl, catalog, dom: _dom }: Props) {
  return (
    <>
      <style>{resetCss}</style>
      <CameraViewer
        modelUrl={modelUrl}
        parts={catalog.parts}
        finishes={catalog.finishes}
        sections={catalog.sections}
      />
    </>
  );
}
