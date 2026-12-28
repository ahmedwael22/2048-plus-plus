import { useEffect, useState } from "react";
import { read, write } from "./storage.ts";

export type Theme = "light" | "dark";

const THEME_KEY = "2048.theme";

export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(loadTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    write(THEME_KEY, next);
    setTheme(next);
  };
  return [theme, toggle];
}

/** Follows the device until the player picks a theme. */
function loadTheme(): Theme {
  const saved = read(THEME_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
