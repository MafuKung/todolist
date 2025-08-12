'use client';
import { useState } from 'react';
import type { Task } from '@/lib/api';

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
        const payload: Partial<Task> = { title: title.trim() || task.title, description: desc.trim() || undefined };
        await onUpdate(task.id, payload);
        setEditing(false);
    };

    const cancel = () => {
        setTitle(task.title);
        setDesc(task.description || '');
        setEditing(false);
    };

    return (
        <li className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/50 backdrop-blur p-4 flex flex-col gap-3 shadow-sm">
            <div className="flex items-center justify-between gap-3">
                <label className="flex items-center gap-3">
                    <input
                        type="checkbox"
                        className="size-4 accent-blue-600"
                        checked={checked}
                        onChange={() => onToggle(task)}
                    />
                    {!editing ? (
                        <span className={checked ? 'line-through text-neutral-500' : 'text-neutral-900 dark:text-neutral-100'}>
                            {task.title}
                        </span>
                    ) : (
                        <input
                            className="border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/60 p-2 rounded-lg outline-none"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    )}
                </label>

                <div className="flex gap-3">
                    {!editing ? (
                        <>
                            <button onClick={() => setEditing(true)} className="text-blue-600 hover:text-blue-700">Edit</button>
                            <button onClick={() => onDelete(task)} className="text-red-600 hover:text-red-700">Delete</button>
                        </>
                    ) : (
                        <>
                            <button onClick={save} className="text-green-600 hover:text-green-700">Save</button>
                            <button onClick={cancel} className="text-neutral-500 hover:text-neutral-600">Cancel</button>
                        </>
                    )}
                </div>
            </div>

            {/* description */}
            <div className="pl-7">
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
            </div>
        </li>
    );
}
