// Ekran edycji istniejacego zadania. Uzywa tego samego TaskForm co dodawanie,
// ale z wypelnionymi wartosciami poczatkowymi.

import { Box, Typography } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";
import { EmptyState } from "../components/StatusViews";
import type { TaskFormValues } from "../forms/taskSchema";

export default function EditTaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, editTask } = useTasks();

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return <EmptyState message="Nie znaleziono zadania do edycji." />;
  }

  // wartosci poczatkowe formularza z istniejacego zadania
  const defaultValues: TaskFormValues = {
    title: task.title,
    description: task.description,
    priority: task.priority,
    dueDate: task.dueDate,
  };

  async function handleSubmit(values: TaskFormValues) {
    // editTask zwraca true gdy sie udalo (sukces/blad pokazuje toast)
    const ok = await editTask(task!.id, values);
    if (ok) navigate(`/task/${task!.id}`);
  }

  return (
    <Box sx={{ maxWidth: 700, mx: "auto" }}>
      <Typography variant="h1" sx={{ mb: 2 }}>
        Edycja zadania
      </Typography>

      <TaskForm
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/task/${task.id}`)}
        submitLabel="Zapisz zmiany"
      />
    </Box>
  );
}
