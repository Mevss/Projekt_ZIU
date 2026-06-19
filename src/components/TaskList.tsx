// Lista zadan w siatce.
// Na mobile 1 kolumna, na desktopie 2 kolumny obok siebie.

import { Box } from "@mui/material";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Task } from "../types/task";
import TaskItem from "./TaskItem";

interface Props {
  tasks: Task[];
  onToggle: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({ tasks, onToggle, onDelete }: Props) {
  // szanujemy ustawienie systemowe "ogranicz animacje"
  const reduceMotion = useReducedMotion();

  return (
    <Box
      component={motion.ul}
      sx={{
        listStyle: "none",
        p: 0,
        m: 0,
        display: "grid",
        // 1 kolumna na telefonie, 2 kolumny od szerokosci md
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        gap: 2,
      }}
      // efekt kaskady - karty pojawiaja sie jedna po drugiej
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: reduceMotion ? 0 : 0.06 },
        },
      }}
    >
      {/* AnimatePresence pozwala animowac usuwane elementy */}
      <AnimatePresence>
        {tasks.map((task) => (
          <Box component="li" key={task.id} sx={{ listStyle: "none" }}>
            <TaskItem task={task} onToggle={onToggle} onDelete={onDelete} />
          </Box>
        ))}
      </AnimatePresence>
    </Box>
  );
}
