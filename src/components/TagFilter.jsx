import { useLanguage } from '../context/LanguageContext.js';
export default function TagFilter({ tags, activeTag, onChange }) {
  const { t } = useLanguage();
  return <div role="group" aria-label={t('Lọc công nghệ', 'Filter by technology')} className="flex flex-wrap gap-2">
    {['all', ...tags].map((tag) => <button key={tag} type="button" aria-pressed={activeTag === tag} onClick={() => onChange(tag)} className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${activeTag === tag ? 'border-transparent bg-gradient-to-r from-brand-700 to-pink-600 text-white dark:from-brand-300 dark:to-pink-300 dark:text-slate-950' : 'border-brand-200 bg-white text-brand-700 hover:bg-brand-50 dark:border-brand-800 dark:bg-slate-900 dark:text-brand-300 dark:hover:bg-brand-900/30'}`}>{tag === 'all' ? t('Tất cả', 'All') : tag}</button>)}
  </div>;
}
