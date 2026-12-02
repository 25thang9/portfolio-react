
function HeartIcon({ filled }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
    </svg>
  );
}

export default function ProjectCard({
  project,
  onOpen,
  isFavorite = false,
  onToggleFavorite,
}) {
  return (
    <article
      className={`
        group relative flex h-full flex-col
        overflow-hidden rounded-2xl
        border bg-white p-6 shadow-sm
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-lg
        dark:bg-slate-900/85
        dark:hover:shadow-[0_8px_35px_rgba(168,85,247,0.15)]
        motion-reduce:transform-none
        ${
          isFavorite
            ? 'border-pink-400 dark:border-pink-500/70'
            : 'border-stone-200 hover:border-brand-300 dark:border-brand-900/60 dark:hover:border-brand-500'
        }
      `}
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

      {/* Project title and favorite button */}

      <div className="relative mb-4 flex items-start justify-between gap-4">
        <h3
          className="
            min-w-0 break-words
            text-xl font-bold
            text-brand-700
            dark:text-brand-300
          "
        >
          {project.title}
        </h3>

        <button
          type="button"
          aria-pressed={isFavorite}
          aria-label={`Yêu thích dự án ${project.title}`}
          title={
            isFavorite
              ? 'Bỏ yêu thích'
              : 'Thêm vào yêu thích'
          }
          onClick={() => onToggleFavorite(project.id)}
          className={`
            flex h-10 w-10 shrink-0
            cursor-pointer items-center
            justify-center rounded-xl
            border transition-all duration-300
            hover:scale-110 active:scale-90
            motion-reduce:transform-none
            ${
              isFavorite
                ? 'border-pink-300 bg-pink-100 text-pink-600 dark:border-pink-700 dark:bg-pink-900/30 dark:text-pink-400'
                : 'border-brand-200 bg-brand-50 text-brand-500 hover:border-pink-400 hover:text-pink-500 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-300'
            }
          `}
        >
          <HeartIcon filled={isFavorite} />
        </button>
      </div>

      {/* Project description */}

      <p
        className="
          relative mb-5 text-sm leading-7
          text-slate-600 dark:text-slate-300
        "
      >
        {project.description}
      </p>

      {/* Technology tags */}

      <ul className="relative mt-auto flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="
              rounded-lg border border-brand-100
              bg-brand-50 px-3 py-1.5
              text-xs font-medium text-brand-800
              dark:border-brand-800/50
              dark:bg-brand-900/25
              dark:text-brand-200
            "
          >
            {tag}
          </li>
        ))}
      </ul>

      {/* View project details */}

      <div className="relative mt-5 border-t border-brand-100 pt-4 dark:border-brand-900/60">
        <button
          type="button"
          onClick={onOpen}
          className="
            group/details inline-flex
            cursor-pointer items-center gap-2
            text-sm font-semibold
            text-brand-700
            transition-colors
            hover:text-pink-600
            dark:text-brand-300
            dark:hover:text-pink-300
          "
        >
          Xem chi tiết

          <span
            aria-hidden="true"
            className="
              transition-transform duration-300
              group-hover/details:translate-x-1
              motion-reduce:transform-none
            "
          >
            →
          </span>
        </button>
      </div>
    </article>
  );
}
