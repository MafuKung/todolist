'use client';
import type { Task } from '@/lib/api';

export default function TaskItem(
  { task, onToggle, onDelete }:
  { task: Task; onToggle: (t: Task)=>Promise<void>; onDelete: (t: Task)=>Promise<void> }
) {
  const checked = task.status === 'done';

  return (
    <li className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/50 backdrop-blur p-3 flex justify-between items-center shadow-sm">
      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          className="size-4 accent-blue-600"
          checked={checked}
          onChange={()=>onToggle(task)}
        />
        <span className={checked ? 'line-through text-neutral-500' : 'text-neutral-900 dark:text-neutral-100'}>
          {task.title}
        </span>
      </label>
      <button
        onClick={()=>onDelete(task)}
        className="text-red-600 hover:text-red-700"
        aria-label={`Delete ${task.title}`}
      >
        Delete
      </button>
    </li>
  );
}
