// Pasek statystyk nad lista zadan: ile jest wszystkich, aktywnych i ukonczonych.
// To wizualne podsumowanie, ktore od razu pokazuje stan listy.

import { Box, Paper, Typography } from "@mui/material";

interface Props {
  total: number;
  active: number;
  completed: number;
}

// pojedyncza kafelka statystyki
function StatCard({
  value,
  label,
  color,
}: {
  value: number;
  label: string;
  color: string;
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        flex: 1,
        p: 2,
        borderRadius: 3,
        textAlign: "center",
        border: 1,
        borderColor: "divider",
        // delikatny kolorowy akcent na gorze kafelka
        borderTop: 4,
        borderTopColor: color,
      }}
    >
      <Typography variant="h4" component="p" fontWeight={700}>
        {value}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
    </Paper>
  );
}

export default function StatsBar({ total, active, completed }: Props) {
  return (
    <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
      <StatCard value={total} label="Wszystkie" color="primary.main" />
      <StatCard value={active} label="Aktywne" color="warning.main" />
      <StatCard value={completed} label="Ukonczone" color="success.main" />
    </Box>
  );
}
