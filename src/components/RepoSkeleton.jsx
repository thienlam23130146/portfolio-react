export function RepoSkeleton({ count = 6 }) {
  const items = Array.from({ length: count }, (_, idx) => idx + 1);

  return (
    <ul
      aria-busy="true"
      aria-label="Đang tải repo"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {items.map((n) => (
        <li
          key={n}
          className="skeleton flex h-36 flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 dark:border-slate-800 dark:bg-slate-800/70"
        >
          <div className="space-y-2.5">
            <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
            <div className="h-3 w-full animate-pulse rounded bg-slate-200/80 dark:bg-slate-700/80" />
            <div className="h-3 w-4/5 animate-pulse rounded bg-slate-200/80 dark:bg-slate-700/80" />
          </div>
          <div className="flex items-center justify-between pt-3">
            <div className="h-3 w-16 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
            <div className="h-3 w-20 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default RepoSkeleton;