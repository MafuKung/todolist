export default function StatsBar({ total, done }: { total: number; done: number }) {
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);
    return (
        <div className="flex items-center gap-3">
            <div className="flex-1 h-2 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                <div
                    className="h-full bg-blue-600 dark:bg-blue-500 transition-[width] duration-300"
                    style={{ width: `${pct}%` }}
                />
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400 tabular-nums">
                {done}/{total}
            </div>
        </div>
    );
}
