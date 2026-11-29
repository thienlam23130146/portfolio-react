import { useRepos } from '../hooks/useRepos';
import { RepoSkeleton } from './RepoSkeleton';

function formatUpdatedDate(isoString) {
  if (!isoString) return null;
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

export function GitHubRepos({ username }) {
  const { repos, loading, error } = useRepos(username);

  if (loading) return <RepoSkeleton />;

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 p-4 text-left text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
      >
        Lỗi tải repo từ GitHub. Vui lòng thử lại sau.
      </div>
    );
  }

  if (!repos || repos.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        Chưa có repo công khai nào.
      </div>
    );
  }

  return (
    <ul className="repo-list grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repos.slice(0, 6).map((repo) => {
        const updatedText = formatUpdatedDate(repo.updated_at);

        return (
          <li
            key={repo.id}
            className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-amber-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/90 dark:hover:border-amber-400/50"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-semibold text-slate-900 transition group-hover:text-amber-600 dark:text-slate-100 dark:group-hover:text-amber-400"
                >
                  {repo.name}
                </a>
                <span
                  aria-hidden="true"
                  className="text-sm text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-amber-500"
                >
                  ↗
                </span>
              </div>

              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {repo.description || 'Chưa có mô tả cho repository này.'}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-700/70 dark:text-slate-400">
              <div className="flex items-center gap-3">
                {repo.language && (
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
                    <span className="h-2 w-2 rounded-full bg-amber-500 dark:bg-amber-400" />
                    {repo.language}
                  </span>
                )}
                <span>★ {repo.stargazers_count ?? 0}</span>
              </div>

              {updatedText && <span>Cập nhật {updatedText}</span>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default GitHubRepos;