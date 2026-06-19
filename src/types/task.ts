// Typy uzywane w calej aplikacji.

// mozliwe priorytety zadania
export type Priority = "low" | "medium" | "high";

// pojedyncze zadanie (taki sam ksztalt jak na backendzie)
export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string; // pusty string gdy bez terminu
  completed: boolean;
  createdAt: string;
}

// dane wpisywane w formularzu (bez pol generowanych przez serwer)
export interface TaskInput {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
}

// rodzaj filtra na liscie zadan
export type FilterType = "all" | "active" | "completed";

// stan ladowania danych z API
export type Status = "loading" | "success" | "error";
