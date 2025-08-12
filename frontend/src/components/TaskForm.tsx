'use client';
import { useState } from 'react';

export default function TaskForm({ onCreate }: { onCreate: (title: string, description?: string, deadlineISO?: string) => Promise<void> }) {
    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const [deadline, setDeadline] = useState(''); // HTML datetime-local

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        const t = title.trim(); if (!t) return;
        // แปลง datetime-local -> ISO (หรือเว้นว่าง)
        const iso = deadline ? new Date(deadline).toISOString() : undefined;
        await onCreate(t, desc.trim() || undefined, iso);
        setTitle(''); setDesc(''); setDeadline('');
    };

    return (
        <form onSubmit={submit} className="space-y-2">
            <div className="flex gap-2">
                <input
                    className="border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/60 p-2 flex-1 rounded-xl outline-none focus:ring-2 ring-blue-500"
                    placeholder="Add a new task..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button className="rounded-xl px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
                    Add
                </button>
            </div>
            <textarea
                className="w-full border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/60 p-2 rounded-xl outline-none focus:ring-2 ring-blue-500"
                placeholder="Optional description..."
                rows={2}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
            />
            <div className="flex items-center gap-2">
                <label className="text-sm text-neutral-600 dark:text-neutral-400">Deadline</label>
                <input
                    type="datetime-local"
                    className="border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/60 p-2 rounded-xl"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                />
            </div>
        </form>
    );
}
