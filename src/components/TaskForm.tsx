// Formularz dodawania i edycji zadania.
// Uzywa React Hook Form + Zod. Ten sam formularz dziala w obu trybach,
// rozni je tylko tekst przyciskow i dane poczatkowe.

import {
  Box,
  TextField,
  MenuItem,
  Button,
  Stack,
  FormHelperText,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { taskSchema, type TaskFormValues } from "../forms/taskSchema";

interface Props {
  // wartosci poczatkowe (przy edycji)
  defaultValues?: TaskFormValues;
  // co zrobic po poprawnym wyslaniu
  onSubmit: (values: TaskFormValues) => Promise<void>;
  // anulowanie (powrot)
  onCancel: () => void;
  // tekst na przycisku zapisu
  submitLabel: string;
}

// puste zadanie - domyslne wartosci przy dodawaniu
const emptyTask: TaskFormValues = {
  title: "",
  description: "",
  priority: "medium",
  dueDate: "",
};

export default function TaskForm({
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: defaultValues || emptyTask,
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Stack spacing={2}>
        {/* tytul zadania */}
        <Box>
          <TextField
            label="Tytul"
            fullWidth
            required
            {...register("title")}
            error={Boolean(errors.title)}
            aria-invalid={Boolean(errors.title)}
            aria-describedby="title-error"
          />
          {/* komunikat bledu pojawia sie z animacja, ma role alert */}
          <AnimatePresence>
            {errors.title && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <FormHelperText id="title-error" error role="alert">
                  {errors.title.message}
                </FormHelperText>
              </motion.div>
            )}
          </AnimatePresence>
        </Box>

        {/* opis */}
        <Box>
          <TextField
            label="Opis"
            fullWidth
            multiline
            minRows={3}
            {...register("description")}
            error={Boolean(errors.description)}
            aria-invalid={Boolean(errors.description)}
            aria-describedby="description-error"
          />
          <AnimatePresence>
            {errors.description && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <FormHelperText id="description-error" error role="alert">
                  {errors.description.message}
                </FormHelperText>
              </motion.div>
            )}
          </AnimatePresence>
        </Box>

        {/* priorytet - lista rozwijana */}
        <TextField
          label="Priorytet"
          select
          fullWidth
          defaultValue={defaultValues?.priority || "medium"}
          {...register("priority")}
        >
          <MenuItem value="low">Niski</MenuItem>
          <MenuItem value="medium">Sredni</MenuItem>
          <MenuItem value="high">Wysoki</MenuItem>
        </TextField>

        {/* termin wykonania */}
        <TextField
          label="Termin"
          type="date"
          fullWidth
          InputLabelProps={{ shrink: true }}
          {...register("dueDate")}
        />

        {/* przyciski jeden pod drugim, wysrodkowane */}
        <Stack spacing={1.5} alignItems="center" sx={{ pt: 1 }}>
          {/* przycisk zapisu - blokowany i z aria-busy podczas wysylania */}
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            sx={{ width: { xs: "100%", sm: 240 } }}
          >
            {isSubmitting ? "Zapisywanie..." : submitLabel}
          </Button>
          <Button
            type="button"
            variant="text"
            onClick={onCancel}
            sx={{ width: { xs: "100%", sm: 240 } }}
          >
            Anuluj
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
