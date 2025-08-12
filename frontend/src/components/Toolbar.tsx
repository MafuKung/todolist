'use client';

export default function Toolbar(
    {
        status, setStatus, sort, setSort,
    }: {
        status: 'all' | 'pending' | 'done';
        setStatus: (v: 'all' | 'pending' | 'done') => void;
        sort: string;
        setSort: (v: string) => void;
    }
) {
    return (
        <div className="flex flex-wrap gap-3 items-center">
            <select
                className="border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/60 backdrop-blur p-2 rounded-xl"
                value={status}
                onChange={e => setStatus(e.target.value as any)}
            >
                <option value="all">All</option>
                <option value="pending">Pending</option>
                <option value="done">Done</option>
            </select>

            <select
                className="border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/60 backdrop-blur p-2 rounded-xl"
                value={sort}
                onChange={e => setSort(e.target.value)}
            >
                <option value="createdAt:desc">Newest</option>
                <option value="createdAt:asc">Oldest</option>
                <option value="deadline:asc">Deadline ↑</option>
                <option value="deadline:desc">Deadline ↓</option>

            </select>
        </div>
    );
}
