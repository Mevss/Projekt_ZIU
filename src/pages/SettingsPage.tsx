// Ekran ustawien: przelacznik motywu jasny/ciemny.

import {
  Box,
  Typography,
  Card,
  CardContent,
  FormControlLabel,
  Switch,
} from "@mui/material";
import { useThemeMode } from "../context/ThemeModeContext";

export default function SettingsPage() {
  const { mode, toggleMode } = useThemeMode();

  return (
    <Box sx={{ maxWidth: 700, mx: "auto" }}>
      <Typography variant="h1" sx={{ mb: 2, textAlign: "center" }}>
        Ustawienia
      </Typography>

      {/* sekcja wygladu */}
      <Card>
        <CardContent>
          <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
            Wyglad
          </Typography>
          <FormControlLabel
            control={
              <Switch
                checked={mode === "dark"}
                onChange={toggleMode}
                inputProps={{ "aria-label": "Tryb ciemny" }}
              />
            }
            label="Tryb ciemny"
          />
        </CardContent>
      </Card>
    </Box>
  );
}
