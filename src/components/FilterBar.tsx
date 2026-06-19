// Pasek z filtrami (wszystkie / aktywne / ukonczone) oraz polem wyszukiwania.

import { Box, ToggleButton, ToggleButtonGroup, TextField } from "@mui/material";
import type { FilterType } from "../types/task";

interface Props {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

export default function FilterBar({
  filter,
  onFilterChange,
  search,
  onSearchChange,
}: Props) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
        mb: 2,
      }}
    >
      {/* przyciski filtra - tylko jeden moze byc aktywny */}
      <ToggleButtonGroup
        value={filter}
        exclusive
        onChange={(_, value) => value && onFilterChange(value)}
        aria-label="Filtr zadan"
        size="small"
        // na mobile wysrodkowane, na desktopie po lewej
        sx={{ alignSelf: { xs: "center", sm: "auto" } }}
      >
        <ToggleButton value="all">Wszystkie</ToggleButton>
        <ToggleButton value="active">Aktywne</ToggleButton>
        <ToggleButton value="completed">Ukonczone</ToggleButton>
      </ToggleButtonGroup>

      {/* pole wyszukiwania po tytule */}
      <TextField
        size="small"
        label="Szukaj zadania"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        sx={{ flexGrow: 1 }}
      />
    </Box>
  );
}
