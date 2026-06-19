// Mock API przez MSW (Mock Service Worker).
// MSW przechwytuje zapytania fetch w przegladarce i odpowiada na nie sam,
// dzieki czemu aplikacja dziala bez prawdziwego backendu.
// Zadania trzymamy w pamieci - po odswiezeniu strony wracaja dane domyslne.

import { http, HttpResponse } from "msw";
import type { Task, TaskInput } from "../types/task";

// dane domyslne (seed) - od nich zaczyna sie lista po kazdym odswiezeniu
let tasks: Task[] = [
  {
    id: "11111111-1111-1111-1111-111111111111",
    title: "Odebrac paczke z paczkomatu",
    description: "Odebrac przed terminem",
    priority: "high",
    dueDate: "2026-07-19",
    completed: false,
    createdAt: "2026-06-15T09:00:00.000Z",
  },
  {
    id: "22222222-2222-2222-2222-222222222222",
    title: "Zrobic zakupy na obiad",
    description: "Makaron, pomidory, bazylia",
    priority: "low",
    dueDate: "",
    completed: false,
    createdAt: "2026-06-16T12:30:00.000Z",
  },
  {
    id: "33333333-3333-3333-3333-333333333333",
    title: "Oddac ksiazke do biblioteki",
    description: "",
    priority: "medium",
    dueDate: "2026-06-20",
    completed: true,
    createdAt: "2026-06-14T18:00:00.000Z",
  },
];

export const handlers = [
  // GET - lista wszystkich zadan
  http.get("/api/tasks", () => {
    return HttpResponse.json(tasks);
  }),

  // GET - jedno zadanie po id
  http.get("/api/tasks/:id", ({ params }) => {
    const task = tasks.find((t) => t.id === params.id);
    if (!task) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(task);
  }),

  // POST - dodanie nowego zadania
  http.post("/api/tasks", async ({ request }) => {
    const body = (await request.json()) as TaskInput;

    // walidacja: tytul nie moze byc pusty
    if (!body.title || body.title.trim() === "") {
      return HttpResponse.json({ message: "Tytul jest wymagany" }, { status: 400 });
    }

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: body.title.trim(),
      description: body.description || "",
      priority: body.priority || "medium",
      dueDate: body.dueDate || "",
      completed: false,
      createdAt: new Date().toISOString(),
    };

    tasks = [newTask, ...tasks];
    return HttpResponse.json(newTask, { status: 201 });
  }),

  // PUT - edycja zadania (takze przelaczenie completed)
  http.put("/api/tasks/:id", async ({ params, request }) => {
    const body = (await request.json()) as Partial<Task>;
    const index = tasks.findIndex((t) => t.id === params.id);
    if (index === -1) return new HttpResponse(null, { status: 404 });

    // nadpisujemy tylko pola ktore przyszly, id zostawiamy
    tasks[index] = { ...tasks[index], ...body, id: tasks[index].id };
    return HttpResponse.json(tasks[index]);
  }),

  // DELETE - usuniecie zadania
  http.delete("/api/tasks/:id", ({ params }) => {
    const exists = tasks.some((t) => t.id === params.id);
    if (!exists) return new HttpResponse(null, { status: 404 });

    tasks = tasks.filter((t) => t.id !== params.id);
    return new HttpResponse(null, { status: 204 });
  }),
];
