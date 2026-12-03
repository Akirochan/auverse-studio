import { create } from "zustand";

export type Theme = "system" | "light" | "dark";
export const THEME_KEY = "auverse.theme";
const ORDER: Theme[] = ["system", "light", "dark"];

const read = (): Theme => {
  try {
    const v = localStorage.getItem(THEME_KEY);
    if (v === "light" || v === "dark" || v === "system") return v;
  } catch { /* storage blocked */ }
  return "system";
};

export function applyTheme(theme: Theme) {
  const dark = theme === "dark" || (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

interface ThemeState { theme: Theme; cycle: () => void }

export const useTheme = create<ThemeState>()((set, get) => ({
  theme: typeof window === "undefined" ? "system" : read(),
  cycle: () => {
    const theme = ORDER[(ORDER.indexOf(get().theme) + 1) % ORDER.length];
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* storage blocked */ }
    applyTheme(theme);
    set({ theme });
  },
}));
