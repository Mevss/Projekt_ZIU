// Definicja tras aplikacji (routing) i animacja przejscia miedzy ekranami.
// Wszystkie ekrany sa w jednym wspolnym layoucie (AppLayout).

import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import AppLayout from "./components/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import AddTaskPage from "./pages/AddTaskPage";
import EditTaskPage from "./pages/EditTaskPage";
import TaskDetailsPage from "./pages/TaskDetailsPage";
import SettingsPage from "./pages/SettingsPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";

export default function App() {
  const location = useLocation();
  // szanujemy ustawienie "ogranicz animacje"
  const reduceMotion = useReducedMotion();

  return (
    <AppLayout>
      {/* przejscie miedzy ekranami - stara strona znika, nowa sie pojawia.
          location przekazujemy jawnie do Routes, dzieki czemu znikajaca
          strona pokazuje stara tresc (bez migotania). */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
          transition={{ duration: 0.2 }}
        >
          <Routes location={location}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/task/new" element={<AddTaskPage />} />
            <Route path="/task/:id" element={<TaskDetailsPage />} />
            <Route path="/task/:id/edit" element={<EditTaskPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            {/* nieznany adres przekierowujemy na liste */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </AppLayout>
  );
}
