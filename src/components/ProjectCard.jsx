import { useState } from 'react';

export function ProjectCard({ project, onOpen }) {
  const [imgError, setImgError] = useState(false);
  const tags = project.tags ?? [];

  const handleOpen = () => {
    onOpen?.(project);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-amber-500/50 hover:shadow-md focus:outline-2 focus:outline-amber-500 dark:border-slate-800 dark:bg-slate-800 dark:hover:border-amber-400/50"
    >
      <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-103"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-4 text-center text-xs font-medium text-slate-400 dark:text-slate-500">
            Chưa có ảnh xem trước cho “{project.title}”
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 text-left">
        <h3 className="text-lg font-semibold text-slate-900 group-hover:text-amber-700 dark:text-slate-100 dark:group-hover:text-amber-300">
          {project.title}
        </h3>

        {project.description && (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.description}
          </p>
        )}

        {tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;