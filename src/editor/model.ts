export interface Character { id: string; name: string; color: string }
export interface Message { id: string; senderId: string; text: string; time: string }
export interface Panel { id: string; title: string; x: number; y: number; povId: string; seen: boolean; messages: Message[] }
export interface Project { version: 1; cast: Character[]; panels: Panel[] }

export const GRID = 20;
export const PANEL_WIDTH = 320;
export const snap = (value: number) => Math.round(value / GRID) * GRID;
export const uid = () => Math.random().toString(36).slice(2, 10);

export const initialProject = (): Project => ({
  version: 1,
  cast: [
    { id: "a", name: "Mira", color: "#8b7cff" },
    { id: "b", name: "Jules", color: "#2fbf9b" },
  ],
  panels: [{
    id: "p1", title: "Late night", x: 40, y: 40, povId: "a", seen: true,
    messages: [
      { id: "m1", senderId: "b", text: "are you still awake?", time: "11:48 PM" },
      { id: "m2", senderId: "a", text: "unfortunately. why", time: "11:49 PM" },
    ],
  }],
});

export const duplicatePanel = (project: Project, id: string): Project => {
  const source = project.panels.find((p) => p.id === id);
  if (!source) return project;
  const copy: Panel = {
    ...source, id: uid(), x: source.x + GRID * 2, y: source.y + GRID * 2,
    messages: source.messages.map((m) => ({ ...m, id: uid() })),
  };
  return { ...project, panels: [...project.panels, copy] };
};

export const removeCharacter = (project: Project, id: string): Project => {
  if (project.cast.length <= 1) return project;
  const cast = project.cast.filter((c) => c.id !== id);
  return {
    ...project,
    cast,
    panels: project.panels.map((p) => ({
      ...p,
      povId: p.povId === id ? cast[0].id : p.povId,
      messages: p.messages.filter((m) => m.senderId !== id),
    })),
  };
};

export const isProject = (value: unknown): value is Project => {
  const p = value as Project | null;
  return !!p && p.version === 1 && Array.isArray(p.cast) && p.cast.length > 0 && Array.isArray(p.panels);
};
