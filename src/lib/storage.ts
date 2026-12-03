import { Project, initialProject, isProject } from "../editor/model";

export const DRAFT_KEY = "auverse.draft";

/** Loads the saved draft, falling back to the starter project. Corrupt drafts are kept as a backup. */
export function loadDraft(): Project {
  if (typeof window === "undefined") return initialProject();
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isProject(parsed)) return parsed;
      localStorage.setItem(`${DRAFT_KEY}.backup`, raw);
    }
  } catch { /* storage unavailable or corrupt: start fresh */ }
  return initialProject();
}

export function saveDraft(project: Project): boolean {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(project));
    return true;
  } catch {
    return false;
  }
}
