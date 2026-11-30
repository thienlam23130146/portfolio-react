import { useMemo, useState } from 'react';
import { projects } from './data/projects.js';
import { series as measurementSeries } from './data/measurements.js';
import Header from './components/Header.jsx';
import Hero from './components/hero.jsx';
import ProjectList from './components/ProjectList.jsx';
import TagFilter from './components/TagFilter.jsx';
import LineChart from './components/LineChart.jsx';
import ContactForm from './components/ContactForm.jsx';
import { GitHubRepos } from './components/GitHubRepos.jsx';
import './index.css';

const tags = ['all', ...new Set(projects.flatMap((p) => p.tags ?? []))];

function SectionShell({ id, eyebrow, title, badge, children }) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-24 space-y-6 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-left">
          <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
            {eyebrow}
          </p>
          <h2 id={headingId} className="mt-1 text-2xl font-semibold">
            {title}
          </h2>
        </div>
        {badge && (
          <span className="w-fit rounded-full bg-slate-200/80 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {badge}
          </span>
        )}
      </div>

      {children}
    </section>
  );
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

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header />

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <main className="space-y-14">
          <Hero totalProjects={projects.length} />

          <SectionShell
            id="projects"
            eyebrow="Dự án nổi bật"
            title="Danh sách dự án"
            badge={`${shownProjects.length} dự án`}
          >
            <TagFilter
              tags={tags}
              activeTag={activeTag}
              onChange={setActiveTag}
            />
            <ProjectList projects={shownProjects} />
          </SectionShell>

          <div id="measurements" className="scroll-mt-24">
            <LineChart
              seriesList={measurementSeries}
              activeSeries={activeSeries}
              onSelectSeries={setSelectedSeriesId}
            />
          </div>

          <SectionShell
            id="github-repos"
            eyebrow="Mã nguồn mở"
            title="Repo GitHub"
          >
            <GitHubRepos username="thienlam23130146" />
          </SectionShell>

          <SectionShell
            id="contact"
            eyebrow="Kết nối"
            title="Liên hệ"
          >
            <ContactForm />
          </SectionShell>
        </main>
      </div>
    </div>
  );
}