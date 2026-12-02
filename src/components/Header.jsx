
import { useEffect, useRef, useState } from 'react';
import { ThemeToggle } from './ThemeToggle.jsx';
import { useLanguage } from '../context/LanguageContext.js';

/* NAVIGATION ITEMS */

const navItems = [
  {
    id: 'home',
    vi: 'Giới thiệu',
    en: 'About',
  },
  {
    id: 'education',
    vi: 'Học vấn',
    en: 'Education',
  },
  {
    id: 'skills',
    vi: 'Kỹ năng',
    en: 'Skills',
  },
  {
    id: 'projects',
    vi: 'Dự án',
    en: 'Projects',
  },
  {
    id: 'repos',
    vi: 'GitHub',
    en: 'GitHub',
  },
  {
    id: 'contact',
    vi: 'Liên hệ',
    en: 'Contact',
  },
];

/* NAVIGATION STYLES */

const navItemClass = `
  relative rounded-xl px-3 py-2
  text-sm font-semibold
  transition-all duration-300
`;

const activeClass = `
  bg-brand-100 text-brand-700
  dark:bg-brand-900/40
  dark:text-brand-300
`;

const inactiveClass = `
  text-slate-700
  hover:bg-brand-50
  hover:text-brand-700
  dark:text-slate-300
  dark:hover:bg-brand-900/30
  dark:hover:text-brand-300
`;

/* LANGUAGE TOGGLE */

function LanguageToggle() {
  const {
    language,
    toggleLanguage,
    t,
  } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t(
        'Chuyển sang tiếng Anh',
        'Switch to Vietnamese'
      )}
      title={t(
        'Chuyển sang tiếng Anh',
        'Switch to Vietnamese'
      )}
      className="
        inline-flex cursor-pointer
        items-center gap-2
        rounded-lg px-2 py-2
        text-sm font-bold
        transition-colors duration-300
        hover:bg-brand-100
        dark:hover:bg-brand-900/40
      "
    >
      <span
        className={
          language === 'vi'
            ? 'text-brand-700 dark:text-brand-300'
            : 'text-slate-400'
        }
      >
        VI
      </span>

      <span className="text-slate-300 dark:text-slate-600">
        /
      </span>

      <span
        className={
          language === 'en'
            ? 'text-brand-700 dark:text-brand-300'
            : 'text-slate-400'
        }
      >
        EN
      </span>
    </button>
  );
}

/* HEADER */

export default function Header() {
  const { t } = useLanguage();

  const [activeSection, setActiveSection] =
    useState('home');

  const [menuOpen, setMenuOpen] =
    useState(false);

  const headerRef = useRef(null);

  /* SCROLL SPY */

  useEffect(() => {
    function handleScroll() {
      const headerHeight =
        headerRef.current?.offsetHeight || 70;

      const scrollPadding =
        parseFloat(
          getComputedStyle(document.documentElement)
            .scrollPaddingTop
        ) || 0;

      let currentSection = 'home';

      navItems.forEach((item) => {
        const section =
          document.getElementById(item.id);

        if (!section) return;

        const scrollMargin =
          parseFloat(
            getComputedStyle(section).scrollMarginTop
          ) || 0;

        const offset =
          Math.max(
            headerHeight,
            scrollPadding + scrollMargin
          ) + 20;

        if (
          section.getBoundingClientRect().top <= offset
        ) {
          currentSection = item.id;
        }
      });

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
      ) {
        currentSection = 'contact';
      }

      setActiveSection(currentSection);
    }

    handleScroll();

    window.addEventListener(
      'scroll',
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      'resize',
      handleScroll
    );

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll
      );

      window.removeEventListener(
        'resize',
        handleScroll
      );
    };
  }, []);

  /* CLOSE MENU WITH ESCAPE */

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    window.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      );
    };
  }, []);

  /* NAVIGATION */

  function handleNavigation(id) {
    setActiveSection(id);
    setMenuOpen(false);
  }

  return (
    <header
      className="
        sticky top-0 z-50
        border-b border-stone-200/80
        bg-white/90 backdrop-blur-md
        dark:border-brand-900/50
        dark:bg-slate-950/90
      "
    >
      <div
        ref={headerRef}
        className="
          mx-auto flex min-h-[4.35rem]
          w-full max-w-6xl items-center
          justify-between gap-4
          px-4 sm:px-6 lg:px-8
        "
      >
        {/* LOGO */}

        <a
          href="#home"
          onClick={() => handleNavigation('home')}
          className="
            inline-flex min-h-10 min-w-16
            items-center justify-center
            rounded-xl border border-brand-100
            bg-brand-50 px-3
            text-[1.08rem] font-bold
            tracking-[0.09em]
            text-brand-800 shadow-sm
            no-underline
            transition-all duration-300
            hover:border-brand-400
            hover:shadow-md
            dark:border-brand-800
            dark:bg-brand-900/30
            dark:text-brand-300
          "
        >
          VTTT
        </a>

        {/* DESKTOP NAVIGATION */}

        <nav
          aria-label={t(
            'Điều hướng chính',
            'Main navigation'
          )}
          className="hidden lg:block"
        >
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() =>
                    handleNavigation(item.id)
                  }
                  aria-current={
                    activeSection === item.id
                      ? 'location'
                      : undefined
                  }
                  className={`
                    ${navItemClass}
                    ${
                      activeSection === item.id
                        ? activeClass
                        : inactiveClass
                    }
                  `}
                >
                  {t(item.vi, item.en)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* LANGUAGE AND THEME */}

        <div className="flex items-center gap-2 sm:gap-3">

          <LanguageToggle />

          <span
            aria-hidden="true"
            className="
              h-5 w-px bg-brand-200
              dark:bg-brand-800
            "
          />

          <ThemeToggle />

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            aria-label={
              menuOpen
                ? t('Đóng menu', 'Close menu')
                : t('Mở menu', 'Open menu')
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
            className="
              flex h-10 w-10 cursor-pointer
              items-center justify-center
              rounded-xl border border-brand-200
              text-brand-700
              transition-all duration-300
              hover:bg-brand-50
              lg:hidden
              dark:border-brand-800
              dark:text-brand-300
              dark:hover:bg-brand-900/40
            "
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-6 w-6"
            >
              {menuOpen ? (
                <>
                  <path d="m6 6 12 12" />
                  <path d="M18 6 6 18" />
                </>
              ) : (
                <>
                  <path d="M4 6h16" />
                  <path d="M4 12h16" />
                  <path d="M4 18h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}

      <nav
        id="mobile-navigation"
        aria-label={t(
          'Điều hướng trên điện thoại',
          'Mobile navigation'
        )}
        className={`
          overflow-hidden border-brand-100
          transition-all duration-300
          lg:hidden dark:border-brand-900/50
          ${
            menuOpen
              ? 'max-h-96 border-t opacity-100'
              : 'invisible max-h-0 opacity-0'
          }
        `}
      >
        <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() =>
                  handleNavigation(item.id)
                }
                aria-current={
                  activeSection === item.id
                    ? 'location'
                    : undefined
                }
                className={`
                  block ${navItemClass}
                  ${
                    activeSection === item.id
                      ? activeClass
                      : inactiveClass
                  }
                `}
              >
                {t(item.vi, item.en)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
