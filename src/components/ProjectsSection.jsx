import { useMemo, useState } from 'react';
import { projects } from '../data/projects.js';
import { getEnglishProject } from '../data/projectTranslations.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { useLanguage } from '../context/LanguageContext.js';
import TagFilter from './TagFilter.jsx';
import ProjectList from './ProjectList.jsx';
import HeartIcon from './HeartIcon.jsx';

function normalizeText(text = '') { return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim(); }
const tags = [...new Set(projects.flatMap((project) => project.tags))].sort((a, b) => a.localeCompare(b));
const inputClass = 'w-full rounded-xl border border-brand-200 bg-white py-3 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-300/30 dark:border-brand-900/60 dark:bg-slate-900 dark:text-slate-200 dark:focus:border-brand-500';
const labelClass = 'mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300';
function SearchIcon({ className = 'h-5 w-5' }) { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className={className}><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5" /></svg>; }
export default function ProjectsSection() {
  const { t, language } = useLanguage();
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [storedFavorites, setFavoriteIds] = useLocalStorage('portfolio-favorite-projects', []);
  const favoriteIds = useMemo(() => Array.isArray(storedFavorites) ? storedFavorites : [], [storedFavorites]);
  function toggleFavorite(id) { setFavoriteIds(favoriteIds.includes(id) ? favoriteIds.filter((item) => item !== id) : [...favoriteIds, id]); }
  const favoriteCount = projects.filter((project) => favoriteIds.includes(project.id)).length;
  const shownProjects = useMemo(() => {
    const keywords = normalizeText(search).split(/\s+/).filter(Boolean);
    const filtered = projects.filter((project) => {
      const en = getEnglishProject(project);
      const text = normalizeText([project.title, project.description, en.title, en.description, ...project.tags].join(' '));
      return keywords.every((keyword) => text.includes(keyword)) && (activeTag === 'all' || project.tags.includes(activeTag)) && (!favoritesOnly || favoriteIds.includes(project.id));
    });
    const title = (project) => language === 'en' ? getEnglishProject(project).title : project.title;
    if (sortOrder === 'az') filtered.sort((a, b) => title(a).localeCompare(title(b), language));
    if (sortOrder === 'za') filtered.sort((a, b) => title(b).localeCompare(title(a), language));
    return filtered;
  }, [search, activeTag, sortOrder, favoritesOnly, favoriteIds, language]);
  function resetFilters() { setSearch(''); setActiveTag('all'); setSortOrder('default'); setFavoritesOnly(false); }
  const hasFilters = search !== '' || activeTag !== 'all' || sortOrder !== 'default' || favoritesOnly;
  const noFavorites = favoritesOnly && favoriteCount === 0;
  return <section id="projects" className="scroll-mt-24 pt-14 sm:pt-16">
    <p className="mb-2 text-xs font-bold tracking-[0.2em] text-brand-600 dark:text-brand-300">✦ MY PROJECTS</p>
    <h2 className="mb-6 text-3xl font-semibold tracking-tight text-brand-700 dark:text-brand-300">{t('Dự án của mình', 'My Projects')}</h2>
    <div className="mb-6 h-1 w-16 rounded-full bg-gradient-to-r from-brand-500 to-pink-300" />
    <p className="mb-8 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">{t('Các dự án mình đã thực hiện hoặc đang phát triển trong quá trình học tập, nghiên cứu và thực hành.', 'Projects I have completed or am developing through my studies, research, and practical work.')}</p>
    <div className="mb-6 rounded-2xl border border-stone-200 bg-white/80 p-5 shadow-sm sm:p-6 dark:border-brand-900/50 dark:bg-slate-900/80 dark:backdrop-blur-sm">
      <div className="grid gap-4 sm:grid-cols-[1fr_190px]">
        <div><label htmlFor="project-search" className={labelClass}>{t('Tìm kiếm dự án', 'Search projects')}</label><div className="relative"><SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-500" /><input id="project-search" type="text" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t('Tên dự án, công nghệ...', 'Project name, technology...')} className={`${inputClass} pl-11 pr-11`} />{search && <button type="button" onClick={() => setSearch('')} aria-label={t('Xóa từ khóa tìm kiếm', 'Clear search')} className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-xl text-slate-400 hover:bg-brand-100 hover:text-brand-700 dark:hover:bg-brand-900/50">×</button>}</div></div>
        <div><label htmlFor="project-sort" className={labelClass}>{t('Sắp xếp', 'Sort by')}</label><select id="project-sort" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} className={`${inputClass} cursor-pointer px-4`}><option value="default">{t('Mặc định', 'Default')}</option><option value="az">{t('Tên A – Z', 'Name A – Z')}</option><option value="za">{t('Tên Z – A', 'Name Z – A')}</option></select></div>
      </div>
      <div className="mt-5 border-t border-brand-100 pt-5 dark:border-brand-900/50"><p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">{t('Lọc theo công nghệ', 'Filter by technology')}</p><TagFilter tags={tags} activeTag={activeTag} onChange={setActiveTag} /></div>
    </div>
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div className="flex flex-wrap items-center gap-3">
      <button type="button" aria-pressed={favoritesOnly} onClick={() => setFavoritesOnly((previous) => !previous)} className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${favoritesOnly ? 'border-pink-400 bg-pink-100 text-pink-700 dark:border-pink-700 dark:bg-pink-900/40 dark:text-pink-300' : 'border-brand-200 bg-white text-brand-700 hover:border-pink-400 hover:text-pink-600 dark:border-brand-800 dark:bg-slate-900 dark:text-brand-300 dark:hover:border-pink-500'}`}><HeartIcon filled={favoritesOnly} />{t('Yêu thích', 'Favorites')}<span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs text-brand-700 dark:bg-brand-900/50 dark:text-brand-200">{favoriteCount}</span></button>
      <p aria-live="polite" className="text-sm text-slate-500 dark:text-slate-400">{t('Hiển thị', 'Showing')}{' '}<strong className="text-brand-700 dark:text-brand-300">{shownProjects.length}/{projects.length}</strong>{' '}{t('dự án', 'projects')}</p>
    </div>{hasFilters && <button type="button" onClick={resetFilters} className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-brand-700 hover:bg-brand-100 dark:text-brand-300 dark:hover:bg-brand-900/40">↻ {t('Đặt lại bộ lọc', 'Reset filters')}</button>}</div>
    {shownProjects.length ? <ProjectList projects={shownProjects} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} /> : <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-brand-200 bg-white/60 px-6 py-14 text-center dark:border-brand-900/70 dark:bg-slate-900/60">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">{noFavorites ? <HeartIcon className="h-10 w-10" /> : <SearchIcon className="h-10 w-10" />}</div>
      <h3 className="mb-2 text-xl font-bold text-slate-800 dark:text-slate-100">{noFavorites ? t('Chưa có dự án yêu thích', 'No favorite projects yet') : t('Không tìm thấy dự án', 'No projects found')}</h3><p className="mb-6 text-sm text-slate-500 dark:text-slate-400">{noFavorites ? t('Bấm vào trái tim trên dự án để lưu lại.', 'Click a heart to save a project.') : t('Hãy thử từ khóa hoặc bộ lọc khác.', 'Try another keyword or filter.')}</p><button type="button" onClick={resetFilters} className="cursor-pointer rounded-xl bg-gradient-to-r from-brand-700 to-pink-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:shadow-lg dark:from-brand-300 dark:to-pink-300 dark:text-slate-950">{t('Xem tất cả dự án', 'View all projects')}</button>
    </div>}
  </section>;
}
