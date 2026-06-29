import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

type Theme = "dark" | "light";
interface Ctx {
  theme: Theme;
  toggle: () => void;
  animations: boolean;
  setAnimations: (v: boolean) => void;
}

const ThemeCtx = createContext<Ctx>({ theme: "dark", toggle: () => {}, animations: true, setAnimations: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem("journeylens.theme") as Theme) || "dark");
  const [animations, setAnim] = useState<boolean>(() => localStorage.getItem("journeylens.anim") !== "off");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    localStorage.setItem("journeylens.theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", !animations);
    localStorage.setItem("journeylens.anim", animations ? "on" : "off");
  }, [animations]);

  return (
    <ThemeCtx.Provider value={{ theme, toggle: () => setTheme((t) => (t === "dark" ? "light" : "dark")), animations, setAnimations: setAnim }}>
      {children}
    </ThemeCtx.Provider>
  );
}

export const useTheme = () => useContext(ThemeCtx);
