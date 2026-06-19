// Schemat walidacji formularza zadania (Zod).
// Komunikaty bledow sa po polsku i pokazuja sie uzytkownikowi.

import { z } from "zod";

export const taskSchema = z.object({
  // tytul wymagany - po obcieciu spacji musi miec min. 1 znak
  title: z
    .string()
    .trim()
    .min(1, "Tytul jest wymagany")
    .max(80, "Tytul moze miec maksymalnie 80 znakow"),
  // opis jest opcjonalny
  description: z.string().max(300, "Opis moze miec maksymalnie 300 znakow"),
  // priorytet musi byc jedna z trzech wartosci
  priority: z.enum(["low", "medium", "high"]),
  // termin opcjonalny (pusty string albo data)
  dueDate: z.string(),
});

// typ danych formularza wyliczony ze schematu
export type TaskFormValues = z.infer<typeof taskSchema>;
