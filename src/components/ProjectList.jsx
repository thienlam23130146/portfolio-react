import { useEffect, useRef, useState } from 'react';
import { ProjectCard } from './ProjectCard.jsx';
import ProjectDialog from './ProjectDialog.jsx';

const STEP_INTERVAL_MS = 2000;

export default function ProjectList({ projects = [] }) {
  const [selected, setSelected] = useState(null);
  const scrollerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track || projects.length <= 1) return;

    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    let paused = false;

    const handlePause = () => {
      paused = true;
    };
    const handleResume = () => {
      paused = false;
    };

    scroller.addEventListener('pointerenter', handlePause);
    scroller.addEventListener('pointerleave', handleResume);
    scroller.addEventListener('focusin', handlePause);
    scroller.addEventListener('focusout', handleResume);

    const timer = window.setInterval(() => {
      if (paused || selected) return;

      const firstCard = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).gap) || 24;
      const step = firstCard
        ? firstCard.getBoundingClientRect().width + gap
        : 320;

      const maxScrollLeft = scroller.scrollWidth - scroller.clientWidth;
      if (maxScrollLeft <= 0) return;

      if (scroller.scrollLeft + step >= maxScrollLeft - 4) {
        scroller.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        scroller.scrollBy({ left: step, behavior: 'smooth' });
      }
    }, STEP_INTERVAL_MS);

    return () => {
      window.clearInterval(timer);
      scroller.removeEventListener('pointerenter', handlePause);
      scroller.removeEventListener('pointerleave', handleResume);
      scroller.removeEventListener('focusin', handlePause);
      scroller.removeEventListener('focusout', handleResume);
    };
  }, [projects, selected]);

  if (projects.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
        Không có dự án phù hợp.
      </p>
    );
  }

  return (
    <>
      <div
        ref={scrollerRef}
        className="no-scrollbar relative scroll-smooth overflow-x-auto pb-2"
      >
        <div ref={trackRef} className="flex w-max items-stretch gap-6">
          {projects.map((p) => (
            <div
              key={p.id}
              className="flex h-auto w-72 shrink-0 sm:w-80 md:w-96"
            >
              <div className="w-full">
                <ProjectCard project={p} onOpen={setSelected} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
