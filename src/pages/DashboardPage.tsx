// Glowny ekran z lista zadan, statystykami, filtrami i przyciskiem dodawania.

import { useMemo, useState } from "react";
import { Box, Typography, Fab } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import type { FilterType } from "../types/task";
import FilterBar from "../components/FilterBar";
import TaskList from "../components/TaskList";
import StatsBar from "../components/StatsBar";
import { LoadingState, ErrorBanner, EmptyState } from "../components/StatusViews";
import { getUser } from "../utils/user";

export default function DashboardPage() {
  const { tasks, status, reload, toggleTask, removeTask } = useTasks();
  const navigate = useNavigate();

  // stan filtra i wyszukiwania - lokalny, bo dotyczy tylko tego ekranu
  const [filter, setFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");

  // imie z profilu (jesli ktos sie zarejestrowal) - do powitania
  const name = getUser()?.name;

  // lista po zastosowaniu filtra i frazy wyszukiwania
  const visibleTasks = useMemo(() => {
    return tasks
      .filter((t) => {
        if (filter === "active") return !t.completed;
        if (filter === "completed") return t.completed;
        return true;
      })
      .filter((t) =>
        t.title.toLowerCase().includes(search.trim().toLowerCase())
      );
  }, [tasks, filter, search]);

  // liczby do statystyk
  const completedCount = tasks.filter((t) => t.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <Box>
      <Typography variant="h1" sx={{ mb: 0.5 }}>
        {name ? `Czesc, ${name}` : "Twoje zadania"}
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 3 }}
        role="status"
        aria-live="polite"
      >
        Masz {activeCount} aktywnych zadan do zrobienia.
      </Typography>

      {/* podsumowanie liczbowe pokazujemy gdy dane sa juz zaladowane */}
      {status === "success" && (
        <StatsBar
          total={tasks.length}
          active={activeCount}
          completed={completedCount}
        />
      )}

      <FilterBar
        filter={filter}
        onFilterChange={setFilter}
        search={search}
        onSearchChange={setSearch}
      />

      {/* w zaleznosci od stanu pokazujemy rozna tresc */}
      {status === "loading" && <LoadingState />}
      {status === "error" && <ErrorBanner onRetry={reload} />}
      {status === "success" && visibleTasks.length === 0 && (
        <EmptyState message="Brak zadan do wyswietlenia. Dodaj pierwsze zadanie." />
      )}
      {status === "success" && visibleTasks.length > 0 && (
        <TaskList
          tasks={visibleTasks}
          onToggle={toggleTask}
          onDelete={removeTask}
        />
      )}

      {/* przycisk dodawania (FAB) w prawym dolnym rogu */}
      <Fab
        color="primary"
        aria-label="Dodaj zadanie"
        onClick={() => navigate("/task/new")}
        sx={{ position: "fixed", bottom: 24, right: 24 }}
      >
        <AddIcon />
      </Fab>
    </Box>
  );
}
