import { useMemo, useState } from 'react';
import { projects } from './data/projects.js';
import { series as measurementSeries } from './data/measurements.js';
import Header from './components/Header.jsx';
import ProjectList from './components/ProjectList.jsx';
import TagFilter from './components/TagFilter.jsx';
import LineChart from './components/LineChart.jsx';
import ContactForm from './components/ContactForm.jsx';
import { GitHubRepos } from './components/GitHubRepos.jsx';
import './index.css';

const tags = ['all', ...new Set(projects.flatMap((p) => p.tags ?? []))];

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

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header />

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <main className="space-y-14">
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="scroll-mt-24 space-y-6 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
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

          <div id="measurements" className="scroll-mt-24">
            <LineChart
              seriesList={measurementSeries}
              activeSeries={activeSeries}
              onSelectSeries={setSelectedSeriesId}
            />
          </div>

          <section
            id="github-repos"
            aria-labelledby="github-heading"
            className="scroll-mt-24 space-y-6 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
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
            className="scroll-mt-24 space-y-6 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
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