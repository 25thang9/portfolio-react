
import { useEffect, useId } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function ThemeToggle() {
  const [dark, setDark] = useLocalStorage('dark', false);
  const id = useId();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const label = dark
    ? 'Chuyển sang chế độ sáng'
    : 'Chuyển sang chế độ tối';

  return (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      aria-label={label}
      aria-pressed={dark}
      title={label}
      className="
        group relative
        flex h-12 w-12 shrink-0
        cursor-pointer
        items-center justify-center
        border-0 bg-transparent
        p-0
        transition-transform duration-500
        hover:scale-110
        active:scale-90
        focus-visible:outline-2
        focus-visible:outline-brand-500
        focus-visible:outline-offset-4
        motion-reduce:transform-none
      "
    >
      {dark ? (
        /* REALISTIC MOON */
        <svg
          viewBox="0 0 60 60"
          aria-hidden="true"
          className="
            h-11 w-11 overflow-visible
            drop-shadow-[0_0_9px_rgba(216,180,254,0.65)]
            transition-transform duration-500
            group-hover:-rotate-12
            motion-reduce:transform-none
          "
        >
          <defs>
            <linearGradient
              id={`${id}-moon`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#fffaf1" />
              <stop offset="50%" stopColor="#e9ddf7" />
              <stop offset="100%" stopColor="#c2a9ea" />
            </linearGradient>

            <clipPath id={`${id}-moon-shape`}>
              <path d="
                M31 8
                A22 22 0 1 0 50 39
                A23 23 0 0 1 31 8Z
              " />
            </clipPath>
          </defs>

          <path
            d="
              M31 8
              A22 22 0 1 0 50 39
              A23 23 0 0 1 31 8Z
            "
            fill={`url(#${id}-moon)`}
          />

          {/* Moon surface details */}
          <g
            clipPath={`url(#${id}-moon-shape)`}
            fill="#ab93c5"
          >
            <circle cx="17" cy="26" r="3.5" opacity=".3" />
            <circle cx="24" cy="42" r="4" opacity=".28" />
            <circle cx="14" cy="35" r="2" opacity=".4" />
            <circle cx="35" cy="45" r="2.5" opacity=".25" />
            <circle cx="22" cy="16" r="2" opacity=".3" />
          </g>

          {/* Small surrounding stars */}
          <path
            d="M44 9v10 M39 14h10"
            stroke="#f3e8ff"
            strokeWidth="1.3"
            strokeLinecap="round"
            className="motion-safe:animate-pulse"
          />

          <path
            d="M52 24v6 M49 27h6"
            stroke="#e9d5ff"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          <circle cx="37" cy="25" r="1" fill="#ffffff" />
        </svg>
      ) : (
        /* REALISTIC SUN */
        <svg
          viewBox="0 0 60 60"
          aria-hidden="true"
          className="
            h-11 w-11 overflow-visible
            drop-shadow-[0_0_8px_rgba(251,191,36,0.45)]
            transition-transform duration-700
            group-hover:rotate-45
            motion-reduce:transform-none
          "
        >
          <defs>
            <radialGradient id={`${id}-sun`}>
              <stop offset="0%" stopColor="#fffbd6" />
              <stop offset="60%" stopColor="#ffd36a" />
              <stop offset="100%" stopColor="#ee9b30" />
            </radialGradient>
          </defs>

          {/* Sun rays */}
          {Array.from({ length: 12 }, (_, index) => {
            const angle = (index * Math.PI) / 6;

            return (
              <line
                key={index}
                x1={30 + 20 * Math.cos(angle)}
                y1={30 + 20 * Math.sin(angle)}
                x2={30 + 25 * Math.cos(angle)}
                y2={30 + 25 * Math.sin(angle)}
                stroke="#e8ad48"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            );
          })}

          {/* Sun surface */}
          <circle
            cx="30"
            cy="30"
            r="16"
            fill={`url(#${id}-sun)`}
          />
        </svg>
      )}
    </button>
  );
}
