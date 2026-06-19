// Kontekst trybu kolorystycznego (jasny / ciemny).
// Wybor zapamietujemy w localStorage, zeby przetrwal odswiezenie strony.

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import type { PaletteMode } from "@mui/material";
import { buildTheme } from "../theme/theme";

interface ThemeModeContextValue {
  mode: PaletteMode;
  toggleMode: () => void;
}

const ThemeModeContext = createContext<ThemeModeContextValue | undefined>(
  undefined
);

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  // odczyt zapisanego trybu, domyslnie jasny
  const [mode, setMode] = useState<PaletteMode>(() => {
    const saved = localStorage.getItem("theme-mode");
    return saved === "dark" ? "dark" : "light";
  });

  // przelaczenie i zapis wyboru
  function toggleMode() {
    setMode((prev) => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("theme-mode", next);
      return next;
    });
  }

  // budujemy motyw tylko gdy zmieni sie tryb
  const theme = useMemo(() => buildTheme(mode), [mode]);

  return (
    <ThemeModeContext.Provider value={{ mode, toggleMode }}>
      <ThemeProvider theme={theme}>
        {/* CssBaseline ustawia spojne style bazowe i kolor tla */}
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) {
    throw new Error("useThemeMode musi byc uzyte wewnatrz ThemeModeProvider");
  }
  return ctx;
}
