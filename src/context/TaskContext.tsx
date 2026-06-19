// Globalny stan zadan oparty na Context + useReducer.
// Provider na starcie pobiera zadania z API i udostepnia akcje CRUD
// wszystkim komponentom (bez przekazywania propsow w dol).

import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from "react";
import toast from "react-hot-toast";
import { taskReducer, initialState } from "../reducers/taskReducer";
import type { Task, TaskInput, Status } from "../types/task";
import * as api from "../api/tasksApi";

// co udostepnia kontekst
// akcje zwracaja true/false - czy operacja sie udala (strona wie czy przejsc dalej)
interface TaskContextValue {
  tasks: Task[];
  status: Status;
  reload: () => void;
  addTask: (data: TaskInput) => Promise<boolean>;
  editTask: (id: string, data: TaskInput) => Promise<boolean>;
  toggleTask: (task: Task) => Promise<void>;
  removeTask: (id: string) => Promise<boolean>;
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // pobranie listy zadan z serwera
  async function reload() {
    dispatch({ type: "SET_STATUS", payload: "loading" });
    try {
      const tasks = await api.getTasks();
      dispatch({ type: "SET_TASKS", payload: tasks });
    } catch {
      // gdy fetch sie nie uda (np. serwer wylaczony) - stan bledu
      dispatch({ type: "SET_STATUS", payload: "error" });
    }
  }

  // pobranie danych raz, przy pierwszym renderze
  useEffect(() => {
    reload();
  }, []);

  // dodanie zadania: najpierw API, po sukcesie aktualizujemy liste i pokazujemy toast
  async function addTask(data: TaskInput) {
    try {
      const created = await api.createTask(data);
      dispatch({ type: "ADD", payload: created });
      // pozytywny komunikat - react-hot-toast na gorze
      toast.success("Zadanie dodane");
      return true;
    } catch {
      toast.error("Nie udalo sie dodac zadania");
      return false;
    }
  }

  // edycja zadania
  async function editTask(id: string, data: TaskInput) {
    try {
      const updated = await api.updateTask(id, data);
      dispatch({ type: "UPDATE", payload: updated });
      toast.success("Zmiany zapisane");
      return true;
    } catch {
      toast.error("Nie udalo sie zapisac zmian");
      return false;
    }
  }

  // przelaczenie ukonczenia zadania (bez toasta sukcesu, zeby nie spamowac)
  async function toggleTask(task: Task) {
    try {
      const updated = await api.updateTask(task.id, {
        completed: !task.completed,
      });
      dispatch({ type: "UPDATE", payload: updated });
    } catch {
      toast.error("Nie udalo sie zaktualizowac zadania");
    }
  }

  // usuniecie zadania
  async function removeTask(id: string) {
    try {
      await api.deleteTask(id);
      dispatch({ type: "DELETE", payload: id });
      toast.success("Zadanie usuniete");
      return true;
    } catch {
      toast.error("Nie udalo sie usunac zadania");
      return false;
    }
  }

  const value: TaskContextValue = {
    tasks: state.tasks,
    status: state.status,
    reload,
    addTask,
    editTask,
    toggleTask,
    removeTask,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

// wlasny hook, zeby latwo siegac po stan zadan w komponentach
export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) {
    throw new Error("useTasks musi byc uzyte wewnatrz TaskProvider");
  }
  return ctx;
}
