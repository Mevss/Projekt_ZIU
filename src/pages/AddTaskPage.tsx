// Ekran dodawania nowego zadania.

import { Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";
import type { TaskFormValues } from "../forms/taskSchema";

export default function AddTaskPage() {
  const { addTask } = useTasks();
  const navigate = useNavigate();

  async function handleSubmit(values: TaskFormValues) {
    // addTask zwraca true gdy sie udalo (sukces/blad pokazuje toast)
    const ok = await addTask(values);
    if (ok) navigate("/");
  }

  return (
    <Box sx={{ maxWidth: 700, mx: "auto" }}>
      <Typography variant="h1" sx={{ mb: 2 }}>
        Nowe zadanie
      </Typography>

      <TaskForm
        onSubmit={handleSubmit}
        onCancel={() => navigate("/")}
        submitLabel="Dodaj zadanie"
      />
    </Box>
  );
}
