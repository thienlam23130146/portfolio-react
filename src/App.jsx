import { useMemo, useState } from 'react';
import { projects } from './data/projects.js';
import { series as measurementSeries } from './data/measurements.js';
import Header from './components/Header.jsx';
import ProjectList from './components/ProjectList.jsx';
import TagFilter from './components/TagFilter.jsx';
import ContactForm from './components/ContactForm.jsx';
import { GitHubRepos } from './components/GitHubRepos.jsx';
import './index.css';

const tags = ['all', ...new Set(projects.flatMap((p) => p.tags ?? []))];

function summarizePoints(points = []) {
  if (!points.length) {
    return { latest: null, min: null, max: null, avg: null };
  }
  const latest = points[points.length - 1];
  const min = Math.min(...points);
  const max = Math.max(...points);
  const avg = Number(
    (points.reduce((sum, val) => sum + val, 0) / points.length).toFixed(1),
  );
  return { latest, min, max, avg };
}

export default function App() {
  const [activeTag, setActiveTag] = useState('all');
  const [selectedSeriesId, setSelectedSeriesId] = useState(
    measurementSeries[0]?.id ?? 'lm35',
  );

  const shownProjects = useMemo(
    () =>
      activeTag === 'all'
        ? projects
        : projects.filter((p) => p.tags?.includes(activeTag)),
    [activeTag],
  );

  const activeSeries =
    measurementSeries.find((item) => item.id === selectedSeriesId) ??
    measurementSeries[0];

  const stats = useMemo(
    () => summarizePoints(activeSeries?.points),
    [activeSeries],
  );

  const maxPoint = stats.max && stats.max > 0 ? stats.max : 1;

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Header />

        <main className="mt-8 space-y-14">
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="space-y-6 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-left">
                <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
                  Dự án nổi bật
                </p>
                <h2
                  id="projects-heading"
                  className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100"
                >
                  Danh sách dự án
                </h2>
              </div>
              <span className="w-fit rounded-full bg-slate-200/80 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {shownProjects.length} dự án
              </span>
            </div>

            <TagFilter
              tags={tags}
              activeTag={activeTag}
              onChange={setActiveTag}
            />

            <ProjectList projects={shownProjects} />
          </section>

          {activeSeries && (
            <section
              id="measurements"
              aria-labelledby="measurements-heading"
              className="space-y-6 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-left">
                  <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
                    Dữ liệu cảm biến
                  </p>
                  <h2
                    id="measurements-heading"
                    className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100"
                  >
                    {activeSeries.label}
                  </h2>
                </div>

                <div
                  role="group"
                  aria-label="Chọn chuỗi dữ liệu đo"
                  className="inline-flex flex-wrap gap-2"
                >
                  {measurementSeries.map((item) => {
                    const isSelected = item.id === activeSeries.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedSeriesId(item.id)}
                        className={`cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                          isSelected
                            ? 'bg-slate-900 text-white shadow-xs dark:bg-slate-100 dark:text-slate-900'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-slate-200/80 bg-white p-4 text-left dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Mới nhất
                  </p>
                  <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">
                    {stats.latest} {activeSeries.unit}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-white p-4 text-left dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Trung bình
                  </p>
                  <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">
                    {stats.avg} {activeSeries.unit}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-white p-4 text-left dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Thấp nhất
                  </p>
                  <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">
                    {stats.min} {activeSeries.unit}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-white p-4 text-left dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Cao nhất
                  </p>
                  <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">
                    {stats.max} {activeSeries.unit}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex h-44 items-end gap-2 pt-4">
                  {activeSeries.points.map((val, idx) => {
                    const heightPercent = Math.max(
                      8,
                      Math.round((val / maxPoint) * 100),
                    );
                    return (
                      <div
                        key={`${activeSeries.id}-${idx}`}
                        className="group flex h-full flex-1 flex-col items-center justify-end gap-1"
                      >
                        <span className="hidden text-[10px] font-medium text-slate-500 group-hover:block dark:text-slate-400">
                          {val}
                        </span>
                        <div
                          title={`Mẫu #${idx + 1}: ${val} ${activeSeries.unit}`}
                          style={{ height: `${heightPercent}%` }}
                          className="w-full rounded-t-md bg-amber-500/85 transition-all group-hover:bg-amber-500 dark:bg-amber-400/80 dark:group-hover:bg-amber-400"
                        />
                        <span className="text-[10px] text-slate-400">
                          {idx + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          <section
            id="github-repos"
            aria-labelledby="github-heading"
            className="space-y-6 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
          >
            <div className="text-left">
              <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
                Mã nguồn mở
              </p>
              <h2
                id="github-heading"
                className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100"
              >
                Repo GitHub
              </h2>
            </div>
            <GitHubRepos username="thienlam23130146" />
          </section>

          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="space-y-6 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
          >
            <div className="text-left">
              <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
                Kết nối
              </p>
              <h2
                id="contact-heading"
                className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100"
              >
                Liên hệ
              </h2>
            </div>
            <ContactForm />
          </section>
        </main>
      </div>
    </div>
  );
}