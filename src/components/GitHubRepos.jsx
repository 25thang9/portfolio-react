import { useRepos } from '../hooks/useRepos';
import { RepoSkeleton } from './RepoSkeleton';

export function GitHubRepos({ username }) {
  const { repos, loading, error } = useRepos(username);

  if (loading) return <RepoSkeleton />;

  if (error) {
    return (
      <p
        role="alert"
        className="rounded-2xl border border-red-200 bg-red-50 p-4 font-medium text-red-700 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-300"
      >
        Lỗi tải repo. Nếu hiện HTTP 403 thì GitHub đang giới hạn số lần gọi API,
        bạn chờ một lúc rồi tải lại trang nhé.
      </p>
    );
  }

  if (!repos || repos.length === 0) {
    return (
      <p className="rounded-2xl border border-stone-200 bg-white p-4 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        Chưa có repo.
      </p>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repos.slice(0, 6).map((repo) => (
        <li
          key={repo.id}
          className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
          <a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="text-lg font-extrabold text-brand-700 underline-offset-4 hover:underline dark:text-brand-300"
          >
            {repo.name}
          </a>

          <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {repo.description || 'Chưa có mô tả cho repo này.'}
          </p>

          <div className="mt-4 flex flex-wrap gap-2 text-sm font-bold">
            {repo.language && (
              <span className="rounded-xl bg-brand-50 px-3 py-1 text-brand-800 dark:bg-slate-800 dark:text-brand-300">
                {repo.language}
              </span>
            )}

            
          </div>
        </li>
      ))}
    </ul>
  );
}