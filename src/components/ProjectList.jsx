import { useState } from 'react';
import ProjectCard from './ProjectCard.jsx';
import { ProjectDialog } from './ProjectDialog.jsx';
import { useLanguage } from '../context/LanguageContext.js';
export default function ProjectList({ projects, favoriteIds = [], onToggleFavorite }) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(null);
  if (!projects.length) return <p className="rounded-2xl border border-dashed border-stone-300 p-6 text-center text-slate-500 dark:border-slate-700 dark:text-slate-300">{t('Không có dự án phù hợp.', 'No matching projects.')}</p>;
  return <><div className="grid gap-6 md:grid-cols-2">{projects.map((project) => <ProjectCard key={project.id} project={project} isFavorite={favoriteIds.includes(project.id)} onToggleFavorite={onToggleFavorite} onOpen={() => setSelected(project)} />)}</div><ProjectDialog project={selected} onClose={() => setSelected(null)} /></>;
}
