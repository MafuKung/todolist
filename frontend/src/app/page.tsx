'use client';
import { useEffect, useState } from 'react';
import { TaskAPI, Task } from '@/lib/api';
import TaskForm from '@/components/TaskForm';
import Toolbar from '@/components/Toolbar';
import TaskItem from '@/components/TaskItem';
import EmptyState from '@/components/EmptyState';
import Spinner from '@/components/Spinner';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [status, setStatus] = useState<'all' | 'pending' | 'done'>('all');
  const [sort, setSort] = useState('createdAt:desc');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const refresh = async () => {
    setLoading(true); setErr(null);
    try {
      const data = await TaskAPI.list(`status=${status}&sort=${sort}`);
      setTasks(data);
    } catch (e: any) {
      setErr(e.message || 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refresh(); }, [status, sort]);

  const onCreate = async (title: string, description?: string) => {
    await TaskAPI.create({ title, description });
    await refresh();
  };

  const onToggle = async (t: Task) => {
    const next = t.status === 'done' ? 'pending' : 'done';
    await TaskAPI.update(t.id, { status: next });
    await refresh();
  };

  const onDelete = async (t: Task) => {
    await TaskAPI.remove(t.id);
    await refresh();
  };

  const onUpdate = async (id: number, payload: Partial<Task>) => {
    await TaskAPI.update(id, payload);
    await refresh();
  };

  return (
    <main className="min-h-dvh bg-neutral-50 dark:bg-black/95">
      <section className="max-w-2xl mx-auto px-4 py-10">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">ToDo List</h1>
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/40 backdrop-blur p-5 shadow-sm space-y-5">
          <TaskForm onCreate={onCreate} />
          <Toolbar status={status} setStatus={setStatus} sort={sort} setSort={setSort} />

          {err && <div className="text-red-600 text-sm">{err}</div>}

          {loading ? (
            <div className="flex justify-center py-8"><Spinner /></div>
          ) : tasks.length === 0 ? (
            <EmptyState />
          ) : (
            <ul className="space-y-2">
              {tasks.map(t => (
                <TaskItem
                  key={t.id}
                  task={t}
                  onToggle={onToggle}
                  onDelete={onDelete}
                  onUpdate={onUpdate}
                />
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
