// Male pomocniki do priorytetow - zeby etykiety i kolory byly w jednym miejscu.

import type { Priority } from "../types/task";

// polska etykieta priorytetu
export function priorityLabel(priority: Priority): string {
  if (priority === "high") return "Wysoki";
  if (priority === "low") return "Niski";
  return "Sredni";
}

// kolor badge'a (nazwy kolorow MUI)
export function priorityColor(
  priority: Priority
): "error" | "warning" | "success" {
  if (priority === "high") return "error";
  if (priority === "low") return "success";
  return "warning";
}
