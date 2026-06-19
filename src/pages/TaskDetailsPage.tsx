// Ekran szczegolow jednego zadania.
// Dane bierzemy z globalnej listy po id z adresu URL.

import { Box, Typography, Chip, Button, Stack, Card, CardContent } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useParams, useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import { priorityLabel, priorityColor } from "../utils/priority";
import { EmptyState } from "../components/StatusViews";

export default function TaskDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, removeTask } = useTasks();

  // szukamy zadania po id
  const task = tasks.find((t) => t.id === id);

  // gdy nie ma takiego zadania (np. odswiezona strona po usunieciu)
  if (!task) {
    return (
      <Box sx={{ maxWidth: 700, mx: "auto" }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/")}
          sx={{ mb: 2 }}
        >
          Powrot do listy
        </Button>
        <EmptyState message="Nie znaleziono takiego zadania." />
      </Box>
    );
  }

  async function handleDelete() {
    // removeTask zwraca true gdy sie udalo (sukces/blad pokazuje toast)
    const ok = await removeTask(task!.id);
    if (ok) navigate("/");
  }

  return (
    <Box sx={{ maxWidth: 700, mx: "auto" }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/")}
        sx={{ mb: 2 }}
      >
        Powrot do listy
      </Button>

      <Card>
        <CardContent>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="flex-start"
            sx={{ mb: 1 }}
          >
            <Typography variant="h1" component="h2">
              {task.title}
            </Typography>
            <Chip
              label={priorityLabel(task.priority)}
              color={priorityColor(task.priority)}
              size="small"
            />
          </Stack>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Status: {task.completed ? "Ukonczone" : "Aktywne"}
            {task.dueDate && ` | Termin: ${task.dueDate}`}
          </Typography>

          <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
            {task.description || "Brak opisu."}
          </Typography>
        </CardContent>
      </Card>

      {/* przyciski jeden pod drugim, wysrodkowane */}
      <Stack spacing={1.5} alignItems="center" sx={{ mt: 3 }}>
        <Button
          variant="contained"
          startIcon={<EditIcon />}
          onClick={() => navigate(`/task/${task.id}/edit`)}
          sx={{ width: { xs: "100%", sm: 240 } }}
        >
          Edytuj
        </Button>
        <Button
          variant="outlined"
          color="error"
          startIcon={<DeleteOutlineIcon />}
          onClick={handleDelete}
          sx={{ width: { xs: "100%", sm: 240 } }}
        >
          Usun
        </Button>
      </Stack>
    </Box>
  );
}
