export function TagFilter({ tags = [], activeTag, onChange }) {
  const normalizedTags = ['all', ...new Set(tags.filter((t) => t && t !== 'all'))];

  return (
    <div
      role="group"
      aria-label="Lọc dự án theo thẻ"
      className="filters flex flex-wrap gap-2"
    >
      {normalizedTags.map((tag) => {
        const isActive = tag === activeTag;
        const label = tag === 'all' ? 'Tất cả' : tag;

        return (
          <button
            key={tag}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange?.(tag)}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
              isActive
                ? 'bg-slate-900 text-white shadow-xs dark:bg-slate-100 dark:text-slate-900'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-amber-500/60 hover:bg-amber-50/60 hover:text-amber-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-amber-400/50 dark:hover:bg-slate-700/80 dark:hover:text-amber-300'
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export default TagFilter;