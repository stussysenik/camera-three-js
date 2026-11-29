import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import type { Finish, Part, Section, SectionId } from "@atelier/contracts";
import { ViewerScene } from "./scene";
import { initialViewerState, viewerReducer } from "./state";
import { viewerCss } from "./styles";

export interface CameraViewerProps {
  modelUrl: string;
  parts: Part[];
  finishes: Finish[];
  sections?: Section[];
  reducedMotion?: boolean;
  onPartSelect?: (part: string | null) => void;
  onSectionChange?: (section: SectionId) => void;
  dom?: unknown;
}

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
}

export function CameraViewer({
  modelUrl,
  parts,
  finishes,
  sections = [],
  reducedMotion,
  onPartSelect,
  onSectionChange,
  dom: _dom,
}: CameraViewerProps) {
  const [state, dispatch] = useReducer(viewerReducer, initialViewerState);
  const [systemReduced, setSystemReduced] = useState(prefersReducedMotion);
  const [attempt, setAttempt] = useState(0);
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<ViewerScene | null>(null);
  const selectRef = useRef(onPartSelect);
  const sectionRef = useRef(onSectionChange);
  selectRef.current = onPartSelect;
  sectionRef.current = onSectionChange;

  const motion = reducedMotion ?? systemReduced;

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => setSystemReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const element = mountRef.current;
    if (!element) return;
    let scene: ViewerScene;
    try {
      scene = new ViewerScene(
        element,
        {
          onLoad: () => dispatch({ type: "loaded" }),
          onProgress: (value) => dispatch({ type: "progress", value }),
          onError: (message) => dispatch({ type: "failed", message }),
          onPick: (part) => {
            dispatch({ type: "focus", part });
            selectRef.current?.(part);
          },
        },
        motion,
      );
    } catch (error) {
      dispatch({ type: "failed", message: `webgl: ${(error as Error).message}` });
      return;
    }
    sceneRef.current = scene;
    scene.load(modelUrl);
    return () => {
      scene.dispose();
      if (sceneRef.current === scene) sceneRef.current = null;
    };
  }, [modelUrl, attempt, motion]);

  useEffect(() => {
    sceneRef.current?.setSection(state.section);
  }, [state.section]);

  useEffect(() => {
    sceneRef.current?.setFocus(state.focusedPart);
  }, [state.focusedPart, state.section]);

  useEffect(() => {
    sceneRef.current?.setExploded(state.exploded);
  }, [state.exploded]);

  useEffect(() => {
    const finish = finishes.find((item) => item.id === state.finish);
    if (finish) sceneRef.current?.setFinish(finish.body);
  }, [state.finish, finishes]);

  const focus = useCallback(
    (part: string | null) => {
      const id = parts.find((item) => item.id === part)?.id ?? null;
      dispatch({ type: "focus", part: id });
      selectRef.current?.(id);
    },
    [parts],
  );

  const selectSection = useCallback((id: SectionId) => {
    dispatch({ type: "section", section: id });
    sectionRef.current?.(id);
  }, []);

  return (
    <div className="atelier" data-status={state.status}>
      <style>{viewerCss}</style>
      <header className="atelier-top">
        <span className="atelier-mark">ATELIER</span>
        <span className="atelier-state" data-status={state.status}>
          {state.status.toUpperCase()}
          {state.status === "loading" ? ` · ${state.progress}%` : ""}
        </span>
      </header>

      <div className="atelier-grid">
        <div className="atelier-stage">
          <div className="atelier-canvas" ref={mountRef} />
          {state.status === "loading" ? (
            <div className="atelier-veil" role="status">
              <span>LOADING MODEL</span>
              <span className="atelier-progress">
                <span style={{ width: `${state.progress}%` }} />
              </span>
            </div>
          ) : null}
          {state.status === "error" ? (
            <div className="atelier-veil" role="alert">
              <span>{state.error ?? "VIEWER UNAVAILABLE"}</span>
              <button
                type="button"
                onClick={() => {
                  dispatch({ type: "retry" });
                  setAttempt((value) => value + 1);
                }}
              >
                RETRY
              </button>
            </div>
          ) : null}
          {state.status === "ready" ? (
            <div className="atelier-hint">DRAG TO ORBIT · SCROLL TO ZOOM</div>
          ) : null}
        </div>

        <aside className="atelier-parts" aria-label="Viewer controls">
          <div className="atelier-label">PARTS · {parts.length}</div>
          {parts.map((part) => (
            <button
              type="button"
              key={part.id}
              className="atelier-row"
              aria-pressed={state.focusedPart === part.id}
              title={part.description}
              onClick={() => focus(state.focusedPart === part.id ? null : part.id)}
            >
              <span>{part.label}</span>
              <small>{part.id === state.focusedPart ? "FOCUS" : "·"}</small>
            </button>
          ))}

          <div className="atelier-label">FINISH</div>
          {finishes.map((finish) => (
            <button
              type="button"
              key={finish.id}
              className="atelier-row"
              aria-pressed={state.finish === finish.id}
              onClick={() => dispatch({ type: "finish", finish: finish.id })}
            >
              <span>{finish.label}</span>
              <small>{finish.id === state.finish ? "ON" : "·"}</small>
            </button>
          ))}

          <div className="atelier-label">ASSEMBLY</div>
          <button
            type="button"
            className="atelier-action"
            aria-pressed={state.exploded}
            onClick={() => dispatch({ type: "explode" })}
          >
            {state.exploded ? "ASSEMBLE" : "EXPLODE"}
          </button>
          <button
            type="button"
            className="atelier-action"
            onClick={() => dispatch({ type: "reset" })}
          >
            RESET
          </button>
        </aside>
      </div>

      <nav className="atelier-nav" aria-label="Sections">
        {sections.map((section) => (
          <button
            type="button"
            key={section.id}
            aria-current={state.section === section.id}
            onClick={() => selectSection(section.id)}
          >
            {section.index} {section.title}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default CameraViewer;
