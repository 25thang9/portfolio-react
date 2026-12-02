
import { useRepos } from '../hooks/useRepos.js';
import { RepoSkeleton } from './RepoSkeleton.jsx';

/* DANH SÁCH REPOSITORY ĐƯỢC HIỂN THỊ */

const allowedRepos = [
  'portfolio-react',
  'capstone-flow',
  'finance-planner',
  'KV8000-Machine-Monitoring',
  'warehouse-management-system',
  'CV',
];

/* REPOSITORY CARD */

function RepoCard({ repo }) {
  return (
    <article
      className="
        group relative flex h-full flex-col
        overflow-hidden rounded-2xl
        border border-stone-200
        bg-white p-6 shadow-sm
        transition-all duration-300
        hover:-translate-y-1
        hover:border-brand-300
        hover:shadow-lg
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

      {/* Repository icon */}

      <div className="relative mb-4 flex items-center justify-between">
        <div
          className="
            flex h-12 w-12 items-center
            justify-center rounded-xl
            bg-brand-50 text-brand-700
            dark:bg-brand-900/40
            dark:text-brand-300
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-6 w-6"
          >
            <path d="M4 3h16v18H4z" />
            <path d="M8 3v18" />
            <path d="M11 7h5" />
            <path d="M11 11h5" />
          </svg>
        </div>

        <span
          className="
            rounded-full border border-brand-200
            px-3 py-1 text-xs font-medium
            text-brand-700
            dark:border-brand-800
            dark:text-brand-300
          "
        >
          Public
        </span>
      </div>

      {/* Repository name */}

      <h3
        className="
          relative mb-3 break-words
          text-xl font-bold
          text-brand-700
          dark:text-brand-300
        "
      >
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline underline-offset-4"
        >
          {repo.name} ↗
        </a>
      </h3>

      {/* Repository description */}

      <p
        className="
          relative mb-5 text-sm leading-7
          text-slate-600
          dark:text-slate-300
        "
      >
        {repo.description ||
          'Chưa có mô tả cho repository này.'}
      </p>

      {/* Programming language */}

      <div className="relative mt-auto flex flex-wrap gap-2">
        {repo.language && (
          <span
            className="
              rounded-full border
              border-brand-200
              bg-brand-50 px-3 py-1.5
              text-xs font-semibold
              text-brand-700
              dark:border-brand-800
              dark:bg-brand-900/30
              dark:text-brand-300
            "
          >
            {repo.language}
          </span>
        )}
      </div>

      {/* View source code */}

      <div
        className="
          relative mt-5 border-t
          border-brand-100 pt-4
          dark:border-brand-900/60
        "
      >
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex items-center gap-2
            text-sm font-semibold
            text-brand-700
            transition-colors
            hover:text-pink-600
            dark:text-brand-300
            dark:hover:text-pink-300
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-5 w-5"
          >
            <path d="m8 6-6 6 6 6" />
            <path d="m16 6 6 6-6 6" />
            <path d="m14 4-4 16" />
          </svg>

          Xem mã nguồn →
        </a>
      </div>
    </article>
  );
}

/* GITHUB REPOSITORIES */

export function GitHubRepos({ username }) {
  const {
    repos = [],
    loading,
    error,
  } = useRepos(username);

  /* Loading state */

  if (loading) {
    return <RepoSkeleton />;
  }

  /* Error state */

  if (error) {
    return (
      <div
        role="alert"
        className="
          rounded-2xl border border-red-200
          bg-red-50 p-6 text-sm text-red-700
          dark:border-red-900/50
          dark:bg-red-950/20
          dark:text-red-300
        "
      >
        Không thể tải dữ liệu GitHub.
        Vui lòng thử lại sau.
      </div>
    );
  }

  /* FILTER ALLOWED REPOSITORIES */

  const visibleRepos = allowedRepos
    .map((name) =>
      repos.find(
        (repo) =>
          repo.name.toLowerCase() === name.toLowerCase()
          && !repo.private
      )
    )
    .filter(Boolean);

  /* Empty state */

  if (visibleRepos.length === 0) {
    return (
      <p className="text-slate-500 dark:text-slate-400">
        Chưa có repository được chọn để hiển thị.
      </p>
    );
  }

  return (
    <div>
      {/* Repository list */}

      <div
        className="
          grid grid-cols-1 gap-5
          sm:grid-cols-2 lg:grid-cols-3
        "
      >
        {visibleRepos.map((repo) => (
          <RepoCard
            key={repo.id}
            repo={repo}
          />
        ))}
      </div>

      {/* VIEW GITHUB PROFILE */}

      <div className="mt-7 flex justify-center">
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex items-center
            justify-center gap-2
            rounded-xl border border-brand-300
            bg-white/80 px-5 py-3
            text-sm font-semibold
            text-brand-700
            transition-all duration-300
            hover:bg-brand-50
            dark:border-brand-700
            dark:bg-slate-900/80
            dark:text-brand-300
            dark:hover:bg-brand-900/40
          "
        >
          Xem trang GitHub cá nhân ↗
        </a>
      </div>
    </div>
  );
}
