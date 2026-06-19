// Konfiguracja MSW dla przegladarki.
// worker przechwytuje zapytania zgodnie z lista handlerow.

import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

export const worker = setupWorker(...handlers);
