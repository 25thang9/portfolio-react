
import { useRepos } from '../hooks/useRepos.js';
import { RepoSkeleton } from './RepoSkeleton.jsx';

/* DANH SÁCH REPOSITORY HIỂN THỊ */

const allowedRepos = [
  'portfolio-react',
  'capstone-flow',
  'finance-planner',
  'KV8000-Machine-Monitoring',
  'warehouse-management-system',
  'CV',
];

/* LIVE DEMO */

const demoLinks = {
  'portfolio-react': 'https://vttt-portfolio.vercel.app/',
};

/* MÀU NGÔN NGỮ LẬP TRÌNH */

const languageColors = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  C: '#555555',
  'C++': '#f34b7d',
  'C#': '#178600',
  MATLAB: '#e16737',
  PHP: '#4F5D95',
  SQL: '#e38c00',
};

/* ICON COMPONENT */

function RepoIcon({ name, className = 'h-5 w-5' }) {
  const paths = {
    repo: [
      'M4 3h16v18H4z',
      'M8 3v18',
      'M11 7h5',
      'M11 11h5',
    ],
    code: [
      'm8 6-6 6 6 6',
      'm16 6 6 6-6 6',
      'm14 4-4 16',
    ],
    external: [
      'M13 5h6v6',
      'm19 5-9 9',
      'M19 13v6H5V5h6',
    ],
    clock: [
      'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z',
      'M12 7v5l3 2',
    ],
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]?.map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}

/* FORMAT DATE */

function formatDate(date) {
  if (!date) return 'Chưa có thông tin';

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Chưa có thông tin';
  }

  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(parsedDate);
}

/* REPOSITORY CARD */

function RepoCard({ repo }) {
  const languageColor =
    languageColors[repo.language] || '#a78bfa';

  const demoUrl =
    demoLinks[repo.name.toLowerCase()] ||
    repo.homepage;

  const hasDemo =
    demoUrl && /^https?:\/\//i.test(demoUrl);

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
      {/* DECORATIVE GLOW */}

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

      {/* REPOSITORY ICON */}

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
          <RepoIcon
            name="repo"
            className="h-6 w-6"
          />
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

      {/* REPOSITORY NAME */}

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
          className="underline-offset-4 hover:underline"
        >
          {repo.name} ↗
        </a>
      </h3>

      {/* DESCRIPTION */}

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

      {/* PROGRAMMING LANGUAGE */}

      <div className="relative mt-auto">
        {repo.language && (
          <span
            className="
              inline-flex items-center gap-2
              rounded-full border border-brand-100
              bg-brand-50 px-3 py-1.5
              text-xs font-medium
              text-slate-700
              dark:border-brand-800/50
              dark:bg-brand-900/25
              dark:text-slate-200
            "
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{
                backgroundColor: languageColor,
              }}
            />

            {repo.language}
          </span>
        )}

        {/* LAST UPDATED */}

        <div
          className="
            mt-4 flex items-center gap-2
            text-xs text-slate-500
            dark:text-slate-400
          "
        >
          <RepoIcon
            name="clock"
            className="h-4 w-4 shrink-0"
          />

          Cập nhật: {formatDate(repo.updated_at)}
        </div>
      </div>

      {/* SOURCE CODE AND LIVE DEMO */}

      <div
        className="
          relative mt-5 flex flex-wrap
          items-center justify-between gap-3
          border-t border-brand-100 pt-4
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
          <RepoIcon name="code" />

          Xem mã nguồn
        </a>

        {hasDemo && (
          <a
            href={demoUrl}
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
            Live Demo

            <RepoIcon
              name="external"
              className="h-4 w-4"
            />
          </a>
        )}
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

  /* LOADING */

  if (loading) {
    return <RepoSkeleton />;
  }

  /* ERROR */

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
        Vui lòng tải lại trang sau.
      </div>
    );
  }

  /* FILTER REPOSITORIES */

  const visibleRepos = allowedRepos
    .map((name) =>
      repos.find(
        (repo) =>
          repo.name.toLowerCase() ===
            name.toLowerCase() &&
          !repo.private
      )
    )
    .filter(Boolean);

  return (
    <div>
      {/* DESCRIPTION */}

      <p
        className="
          mb-8 max-w-2xl text-base leading-8
          text-slate-600 dark:text-slate-300
        "
      >
        Những repository trong quá trình học tập,
        nghiên cứu và phát triển phần mềm của mình.
      </p>

      {/* REPOSITORY LIST */}

      {visibleRepos.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleRepos.map((repo) => (
            <RepoCard
              key={repo.id}
              repo={repo}
            />
          ))}
        </div>
      ) : (
        <div
          className="
            rounded-2xl border border-dashed
            border-brand-200 p-8 text-center
            text-slate-500
            dark:border-brand-800
            dark:text-slate-400
          "
        >
          Chưa có repository để hiển thị.
        </div>
      )}

      {/* GITHUB PROFILE */}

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
          Xem trang GitHub cá nhân

          <RepoIcon
            name="external"
            className="h-4 w-4"
          />
        </a>
      </div>
    </div>
  );
}
