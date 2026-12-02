export function RepoSkeleton() {
  return (
    <ul
      aria-busy="true"
      aria-label="Đang tải repo"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {[1, 2, 3].map((n) => (
        <li
          key={n}
          className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800"
        >
          <div className="h-6 w-2/3 animate-pulse rounded-lg bg-stone-200 motion-reduce:animate-none dark:bg-slate-700" />

          <div className="mt-4 h-4 w-full animate-pulse rounded bg-stone-200 motion-reduce:animate-none dark:bg-slate-700" />

          <div className="mt-2 h-4 w-5/6 animate-pulse rounded bg-stone-200 motion-reduce:animate-none dark:bg-slate-700" />
        </li>
      ))}
    </ul>
  );
}