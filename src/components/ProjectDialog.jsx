import { useEffect, useRef, useId } from 'react';
import { useLanguage } from '../context/LanguageContext.js';
import { getEnglishProject } from '../data/projectTranslations.js';
export function ProjectDialog({ project, onClose }) {
  const { t } = useLanguage();
  const ref = useRef(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    else if (!project && dialog.open) dialog.close();
  }, [project]);
  const en = project ? getEnglishProject(project) : null;
  return <dialog ref={ref} onClose={onClose} aria-labelledby={titleId} className="m-auto w-[min(42rem,calc(100%-2rem))] max-h-[85vh] overflow-y-auto rounded-3xl border border-stone-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm dark:border-brand-800 dark:bg-slate-900 dark:text-slate-100">
    {project && <div className="p-6 sm:p-8"><h2 id={titleId} className="text-3xl font-extrabold tracking-tight text-brand-700 dark:text-brand-300">{t(project.title, en.title)}</h2><div className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-brand-500 to-pink-300" /><p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-300">{t(project.description, en.description)}</p><ul className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag) => <li key={tag} className="rounded-xl border border-brand-100 bg-brand-50 px-3 py-1 text-sm font-bold text-brand-800 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-300">{tag}</li>)}</ul><form method="dialog" className="mt-8"><button className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-2xl bg-brand-500 px-5 py-2.5 font-extrabold text-white transition hover:brightness-95 focus-visible:ring-4 focus-visible:ring-brand-300 dark:bg-brand-300 dark:text-slate-950">{t('Đóng', 'Close')}</button></form></div>}
  </dialog>;
}
