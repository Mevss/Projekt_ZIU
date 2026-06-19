// Wspolny szkielet strony.
// Mobile: gorny pasek nawigacji (AppBar) - bez zmian.
// Desktop (md+): staly sidebar po lewej stronie zamiast gornego paska.

import { type ReactNode } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Button,
  Divider,
} from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import SettingsIcon from "@mui/icons-material/Settings";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import PersonIcon from "@mui/icons-material/Person";
import { Link, useLocation } from "react-router-dom";
import { useThemeMode } from "../context/ThemeModeContext";
import { getUser } from "../utils/user";

const SIDEBAR_WIDTH = 220;

export default function AppLayout({ children }: { children: ReactNode }) {
  const { mode, toggleMode } = useThemeMode();
  const location = useLocation();

  const user = getUser();

  const navLinks = [
    { label: "Zadania", path: "/", icon: <FormatListBulletedIcon /> },
    user
      ? { label: "Profil", path: "/profile", icon: <PersonIcon /> }
      : { label: "Rejestracja", path: "/register", icon: <PersonAddIcon /> },
    { label: "Ustawienia", path: "/settings", icon: <SettingsIcon /> },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      {/* skip link - pierwszy element, pojawia sie po wejsciu Tab */}
      <Box
        component="a"
        href="#main"
        sx={{
          position: "absolute",
          left: 8,
          top: -48,
          zIndex: 2000,
          px: 2,
          py: 1,
          borderRadius: 1,
          bgcolor: "primary.main",
          color: "primary.contrastText",
          "&:focus": { top: 8 },
        }}
      >
        Przejdz do tresci
      </Box>

      {/* ── MOBILE: gorny AppBar (ukryty na desktop) ── */}
      <AppBar
        position="sticky"
        elevation={1}
        sx={{ display: { md: "none" } }}
      >
        <Toolbar sx={{ gap: { xs: 0.5, sm: 1 } }}>
          <Box
            component={Link}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <Box
              component="img"
              src="/logo.svg"
              alt=""
              aria-hidden="true"
              sx={{
                width: 28,
                height: 28,
                bgcolor: "common.white",
                borderRadius: 1,
                p: 0.25,
              }}
            />
            <Typography
              variant="h6"
              component="span"
              sx={{ fontWeight: 700, display: { xs: "none", sm: "block" } }}
            >
              Zadania
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <Box
            component="nav"
            aria-label="Glowna nawigacja"
            sx={{ display: "flex", gap: { xs: 0, sm: 0.5 } }}
          >
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Button
                  key={link.path}
                  component={Link}
                  to={link.path}
                  color="inherit"
                  size="small"
                  aria-label={link.label}
                  aria-current={active ? "page" : undefined}
                  sx={{
                    minWidth: { xs: 40, sm: "auto" },
                    px: { xs: 1, sm: 1.5 },
                    fontWeight: active ? 700 : 400,
                    bgcolor: active ? "rgba(255,255,255,0.16)" : "transparent",
                    "&:hover": { bgcolor: "rgba(255,255,255,0.10)" },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    {link.icon}
                    <Box
                      component="span"
                      sx={{ display: { xs: "none", sm: "inline" } }}
                    >
                      {link.label}
                    </Box>
                  </Box>
                </Button>
              );
            })}
          </Box>

          <IconButton
            color="inherit"
            onClick={toggleMode}
            aria-label="Przelacz tryb kolorow"
            sx={{ ml: { xs: 0, sm: 0.5 } }}
          >
            {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* ── DESKTOP: sidebar po lewej (ukryty na mobile) ── */}
      <Box
        component="nav"
        aria-label="Glowna nawigacja"
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          width: SIDEBAR_WIDTH,
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          bgcolor: "primary.main",
          color: "primary.contrastText",
          zIndex: 1200,
          py: 2,
          px: 1.5,
        }}
      >
        {/* logo + tytul */}
        <Box
          component={Link}
          to="/"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            textDecoration: "none",
            color: "primary.contrastText",
            px: 1,
            py: 0.75,
            mb: 1,
            borderRadius: 2,
            "&:hover": { bgcolor: "rgba(255,255,255,0.10)" },
          }}
        >
          <Box
            component="img"
            src="/logo.svg"
            alt=""
            aria-hidden="true"
            sx={{
              width: 32,
              height: 32,
              bgcolor: "primary.main",
              borderRadius: 1,
              p: 0.25,
            }}
          />
          <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
            Zadania
          </Typography>
        </Box>

        <Divider sx={{ mb: 1.5, borderColor: "rgba(255,255,255,0.20)" }} />

        {/* linki nawigacji */}
        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
          }}
        >
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Button
                key={link.path}
                component={Link}
                to={link.path}
                fullWidth
                size="medium"
                aria-current={active ? "page" : undefined}
                sx={{
                  justifyContent: "flex-start",
                  gap: 1.5,
                  px: 2,
                  py: 1,
                  fontWeight: active ? 700 : 400,
                  color: "primary.contrastText",
                  bgcolor: active ? "rgba(255,255,255,0.16)" : "transparent",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.10)" },
                  borderRadius: 2,
                  textTransform: "none",
                  fontSize: "0.95rem",
                }}
              >
                {link.icon}
                {link.label}
              </Button>
            );
          })}
        </Box>

        <Divider sx={{ mb: 1.5, borderColor: "rgba(255,255,255,0.20)" }} />

        {/* przelacznik jasny/ciemny na dole sidebara */}
        <Button
          fullWidth
          size="medium"
          onClick={toggleMode}
          aria-label="Przelacz tryb kolorow"
          sx={{
            justifyContent: "flex-start",
            gap: 1.5,
            px: 2,
            py: 1,
            color: "primary.contrastText",
            "&:hover": { bgcolor: "rgba(255,255,255,0.10)" },
            borderRadius: 2,
            textTransform: "none",
            fontSize: "0.95rem",
          }}
        >
          {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
          {mode === "light" ? "Tryb ciemny" : "Tryb jasny"}
        </Button>
      </Box>

      {/* ── TRESC ── */}
      <Box
        component="main"
        id="main"
        // tabIndex -1 sprawia, ze skip link realnie przenosi fokus tutaj
        // (bez tego klikniecie linku tylko przewija strone, nie zmienia fokusu)
        tabIndex={-1}
        sx={{
          ml: { md: `${SIDEBAR_WIDTH}px` },
          px: { xs: 2, md: 4 },
          py: 3,
          // bez widocznej ramki na samym kontenerze tresci po przeniesieniu fokusu
          outline: "none",
        }}
      >
        <Box sx={{ maxWidth: 1280, mx: "auto" }}>{children}</Box>
      </Box>
    </Box>
  );
}
