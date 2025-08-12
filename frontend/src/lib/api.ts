const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    ...init,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export type Task = {
  id: number;
  title: string;
  description?: string;
  status: "pending" | "done";
  createdAt: string;
  updatedAt: string;
};

export const TaskAPI = {
  list: (q = "status=all&sort=createdAt:desc") => api<Task[]>(`/tasks?${q}`),
  create: (body: Partial<Task>) =>
    api<Task>(`/tasks`, { method: "POST", body: JSON.stringify(body) }),
  update: (id: number, body: Partial<Task>) =>
    api<Task>(`/tasks/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  remove: (id: number) => api<{ ok: true }>(`/tasks/${id}`, { method: "DELETE" }),
};
