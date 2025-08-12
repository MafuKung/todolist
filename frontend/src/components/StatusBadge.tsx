export default function StatusBadge({ status }: { status: 'pending' | 'done' }) {
    const isDone = status === 'done';
    return (
        <span
            className={
                'inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ' +
                (isDone
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300')
            }
            aria-label={`status: ${status}`}
        >
            {isDone ? 'Done' : 'Pending'}
        </span>
    );
}
