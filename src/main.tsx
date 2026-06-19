// Punkt startowy aplikacji.
// Najpierw uruchamiamy mock API (MSW), potem renderujemy aplikacje,
// zeby pierwsze zapytanie o zadania bylo juz przechwytywane.

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { ThemeModeProvider } from "./context/ThemeModeContext";
import { TaskProvider } from "./context/TaskContext";
import { worker } from "./mocks/browser";

async function startApp() {
  try {
    // uruchomienie mocka; inne zapytania (np. fonty) przepuszczamy dalej
    await worker.start({
      onUnhandledRequest: "bypass",
      serviceWorker: { url: "/mockServiceWorker.js" },
    });
  } catch {
    // gdyby mock sie nie uruchomil, aplikacja i tak sie pokaze (ze stanem bledu)
  }

  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <ThemeModeProvider>
        <TaskProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </TaskProvider>
        {/* react-hot-toast - jeden system powiadomien na cala aplikacje:
            zielone o sukcesie, czerwone (toast.error) o bledzie, na gorze ekranu */}
        <Toaster position="top-center" />
      </ThemeModeProvider>
    </React.StrictMode>
  );
}

startApp();
