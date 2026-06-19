// Proste komponenty pokazujace stany: ladowanie, blad i pusta lista.
// Trzymamy je razem, bo sa krotkie i powiazane.

import { Box, Typography, Button, CircularProgress, Alert } from "@mui/material";

// stan ladowania - krecace sie kolko
export function LoadingState() {
  return (
    <Box
      sx={{ display: "flex", justifyContent: "center", py: 6 }}
      role="status"
      aria-live="polite"
    >
      <CircularProgress aria-label="Ladowanie zadan" />
    </Box>
  );
}

// stan bledu - komunikat + przycisk ponownej proby
export function ErrorBanner({ onRetry }: { onRetry?: () => void }) {
  return (
    <Alert
      severity="error"
      role="alert"
      sx={{ my: 2 }}
      action={
        onRetry && (
          <Button color="inherit" size="small" onClick={onRetry}>
            Sprobuj ponownie
          </Button>
        )
      }
    >
      Nie udalo sie polaczyc z serwerem. Sprawdz czy backend jest uruchomiony.
    </Alert>
  );
}

// pusta lista - gdy nie ma zadnych zadan do pokazania
export function EmptyState({ message }: { message: string }) {
  return (
    <Box sx={{ textAlign: "center", py: 6 }}>
      <Typography variant="body1" color="text.secondary">
        {message}
      </Typography>
    </Box>
  );
}
