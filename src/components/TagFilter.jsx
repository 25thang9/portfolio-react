export default function TagFilter({
  tags,
  activeTag,
  onChange,
}) {
  const baseClass =
    'rounded-2xl border px-4 py-2 font-bold capitalize transition focus:outline-none focus:ring-4 focus:ring-brand-200 dark:focus:ring-brand-900/40';

  return (
    <div className="mb-8 flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => onChange('all')}
        aria-pressed={activeTag === 'all'}
        className={
          activeTag === 'all'
            ? `${baseClass} border-teal-700 bg-teal-700 text-white dark:border-brand-500 dark:bg-brand-500 dark:text-slate-950`
            : `${baseClass} border-stone-200 bg-white text-teal-800 hover:border-teal-300 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-900 dark:text-teal-300 dark:hover:border-slate-600 dark:hover:bg-slate-800`
        }
      >
        Tất cả
      </button>

      {tags.map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => onChange(tag)}
          aria-pressed={activeTag === tag}
          className={
            activeTag === tag
              ? `${baseClass} border-teal-700 bg-teal-700 text-white dark:border-brand-500 dark:bg-brand-500 dark:text-slate-950`
              : `${baseClass} border-stone-200 bg-white text-teal-800 hover:border-teal-300 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-900 dark:text-teal-300 dark:hover:border-slate-600 dark:hover:bg-slate-800`
          }
        >
          {tag}
        </button>
      ))}
    </div>
  );
}