// Schemat walidacji formularza rejestracji (Zod).
// Komunikaty po polsku, sprawdzanie po stronie klienta (bez serwera).

import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().trim().min(1, "Imie jest wymagane"),
    email: z
      .string()
      .trim()
      .min(1, "Email jest wymagany")
      .email("Podaj poprawny adres email"),
    password: z.string().min(6, "Haslo musi miec co najmniej 6 znakow"),
    confirmPassword: z.string().min(1, "Powtorz haslo"),
    acceptTerms: z.boolean(),
  })
  // hasla musza byc takie same - blad laduje na polu "powtorz haslo"
  .refine((data) => data.password === data.confirmPassword, {
    message: "Hasla nie sa takie same",
    path: ["confirmPassword"],
  })
  // zgoda na regulamin musi byc zaznaczona
  .refine((data) => data.acceptTerms === true, {
    message: "Musisz zaakceptowac regulamin",
    path: ["acceptTerms"],
  });

// typ danych formularza wyliczony ze schematu
export type RegisterFormValues = z.infer<typeof registerSchema>;
