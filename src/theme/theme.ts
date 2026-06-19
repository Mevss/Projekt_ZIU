// Motyw MUI w dwoch wariantach: jasny i ciemny.
// Kolory pochodza z design systemu z laboratorium (Lab 3).

import { createTheme } from "@mui/material/styles";
import type { PaletteMode } from "@mui/material";

// funkcja zwraca gotowy motyw dla wybranego trybu (light lub dark)
export function buildTheme(mode: PaletteMode) {
  const isLight = mode === "light";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isLight ? "#1E40AF" : "#60A5FA",
      },
      background: {
        default: isLight ? "#FFFFFF" : "#0F172A",
        paper: isLight ? "#F8FAFC" : "#1E293B",
      },
      text: {
        primary: isLight ? "#111827" : "#F9FAFB",
        secondary: isLight ? "#6B7280" : "#9CA3AF",
      },
      error: {
        main: isLight ? "#DC2626" : "#F87171",
      },
      success: {
        main: isLight ? "#059669" : "#34D399",
      },
    },
    typography: {
      fontFamily: "Inter, system-ui, Arial, sans-serif",
      // fluid typography - naglowek skaluje sie z szerokoscia ekranu
      h1: { fontWeight: 700, fontSize: "clamp(1.75rem, 4vw, 2.5rem)" },
      h2: { fontWeight: 700, fontSize: "clamp(1.5rem, 3vw, 2rem)" },
      h3: { fontWeight: 600, fontSize: "clamp(1.25rem, 2.5vw, 1.5rem)" },
      button: { textTransform: "none", fontWeight: 600 },
    },
    shape: {
      borderRadius: 8,
    },
    components: {
      // karty maja wieksze zaokraglenie i delikatny cien
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          },
        },
      },
    },
  });
}
