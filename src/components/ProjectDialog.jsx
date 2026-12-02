import { useEffect, useRef } from 'react';

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;

    if (project && !dlg.open) {
      dlg.showModal();
    } else if (!project && dlg.open) {
      dlg.close();
    }
  }, [project]);

  const tags = project?.tags ?? [];

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="dlg-title"
      className="m-auto w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-left text-slate-900 shadow-xl backdrop:bg-slate-950/70 backdrop:backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
    >
      {project?.image && (
        <div className="mb-4 aspect-16/10 w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <h2
        id="dlg-title"
        className="text-xl font-bold text-slate-900 dark:text-slate-100"
      >
        {project?.title}
      </h2>

      {project?.description && (
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>
      )}

      {tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      <form method="dialog" className="mt-6 flex justify-end">
        <button
          type="submit"
          className="cursor-pointer rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
        >
          Đóng
        </button>
      </form>
    </dialog>
  );
}