// Pojedyncza karta zadania na liscie.
// Po lewej kolorowy pasek wskazujacy priorytet.
// W srodku checkbox, tytul i termin, na dole badge priorytetu i kosz.

import {
  Card,
  CardContent,
  Box,
  Checkbox,
  Typography,
  Chip,
  IconButton,
  Stack,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EventIcon from "@mui/icons-material/Event";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import type { Task } from "../types/task";
import { priorityLabel, priorityColor } from "../utils/priority";

interface Props {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (id: string) => void;
}

// Card opakowany w motion, zeby dodac delikatny ruch przy najechaniu
const MotionCard = motion(Card);

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  const navigate = useNavigate();
  // kolor priorytetu (uzyty na pasku z lewej i na badge)
  const color = priorityColor(task.priority);

  return (
    <MotionCard
      // animacja wjazdu, wyjazdu i plynne przesuwanie w siatce
      layout
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 48 }}
      transition={{ duration: 0.22 }}
      whileHover={{ y: -4 }}
      // klikniecie gdziekolwiek na karcie przenosi do szczegolow
      onClick={() => navigate(`/task/${task.id}`)}
      sx={{
        height: "100%",
        cursor: "pointer",
        // kolorowy pasek priorytetu po lewej stronie karty
        borderLeft: 6,
        borderLeftColor: `${color}.main`,
        // przygaszamy ukonczone zadania
        opacity: task.completed ? 0.7 : 1,
      }}
    >
      <CardContent sx={{ "&:last-child": { pb: 2 } }}>
        {/* gorny wiersz: checkbox + tytul + kosz */}
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
          <Checkbox
            checked={task.completed}
            onChange={() => onToggle(task)}
            // zatrzymujemy klikniecie, zeby checkbox nie otwieral szczegolow
            onClick={(e) => e.stopPropagation()}
            sx={{ p: 0.5 }}
            inputProps={{
              "aria-label": `Oznacz zadanie "${task.title}" jako ukonczone`,
            }}
          />

          {/* tytul tez jest przyciskiem - dla obslugi klawiatura */}
          <Box
            component="button"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/task/${task.id}`);
            }}
            sx={{
              flexGrow: 1,
              textAlign: "left",
              border: "none",
              background: "none",
              cursor: "pointer",
              color: "inherit",
              font: "inherit",
              p: 0,
            }}
          >
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                textDecoration: task.completed ? "line-through" : "none",
                color: task.completed ? "text.secondary" : "text.primary",
              }}
            >
              {task.title}
            </Typography>
          </Box>

          <IconButton
            size="small"
            aria-label={`Usun zadanie "${task.title}"`}
            // zatrzymujemy klikniecie, zeby kosz nie otwieral szczegolow
            onClick={(e) => {
              e.stopPropagation();
              onDelete(task.id);
            }}
          >
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* dolny wiersz: badge priorytetu + termin */}
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{ mt: 1.5, pl: 0.5 }}
        >
          <Chip label={priorityLabel(task.priority)} color={color} size="small" />
          {task.dueDate && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                color: "text.secondary",
              }}
            >
              <EventIcon fontSize="small" aria-hidden="true" />
              <Typography variant="caption">{task.dueDate}</Typography>
            </Box>
          )}
        </Stack>
      </CardContent>
    </MotionCard>
  );
}
