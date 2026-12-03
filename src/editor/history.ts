export interface History<T> { past: T[]; present: T; future: T[]; tag?: string }

const LIMIT = 100;

export const createHistory = <T>(present: T): History<T> => ({ past: [], present, future: [] });

export const commit = <T>(h: History<T>, next: T, tag?: string): History<T> => {
  if (next === h.present) return h;
  if (tag && tag === h.tag) return { ...h, present: next, future: [] };
  return { past: [...h.past, h.present].slice(-LIMIT), present: next, future: [], tag };
};

export const undo = <T>(h: History<T>): History<T> =>
  h.past.length
    ? { past: h.past.slice(0, -1), present: h.past[h.past.length - 1], future: [h.present, ...h.future] }
    : h;

export const redo = <T>(h: History<T>): History<T> =>
  h.future.length
    ? { past: [...h.past, h.present], present: h.future[0], future: h.future.slice(1) }
    : h;
