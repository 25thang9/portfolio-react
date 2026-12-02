import { useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function ThemeToggle() {
  const [dark, setDark] =
    useLocalStorage('dark', false);

  useEffect(() => {
    document.documentElement
      .classList.toggle('dark', dark);
  }, [dark]);

  return (
    <button
      type="button"
      aria-label={
        dark
          ? 'Chuyển sang chế độ sáng'
          : 'Chuyển sang chế độ tối'
      }
      aria-pressed={dark}
      onClick={() => setDark(!dark)}
      className="
        inline-flex h-11 w-11
        items-center justify-center
        border-0 bg-transparent p-0
        shadow-none
        transition
        hover:scale-110
        focus:outline-none
        focus:ring-0
        focus-visible:outline-none
        focus-visible:ring-0
        motion-reduce:transition-none
        motion-reduce:hover:scale-100
      "
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-7 w-7 transition ${
          dark
            ? 'fill-slate-700 stroke-slate-500'
            : 'fill-yellow-300 stroke-slate-900 drop-shadow-[0_0_5px_rgba(250,204,21,0.65)]'
        }`}
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M8.5 15.5C6.9 14.4 6 12.6 6 10.5a6 6 0 0 1 12 0c0 2.1-.9 3.9-2.5 5-1 .7-1.5 1.5-1.5 2.5h-4c0-1-.5-1.8-1.5-2.5Z" />
      </svg>
    </button>
  );
}