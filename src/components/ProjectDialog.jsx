import { useEffect, useRef } from 'react';

export function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="dlg-title"
      className="m-auto w-[min(42rem,calc(100%-2rem))] rounded-3xl border border-stone-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {project && (
        <div className="p-6 sm:p-8">
          <h2
            id="dlg-title"
            className="text-3xl font-extrabold tracking-tight text-brand-700 dark:text-brand-300"
          >
            {project.title}
          </h2>

          <div className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-brand-500 to-cyan-300" />

          <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-300">
            {project.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-1 text-sm font-bold text-brand-800 dark:border-slate-700 dark:bg-slate-800 dark:text-brand-300"
              >
                {tag}
              </li>
            ))}
          </ul>

          <form method="dialog" className="mt-8">
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-brand-500 px-5 py-2.5 font-extrabold text-slate-950 shadow-sm ring-1 ring-black/5 transition hover:brightness-95 focus:outline-none focus:ring-4 focus:ring-brand-300"
            >
              Đóng
            </button>
          </form>
        </div>
      )}
    </dialog>
  );
}