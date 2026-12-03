import { create } from "zustand";
import { History, commit, createHistory, redo, undo } from "../editor/history";
import { Character, Message, Panel, Project, duplicatePanel, removeCharacter, snap, uid } from "../editor/model";
import { loadDraft, saveDraft } from "../lib/storage";

export type Tab = "panel" | "cast";
export interface View { x: number; y: number; zoom: number }

export const MIN_ZOOM = 0.25;
export const MAX_ZOOM = 2;

interface StudioState {
  history: History<Project>;
  selectedId?: string;
  view: View;
  tab: Tab;
  status: string;

  setStatus: (status: string) => void;
  setTab: (tab: Tab) => void;
  select: (id?: string) => void;
  setView: (patch: Partial<View> | ((v: View) => Partial<View>)) => void;
  zoomBy: (delta: number) => void;
  resetView: () => void;

  undo: () => void;
  redo: () => void;

  addPanel: () => void;
  duplicateSelected: () => void;
  deleteSelected: () => void;
  movePanel: (id: string, x: number, y: number) => void;
  editPanel: (id: string, patch: Partial<Omit<Panel, "id" | "messages">>, tag?: string) => void;

  addMessage: (panelId: string) => void;
  editMessage: (panelId: string, messageId: string, patch: Partial<Omit<Message, "id">>, tag?: string) => void;
  deleteMessage: (panelId: string, messageId: string) => void;

  addCharacter: () => void;
  editCharacter: (id: string, patch: Partial<Omit<Character, "id">>) => void;
  removeCharacter: (id: string) => void;
}

export const useStudio = create<StudioState>()((set, get) => {
  const initial = createHistory(loadDraft());
  const change = (fn: (p: Project) => Project, tag?: string) =>
    set((s) => ({ history: commit(s.history, fn(s.history.present), tag) }));
  const mapPanel = (id: string, fn: (p: Panel) => Panel) => (p: Project): Project => ({
    ...p,
    panels: p.panels.map((x) => (x.id === id ? fn(x) : x)),
  });

  return {
    history: initial,
    selectedId: initial.present.panels[0]?.id,
    view: { x: 0, y: 0, zoom: 1 },
    tab: "panel",
    status: "Saved",

    setStatus: (status) => set({ status }),
    setTab: (tab) => set({ tab }),
    select: (selectedId) => set({ selectedId }),
    setView: (patch) => set((s) => ({ view: { ...s.view, ...(typeof patch === "function" ? patch(s.view) : patch) } })),
    zoomBy: (delta) => set((s) => ({ view: { ...s.view, zoom: Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, s.view.zoom + delta)) } })),
    resetView: () => set({ view: { x: 0, y: 0, zoom: 1 } }),

    undo: () => set((s) => ({ history: undo(s.history) })),
    redo: () => set((s) => ({ history: redo(s.history) })),

    addPanel: () => {
      const id = uid();
      const { view } = get();
      change((p) => ({
        ...p,
        panels: [...p.panels, {
          id, title: "New chat", povId: p.cast[0].id, seen: false, messages: [],
          x: snap(60 - view.x / view.zoom), y: snap(60 - view.y / view.zoom),
        }],
      }));
      set({ selectedId: id, tab: "panel" });
    },
    duplicateSelected: () => {
      const id = get().selectedId;
      if (!id) return;
      const before = get().history.present.panels.length;
      change((p) => duplicatePanel(p, id));
      const panels = get().history.present.panels;
      if (panels.length > before) set({ selectedId: panels[panels.length - 1].id });
    },
    deleteSelected: () => {
      const id = get().selectedId;
      if (!id) return;
      change((p) => ({ ...p, panels: p.panels.filter((x) => x.id !== id) }));
      set({ selectedId: undefined });
    },
    movePanel: (id, x, y) => change(mapPanel(id, (p) => ({ ...p, x, y }))),
    editPanel: (id, patch, tag) => change(mapPanel(id, (p) => ({ ...p, ...patch })), tag),

    addMessage: (panelId) =>
      change(mapPanel(panelId, (p) => ({
        ...p,
        messages: [...p.messages, { id: uid(), senderId: p.povId, text: "New message", time: "12:00 PM" }],
      }))),
    editMessage: (panelId, messageId, patch, tag) =>
      change(mapPanel(panelId, (p) => ({
        ...p,
        messages: p.messages.map((m) => (m.id === messageId ? { ...m, ...patch } : m)),
      })), tag),
    deleteMessage: (panelId, messageId) =>
      change(mapPanel(panelId, (p) => ({ ...p, messages: p.messages.filter((m) => m.id !== messageId) }))),

    addCharacter: () =>
      change((p) => ({ ...p, cast: [...p.cast, { id: uid(), name: "New character", color: "#e0679a" }] })),
    editCharacter: (id, patch) =>
      change((p) => ({ ...p, cast: p.cast.map((c) => (c.id === id ? { ...c, ...patch } : c)) }), `cast-${id}`),
    removeCharacter: (id) => change((p) => removeCharacter(p, id)),
  };
});

export const selectProject = (s: StudioState) => s.history.present;
export const selectSelectedPanel = (s: StudioState) => s.history.present.panels.find((p) => p.id === s.selectedId);

// Autosave: runs whenever the project itself changes (not on selection or view changes).
if (typeof window !== "undefined") {
  useStudio.subscribe((state, prev) => {
    if (state.history.present === prev.history.present) return;
    useStudio.getState().setStatus(saveDraft(state.history.present) ? "Saved" : "Save failed: browser storage is full or blocked");
  });
}
