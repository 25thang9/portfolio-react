
import { useState } from 'react';
import ProjectCard from './ProjectCard.jsx';
import { ProjectDialog } from './ProjectDialog.jsx';

export default function ProjectList({
  projects,
  favoriteIds = [],
  onToggleFavorite,
}) {
  const [selected, setSelected] = useState(null);

  if (projects.length === 0) {
    return (
      <p
        className="
          rounded-2xl border border-dashed
          border-stone-300 bg-white p-6
          text-center font-medium text-slate-500
          dark:border-slate-700
          dark:bg-slate-900
          dark:text-slate-300
        "
      >
        Không có dự án phù hợp.
      </p>
    );
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            isFavorite={favoriteIds.includes(project.id)}
            onToggleFavorite={onToggleFavorite}
            onOpen={() => setSelected(project)}
          />
        ))}
      </div>

      <ProjectDialog
        project={selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
