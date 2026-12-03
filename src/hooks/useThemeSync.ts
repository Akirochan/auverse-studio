import { useEffect } from "react";
import { applyTheme, useTheme } from "../store/useTheme";

/** Keeps <html class="dark"> in step with the chosen theme, and with the OS when set to "system". */
export function useThemeSync() {
  const theme = useTheme((s) => s.theme);
  useEffect(() => {
    applyTheme(theme);
    if (theme !== "system") return;
    const query = matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system");
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [theme]);
}
