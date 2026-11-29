import { useCallback, useEffect, useRef, useState } from "react";
import { createCatalogClient } from "@atelier/catalog-client";
import type { Catalog, SectionId } from "@atelier/contracts";
import { CameraViewer } from "@atelier/viewer";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8791";

export function App() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [section, setSection] = useState<SectionId>("overview");
  const [attempt, setAttempt] = useState(0);
  const sectionRefs = useRef(new Map<SectionId, HTMLElement>());

  useEffect(() => {
    let active = true;
    setError(null);
    createCatalogClient(API_URL)
      .getCatalog()
      .then((value) => {
        if (active) setCatalog(value);
      })
      .catch((cause: Error) => {
        if (active) setError(cause.message);
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  useEffect(() => {
    if (!catalog) return;
    const nodes = [...sectionRefs.current.values()];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const id = (visible.target as HTMLElement).dataset.section as SectionId;
          if (id) setSection(id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, [catalog]);

  const goToSection = useCallback((id: SectionId) => {
    setSection(id);
    sectionRefs.current.get(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const modelUrl = `${API_URL}/assets/rangefinder-luxe.glb`;

  return (
    <div className="site">
      <header className="site-head">
        <span className="site-mark">ATELIER</span>
        <span className="site-note">OBJECT STUDIES / 01</span>
      </header>

      <main className="site-main">
        <div className="site-viewer">
          {catalog ? (
            <CameraViewer
              modelUrl={modelUrl}
              parts={catalog.parts}
              finishes={catalog.finishes}
              sections={catalog.sections}
              onSectionChange={goToSection}
            />
          ) : (
            <div className="site-state" role="status">
              {error ? `CATALOG · ${error}` : "CATALOG · LOADING"}
              {error ? (
                <button type="button" onClick={() => setAttempt((value) => value + 1)}>
                  RETRY
                </button>
              ) : null}
            </div>
          )}
        </div>

        <div className="site-story">
          {catalog?.sections.map((item) => (
            <section
              key={item.id}
              data-section={item.id}
              data-active={section === item.id}
              ref={(node) => {
                if (node) sectionRefs.current.set(item.id, node);
                else sectionRefs.current.delete(item.id);
              }}
            >
              <span className="site-index">{item.index}</span>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </section>
          ))}
        </div>
      </main>

      <footer className="site-foot">
        <span>RANGEFINDER NO. 01</span>
        <span>{catalog?.product.subtitle ?? "ANALOG INSTRUMENT"}</span>
      </footer>
    </div>
  );
}
