export interface Task {
  id: string;
  title: string;
  done: boolean;
  createdAt: string;
}

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? `Request failed with ${res.status}`);
  }
  if (res.status === 204) {
    return undefined as T;
  }
  return (await res.json()) as T;
}

export const api = {
  listTasks: () => fetch("/api/tasks").then((r) => handle<Task[]>(r)),
  createTask: (title: string) =>
    fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    }).then((r) => handle<Task>(r)),
  toggleTask: (id: string) =>
    fetch(`/api/tasks/${id}/toggle`, { method: "PATCH" }).then((r) =>
      handle<Task>(r),
    ),
  deleteTask: (id: string) =>
    fetch(`/api/tasks/${id}`, { method: "DELETE" }).then((r) =>
      handle<void>(r),
    ),
};
