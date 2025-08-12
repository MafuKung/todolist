'use client';
import { useState } from 'react';
import type { Task } from '@/lib/api';
import StatusBadge from '@/components/StatusBadge';

export default function TaskItem(
    { task, onToggle, onDelete, onUpdate }:
        {
            task: Task;
            onToggle: (t: Task) => Promise<void>;
            onDelete: (t: Task) => Promise<void>;
            onUpdate: (id: number, payload: Partial<Task>) => Promise<void>;
        }
) {
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(task.title);
    const [desc, setDesc] = useState(task.description || '');
    const checked = task.status === 'done';

    const save = async () => {
        const payload: Partial<Task> = {
            title: title.trim() || task.title,
            description: desc.trim() || undefined,
            ...(deadlineLocal !== '' ? { deadline: new Date(deadlineLocal).toISOString() } : { deadline: null }),
        };
        await onUpdate(task.id, payload);
        setEditing(false);
    };

    const deadline = task as any as { deadline?: string }; // type client-side
    const d = deadline.deadline ? new Date(deadline.deadline) : null;
    const now = new Date();
    const soonMs = 1000 * 60 * 60 * 24; // 24h
    const badge =
        d
            ? d.getTime() < now.getTime()
                ? { text: 'Overdue', cls: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300' }
                : d.getTime() - now.getTime() <= soonMs
                    ? { text: 'Due soon', cls: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' }
                    : { text: d.toLocaleString(), cls: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800/60 dark:text-neutral-300' }
            : null;
    const toLocalInputValue = (iso?: string) =>
        iso ? new Date(iso).toISOString().slice(0, 16) : '';

    const cancel = () => {
        setTitle(task.title);
        setDesc(task.description || '');
        setEditing(false);
    };

    const [deadlineLocal, setDeadlineLocal] = useState(
        deadline.deadline ? new Date(deadline.deadline).toISOString().slice(0, 16) : ''
    );

    return (
        <li className="group rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/50 backdrop-blur p-4 shadow-sm transition hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                    <input
                        type="checkbox"
                        className="mt-1 size-4 accent-blue-600"
                        checked={checked}
                        onChange={() => onToggle(task)}
                        aria-label="toggle status"
                    />
                    <div className="flex-1 space-y-1">
                        {!editing ? (
                            <div className="flex items-center gap-2">
                                <span className={checked ? 'line-through text-neutral-500' : 'text-neutral-900 dark:text-neutral-100'}>
                                    {task.title}
                                </span>
                                <StatusBadge status={task.status} />
                            </div>
                        ) : (
                            <input
                                className="w-full border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/60 p-2 rounded-lg outline-none"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        )}

                        {/* description */}
                        {!editing ? (
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                {task.description || <span className="italic text-neutral-400">No description</span>}
                            </p>
                        ) : (
                            <textarea
                                className="w-full border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/60 p-2 rounded-lg outline-none"
                                rows={2}
                                value={desc}
                                onChange={(e) => setDesc(e.target.value)}
                            />
                        )}
                        {editing ? (
                            <div className="mt-2">
                                <label className="text-sm text-neutral-600 dark:text-neutral-400 mr-2">Deadline</label>
                                <input
                                    type="datetime-local"
                                    className="w-full border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/60 p-2 rounded-lg"
                                    value={deadlineLocal}
                                    onChange={(e) => setDeadlineLocal(e.target.value)}
                                />
                            </div>
                        ) : (
                            badge && (
                                <div className={`inline-flex mt-1 px-2 py-1 text-xs rounded-full ${badge.cls}`}>
                                    {badge.text}
                                </div>
                            )
                        )}
                        {badge && (
                            <div className={`inline-flex mt-1 px-2 py-1 text-xs rounded-full ${badge.cls}`}>
                                {badge.text}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-2 opacity-80 group-hover:opacity-100 transition">
                    {!editing ? (
                        <>
                            <button
                                onClick={() => {
                                    setDeadlineLocal(toLocalInputValue(deadline.deadline));
                                    setEditing(true);
                                }}
                                className="px-3 py-1 rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                                aria-label="edit"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => onDelete(task)}
                                className="px-3 py-1 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                                aria-label="delete"
                            >
                                Delete
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={save}
                                className="px-3 py-1 rounded-lg text-green-700 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-900/20"
                                aria-label="save"
                            >
                                Save
                            </button>
                            <button
                                onClick={cancel}
                                className="px-3 py-1 rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800/50"
                                aria-label="cancel"
                            >
                                Cancel
                            </button>
                        </>
                    )}
                </div>
            </div>
        </li>
    );
}
