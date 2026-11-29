import type { FinishId, PartId, SectionId } from "@atelier/contracts";

export type ViewerStatus = "loading" | "ready" | "error";

export interface ViewerState {
  status: ViewerStatus;
  progress: number;
  error: string | null;
  focusedPart: PartId | null;
  exploded: boolean;
  finish: FinishId;
  section: SectionId;
}

export type ViewerEvent =
  | { type: "progress"; value: number }
  | { type: "loaded" }
  | { type: "failed"; message: string }
  | { type: "retry" }
  | { type: "focus"; part: PartId | null }
  | { type: "explode" }
  | { type: "reset" }
  | { type: "finish"; finish: FinishId }
  | { type: "section"; section: SectionId };

export const initialViewerState: ViewerState = {
  status: "loading",
  progress: 0,
  error: null,
  focusedPart: null,
  exploded: false,
  finish: "obsidian",
  section: "overview",
};

export function viewerReducer(state: ViewerState, event: ViewerEvent): ViewerState {
  switch (event.type) {
    case "progress":
      return state.status === "loading" ? { ...state, progress: event.value } : state;
    case "loaded":
      return { ...state, status: "ready", progress: 100, error: null };
    case "failed":
      return { ...state, status: "error", error: event.message };
    case "retry":
      return { ...initialViewerState };
    case "focus":
      return { ...state, focusedPart: event.part };
    case "explode":
      return { ...state, exploded: !state.exploded };
    case "reset":
      return {
        ...state,
        focusedPart: null,
        exploded: false,
        finish: "obsidian",
        section: "overview",
      };
    case "finish":
      return { ...state, finish: event.finish };
    case "section":
      return { ...state, section: event.section };
    default:
      return state;
  }
}
