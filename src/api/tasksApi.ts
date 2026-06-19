// Warstwa komunikacji z API.
// Tu sa wszystkie zapytania fetch (GET, POST, PUT, DELETE).
// Adresy sa wzgledne (/api/...) - przechwytuje je mock MSW w przegladarce.

import type { Task, TaskInput } from "../types/task";

// pusty prefiks = ten sam adres co strona (np. /api/tasks)
const API_URL = "";

// wspolna funkcja sprawdzajaca odpowiedz.
// Gdy serwer zwroci blad (status inny niz 2xx), rzucamy wyjatek,
// zeby kontekst mogl ustawic stan bledu i pokazac komunikat.
async function handleResponse(res: Response) {
  if (!res.ok) {
    throw new Error("Blad odpowiedzi serwera");
  }
  // status 204 (np. po DELETE) nie ma body
  if (res.status === 204) return null;
  return res.json();
}

// GET - pobranie listy zadan
export async function getTasks(): Promise<Task[]> {
  const res = await fetch(`${API_URL}/api/tasks`);
  return handleResponse(res);
}

// GET - pobranie jednego zadania
export async function getTask(id: string): Promise<Task> {
  const res = await fetch(`${API_URL}/api/tasks/${id}`);
  return handleResponse(res);
}

// POST - dodanie nowego zadania
export async function createTask(data: TaskInput): Promise<Task> {
  const res = await fetch(`${API_URL}/api/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

// PUT - aktualizacja zadania (edycja lub przelaczenie completed)
export async function updateTask(
  id: string,
  data: Partial<Task>
): Promise<Task> {
  const res = await fetch(`${API_URL}/api/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

// DELETE - usuniecie zadania
export async function deleteTask(id: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/tasks/${id}`, {
    method: "DELETE",
  });
  await handleResponse(res);
}
