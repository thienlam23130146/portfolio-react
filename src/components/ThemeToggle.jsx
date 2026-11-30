import { useEffect } from 'react';
import { Sun, Moon } from 'pulsoicon-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function ThemeToggle() {
  const [dark, setDark] = useLocalStorage('dark', false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', Boolean(dark));
  }, [dark]);

  const handleToggle = () => {
    setDark((prev) => !prev);
  };

  return (
    <button
      type="button"
      aria-pressed={Boolean(dark)}
      aria-label={dark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
      onClick={handleToggle}
      className="
        group inline-flex 
        cursor-pointer 
        items-center 
        gap-2 
        rounded-lg 
        border 
        border-slate-200 
        bg-white 
        px-3 
        py-1.5 
        text-sm 
        font-medium 
        text-slate-700 
        shadow-2xs 
        transition 
        hover:border-amber-500/60 
        hover:bg-amber-50/60 
        hover:text-amber-700
        dark:border-slate-700 
        dark:bg-slate-800 
        dark:text-slate-200 
        dark:hover:border-amber-400/50 
        dark:hover:bg-slate-700 
        dark:hover:text-amber-300"
    >
      {dark ? (
        <Sun size={18} strokeWidth={2} className="text-amber-400" />
      ) : (
        <Moon size={18} strokeWidth={2} className="text-slate-600 group-hover:text-amber-600" />
      )}
      <span>{dark ? 'Chế độ sáng' : 'Chế độ tối'}</span>
    </button>
  );
}

export default ThemeToggle;