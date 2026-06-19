// Ekran profilu. Pokazuje imie i email zapisane po rejestracji.
// Gdy nikt nie jest zalogowany, zacheca do rejestracji.

import { Box, Typography, Card, CardContent, Stack, Button } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, clearUser } from "../utils/user";

export default function ProfilePage() {
  const navigate = useNavigate();
  // profil zapisany w localStorage (null gdy nikt nie jest zalogowany)
  const [user, setUser] = useState(() => getUser());

  // wylogowanie - czyscimy profil i wracamy na liste
  function handleLogout() {
    clearUser();
    setUser(null);
    navigate("/");
  }

  return (
    <Box sx={{ maxWidth: 700, mx: "auto" }}>
      <Typography variant="h1" sx={{ mb: 2, textAlign: "center" }}>
        Profil
      </Typography>

      <Card>
        <CardContent>
          {user ? (
            // zalogowany - pokazujemy dane i przycisk wyloguj
            <Stack spacing={1.5} alignItems="center">
              <Typography variant="body1">
                <strong>Imie:</strong> {user.name}
              </Typography>
              <Typography variant="body1">
                <strong>Email:</strong> {user.email}
              </Typography>
              <Button
                variant="outlined"
                color="error"
                onClick={handleLogout}
                sx={{ mt: 1, width: { xs: "100%", sm: 240 } }}
              >
                Wyloguj
              </Button>
            </Stack>
          ) : (
            // brak profilu - zachecamy do rejestracji
            <Stack spacing={1.5} alignItems="center">
              <Typography variant="body1" color="text.secondary">
                Nie jestes zalogowany.
              </Typography>
              <Button
                variant="contained"
                onClick={() => navigate("/register")}
                sx={{ width: { xs: "100%", sm: 240 } }}
              >
                Zarejestruj sie
              </Button>
            </Stack>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
