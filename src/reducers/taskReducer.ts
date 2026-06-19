// Reducer trzymajacy stan listy zadan.
// Cala logika zmian listy jest w jednej funkcji (wzorzec z Lab 4).

import type { Task, Status } from "../types/task";

// ksztalt calego stanu
export interface TaskState {
  tasks: Task[];
  status: Status;
}

// stan poczatkowy - na starcie ladujemy dane, wiec status to loading
export const initialState: TaskState = {
  tasks: [],
  status: "loading",
};

// wszystkie mozliwe akcje
export type TaskAction =
  | { type: "SET_TASKS"; payload: Task[] }
  | { type: "ADD"; payload: Task }
  | { type: "UPDATE"; payload: Task }
  | { type: "DELETE"; payload: string }
  | { type: "SET_STATUS"; payload: Status };

export function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case "SET_TASKS":
      // wstawiamy liste z serwera i oznaczamy sukces
      return { tasks: action.payload, status: "success" };

    case "ADD":
      // dokladamy nowe zadanie na poczatek listy
      return { ...state, tasks: [action.payload, ...state.tasks] };

    case "UPDATE":
      // podmieniamy zadanie o tym samym id
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case "DELETE":
      // wyrzucamy zadanie po id
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };

    case "SET_STATUS":
      // recznie ustawiamy stan (np. loading albo error)
      return { ...state, status: action.payload };

    default:
      return state;
  }
}
