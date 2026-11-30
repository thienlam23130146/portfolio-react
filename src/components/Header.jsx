import { ThemeToggle } from './ThemeToggle.jsx';

const NAV_ITEMS = [
  { href: '#projects', label: 'Dự án' },
  { href: '#measurements', label: 'Cảm biến' },
  { href: '#github-repos', label: 'GitHub' },
  { href: '#contact', label: 'Liên hệ' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#projects"
          className="text-left transition hover:opacity-85"
        >
          <h1 className="!m-0 text-2xl font-bold tracking-tight sm:text-3xl">
            Dự án của mình
          </h1>
        </a>

        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <nav aria-label="Điều hướng chính" className="flex items-center gap-1 sm:gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-amber-50 hover:text-amber-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-amber-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}