
import { useState } from 'react';
import { skillGroups } from '../data/skills.js';

const iconPaths = {
  code: [
    'M8 6 2 12l6 6',
    'm16 6 6 6-6 6',
    'm14 4-4 16',
  ],
  brain: [
    'M12 5a3 3 0 0 0-6-1 4 4 0 0 0-2 7 4 4 0 0 0 2 7 3 3 0 0 0 6 1V5Z',
    'M12 5a3 3 0 0 1 6-1 4 4 0 0 1 2 7 4 4 0 0 1-2 7 3 3 0 0 1-6 1',
    'M8 9c0 2 2 3 4 3',
    'M16 9c0 2-2 3-4 3',
  ],
  robot: [
    'M12 3v4',
    'M9 3h6',
    'M5 7h14v13H5z',
    'M2 11v5',
    'M22 11v5',
    'M9 12h.01',
    'M15 12h.01',
    'M9 16h6',
  ],
  simulation: [
    'M3 3v18h18',
    'm6 15 4-5 4 3 6-8',
  ],
  chip: [
    'M6 6h12v12H6z',
    'M9 9h6v6H9z',
    'M9 2v4',
    'M15 2v4',
    'M9 18v4',
    'M15 18v4',
    'M2 9h4',
    'M2 15h4',
    'M18 9h4',
    'M18 15h4',
  ],
  web: [
    'M3 4h18v16H3z',
    'M3 9h18',
    'M7 6.5h.01',
    'M10 6.5h.01',
    'm9 12-3 3 3 3',
    'm15 12 3 3-3 3',
  ],
};

/* SKILL ICON */

function SkillIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-7 w-7"
    >
      {iconPaths[name]?.map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}

/* SKILL CARD */

function SkillCard({ group }) {
  return (
    <article
      className="
        group relative flex h-full flex-col
        overflow-hidden rounded-2xl
        border border-stone-200
        bg-white p-6 shadow-sm
        transition-all duration-300
        hover:-translate-y-1.5
        hover:border-brand-300
        hover:shadow-xl
        dark:border-brand-900/50
        dark:bg-slate-900/85
        dark:hover:border-brand-500
        dark:hover:shadow-[0_8px_35px_rgba(168,85,247,0.15)]
        motion-reduce:transform-none
      "
    >
      {/* Decorative glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-12 -top-12
          h-32 w-32 rounded-full
          bg-brand-100/60 blur-2xl
          dark:bg-brand-800/20
        "
      />

      {/* Category icon */}

      <div
        className="
          relative mb-5 flex h-13 w-13
          items-center justify-center
          rounded-2xl bg-gradient-to-br
          from-brand-100 to-pink-100
          text-brand-700
          transition-transform duration-300
          group-hover:scale-110
          dark:from-brand-900/70
          dark:to-pink-900/30
          dark:text-brand-300
          motion-reduce:transform-none
        "
      >
        <SkillIcon name={group.icon} />
      </div>

      {/* Category title */}

      <h3
        className="
          relative mb-2 text-xl
          font-bold text-slate-800
          dark:text-slate-100
        "
      >
        {group.title}
      </h3>

      {/* Description */}

      <p
        className="
          relative mb-5 text-sm
          leading-6 text-slate-500
          dark:text-slate-400
        "
      >
        {group.description}
      </p>

      {/* Technology tags */}

      <div className="relative mt-auto flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="
              rounded-lg border
              border-brand-100
              bg-brand-50 px-3 py-1.5
              text-xs font-medium
              text-brand-800
              transition-colors
              hover:border-brand-400
              hover:bg-brand-200
              dark:border-brand-800/50
              dark:bg-brand-900/25
              dark:text-brand-200
              dark:hover:bg-brand-800/50
            "
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}

/* SKILLS & TECHNOLOGIES SECTION */

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState('all');

  const filters = [
    { id: 'all', filterLabel: 'Tất cả' },
    ...skillGroups,
  ];

  const visibleGroups =
    activeGroup === 'all'
      ? skillGroups
      : skillGroups.filter(
          (group) => group.id === activeGroup
        );

  return (
    <section
      id="skills"
      className="scroll-mt-24 py-14 sm:py-16"
    >
      {/* SECTION TITLE */}

      <p
        className="
          mb-2 text-xs font-bold
          tracking-[0.2em]
          text-brand-600
          dark:text-brand-300
        "
      >
        ✦ SKILLS & TECHNOLOGIES
      </p>

      <h2
        className="
          mb-6 text-3xl font-semibold
          tracking-tight text-brand-700
          dark:text-brand-300
        "
      >
        Kỹ năng & Công nghệ
      </h2>

      <div
        className="
          mb-6 h-1 w-16 rounded-full
          bg-gradient-to-r
          from-brand-500 to-pink-300
        "
      />

      <p
        className="
          mb-8 max-w-2xl text-base
          leading-8 text-slate-600
          dark:text-slate-300
        "
      >
        Những công nghệ, công cụ và kiến thức mình
        đã tiếp cận trong quá trình học tập, nghiên cứu
        và thực hiện các dự án cá nhân.
      </p>

      {/* FILTER BUTTONS */}

      <div
        role="group"
        aria-label="Lọc theo lĩnh vực"
        className="mb-7 flex flex-wrap gap-2"
      >
        {filters.map((filter) => {
          const isActive = activeGroup === filter.id;

          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveGroup(filter.id)}
              className={`
                cursor-pointer rounded-full
                border px-4 py-2
                text-sm font-medium
                transition-all duration-300
                ${
                  isActive
                    ? 'border-transparent bg-gradient-to-r from-brand-700 to-pink-600 text-white shadow-md dark:from-brand-300 dark:to-pink-300 dark:text-slate-950'
                    : 'border-brand-200 bg-white text-brand-700 hover:bg-brand-50 dark:border-brand-800 dark:bg-slate-900 dark:text-brand-300 dark:hover:bg-brand-900/30'
                }
              `}
            >
              {filter.filterLabel}
            </button>
          );
        })}
      </div>

      {/* SKILL CARDS */}

      <div
        className="
          grid grid-cols-1 gap-5
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {visibleGroups.map((group) => (
          <SkillCard
            key={group.id}
            group={group}
          />
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        Hiển thị {visibleGroups.length} nhóm công nghệ.
      </p>
    </section>
  );
}
