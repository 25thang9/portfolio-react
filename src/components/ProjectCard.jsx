import { useLanguage } from '../context/LanguageContext.js';
import { getEnglishProject } from '../data/projectTranslations.js';
import HeartIcon from './HeartIcon.jsx';
export default function ProjectCard({ project, onOpen, isFavorite = false, onToggleFavorite }) {
  const { t } = useLanguage();
  const en = getEnglishProject(project);
  const title = t(project.title, en.title);
  const action = isFavorite ? t('Bỏ yêu thích', 'Remove from favorites') : t('Thêm vào yêu thích', 'Add to favorites');
  return <article className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-slate-900/85 dark:hover:shadow-[0_8px_35px_rgba(168,85,247,0.15)] motion-reduce:transform-none ${isFavorite ? 'border-pink-400 dark:border-pink-500/70' : 'border-stone-200 hover:border-brand-300 dark:border-brand-900/60 dark:hover:border-brand-500'}`}>
    <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-100/60 blur-2xl dark:bg-brand-800/20" />
    <div className="relative mb-4 flex items-start justify-between gap-4">
      <h3 className="min-w-0 break-words text-xl font-bold text-brand-700 dark:text-brand-300">{title}</h3>
      <button type="button" aria-pressed={isFavorite} aria-label={`${action}: ${title}`} title={action} onClick={() => onToggleFavorite(project.id)} className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-all duration-300 hover:scale-110 active:scale-90 motion-reduce:transform-none ${isFavorite ? 'border-pink-300 bg-pink-100 text-pink-600 dark:border-pink-700 dark:bg-pink-900/30 dark:text-pink-400' : 'border-brand-200 bg-brand-50 text-brand-500 hover:border-pink-400 hover:text-pink-500 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-300'}`}><HeartIcon filled={isFavorite} /></button>
    </div>
    <p className="relative mb-5 text-sm leading-7 text-slate-600 dark:text-slate-300">{t(project.description, en.description)}</p>
    <ul className="relative mt-auto flex flex-wrap gap-2">{project.tags.map((tag) => <li key={tag} className="rounded-lg border border-brand-100 bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-800 dark:border-brand-800/50 dark:bg-brand-900/25 dark:text-brand-200">{tag}</li>)}</ul>
    <div className="relative mt-5 border-t border-brand-100 pt-4 dark:border-brand-900/60"><button type="button" onClick={onOpen} className="group/details inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-pink-600 dark:text-brand-300 dark:hover:text-pink-300">{t('Xem chi tiết', 'View details')}<span aria-hidden="true" className="transition-transform duration-300 group-hover/details:translate-x-1 motion-reduce:transform-none">→</span></button></div>
  </article>;
}
