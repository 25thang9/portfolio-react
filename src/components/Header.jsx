import { ThemeToggle } from './ThemeToggle.jsx';

const navItemClass =
  'rounded-xl px-3 py-2 text-base font-semibold text-slate-800 transition ' +
  'hover:bg-brand-50 hover:text-brand-700 ' +
  'dark:text-slate-100 dark:hover:bg-slate-800 dark:hover:text-brand-300';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex min-h-[4.35rem] w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 sm:px-6">
        <a
          href="#home"
          className="inline-flex min-h-10 min-w-16 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 px-3 text-[1.08rem] font-semibold tracking-[0.09em] text-brand-800 no-underline shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-brand-300"
        >
          VTTT
        </a>

        <nav>
          <ul className="flex flex-wrap items-center gap-1">
            <li>
              <a
                href="#home"
                className={navItemClass}
              >
                Giới thiệu
              </a>
            </li>

            <li>
              <a
                href="#projects"
                className={navItemClass}
              >
                Dự án
              </a>
            </li>

            <li>
              <a
                href="#repos"
                className={navItemClass}
              >
                Repo GitHub
              </a>
            </li>

            <li>
              <a
                href="#contact"
                className={navItemClass}
              >
                Liên hệ
              </a>
            </li>
          </ul>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}