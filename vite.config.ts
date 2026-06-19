import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// konfiguracja Vite z wtyczka do Reacta
export default defineConfig({
  plugins: [react()],
});
