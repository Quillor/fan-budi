import { useState, useEffect, type ReactNode } from "react";
import {
  ThemeContext,
  type ThemeMode,
  applyTheme,
  initTheme,
  getSystemIsDark,
} from "./themeStore";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(() => initTheme());
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem("fb-theme") as ThemeMode | null;
    const m = saved ?? "system";
    return m === "dark" || (m === "system" && getSystemIsDark());
  });

  /* Respond to system preference changes when mode === "system" */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      if (mode === "system") {
        setIsDark(e.matches);
        applyTheme("system");
      }
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [mode]);

  const setMode = (newMode: ThemeMode) => {
    localStorage.setItem("fb-theme", newMode);
    applyTheme(newMode);
    setModeState(newMode);
    setIsDark(newMode === "dark" || (newMode === "system" && getSystemIsDark()));
  };

  return (
    <ThemeContext.Provider value={{ mode, isDark, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
}
