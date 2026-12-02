
import { useEffect, useRef, useState } from 'react';
import { ThemeToggle } from './ThemeToggle.jsx';



const navItems = [
  { id: 'home', label: 'Giới thiệu' },
  { id: 'skills', label: 'Kỹ năng' },
  { id: 'education', label: 'Học vấn' },
  { id: 'projects', label: 'Dự án' },
  { id: 'repos', label: 'GitHub' },
  { id: 'contact', label: 'Liên hệ' },
];



export default function Header() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  /* SCROLL SPY */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      let currentSection = 'home';

      const scrollPadding =
        parseFloat(
          getComputedStyle(document.documentElement)
            .scrollPaddingTop
        ) || 0;

      navItems.forEach(({ id }) => {
        const section = document.getElementById(id);

        if (!section) return;

        const scrollMargin =
          parseFloat(
            getComputedStyle(section).scrollMarginTop
          ) || 0;

        const offset = Math.max(
          (headerRef.current?.offsetHeight || 70) + 30,
          scrollPadding + scrollMargin + 12
        );

        if (section.getBoundingClientRect().top <= offset) {
          currentSection = id;
        }
      });

      const documentHeight =
        document.documentElement.scrollHeight;

      const reachedBottom =
        documentHeight > window.innerHeight &&
        window.scrollY + window.innerHeight >=
          documentHeight - 8;

      if (reachedBottom) {
        currentSection = navItems[navItems.length - 1].id;
      }

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  /* CLOSE MOBILE MENU */

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const media = window.matchMedia('(min-width: 768px)');

    const handleResize = (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    media.addEventListener('change', handleResize);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      media.removeEventListener('change', handleResize);
    };
  }, [menuOpen]);

  /* NAVIGATION HANDLER */

  const handleNavigation = (id) => {
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`
        sticky top-0 z-50
        border-b backdrop-blur-xl
        transition-all duration-300
        ${
          scrolled
            ? 'border-brand-200/60 bg-white/95 shadow-md dark:border-brand-900/60 dark:bg-slate-950/95'
            : 'border-stone-200/70 bg-white/80 dark:border-slate-800 dark:bg-slate-950/75'
        }
      `}
    >
      <div
        className="
          mx-auto flex min-h-[4.5rem]
          w-full max-w-6xl flex-wrap
          items-center justify-between
          gap-x-4 px-4 sm:px-6 lg:px-8
        "
      >
        {/* LOGO */}

        <a
          href="#home"
          onClick={() => handleNavigation('home')}
          aria-label="VTTT - Trang chủ"
          className="
            group order-1 inline-flex
            items-center gap-1.5 py-4
          "
        >
          <span
            aria-hidden="true"
            className="
              text-xl text-brand-500
              transition-transform duration-500
              group-hover:rotate-90
              dark:text-brand-300
              motion-reduce:transform-none
            "
          >
            ✦
          </span>

          <span
            className="
              bg-gradient-to-r
              from-brand-800 to-pink-500
              bg-clip-text text-xl
              font-extrabold tracking-widest
              text-transparent
              dark:from-brand-200 dark:to-pink-300
            "
          >
            VTTT
          </span>
        </a>

        {/* NAVIGATION */}

        <nav
          id="main-navigation"
          aria-label="Điều hướng chính"
          className={`
            order-3 w-full pb-4
            md:order-2 md:block md:w-auto md:pb-0
            ${menuOpen ? 'block' : 'hidden'}
          `}
        >
          <ul
            className="
              flex flex-col gap-1
              md:flex-row md:items-center md:gap-2
            "
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() =>
                      handleNavigation(item.id)
                    }
                    aria-current={
                      isActive ? 'location' : undefined
                    }
                    className={`
                      group relative flex
                      items-center justify-between
                      rounded-xl px-4 py-3
                      text-sm font-semibold
                      transition-all duration-300
                      md:px-3 md:py-2 md:text-base
                      ${
                        isActive
                          ? 'bg-brand-50 text-brand-800 dark:bg-brand-900/25 dark:text-brand-300'
                          : 'text-slate-600 hover:bg-brand-50 hover:text-brand-700 dark:text-slate-300 dark:hover:bg-brand-900/20 dark:hover:text-brand-300'
                      }
                    `}
                  >
                    {item.label}

                    {/* Mobile arrow */}

                    <span
                      aria-hidden="true"
                      className="text-brand-400 md:hidden"
                    >
                      →
                    </span>

                    {/* Active underline */}

                    <span
                      aria-hidden="true"
                      className={`
                        absolute inset-x-3 bottom-0
                        hidden h-[2px] rounded-full
                        bg-gradient-to-r
                        from-brand-500 to-pink-400
                        transition-transform duration-300
                        md:block
                        ${
                          isActive
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }
                      `}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* HEADER CONTROLS */}

        <div
          className="
            order-2 flex items-center gap-2
            md:order-3
          "
        >
          <ThemeToggle />

          {/* MOBILE HAMBURGER BUTTON */}

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            aria-label={
              menuOpen ? 'Đóng menu' : 'Mở menu'
            }
            className="
              relative flex h-10 w-10
              cursor-pointer items-center
              justify-center rounded-xl
              text-brand-700
              transition-colors
              hover:bg-brand-50
              dark:text-brand-300
              dark:hover:bg-brand-900/30
              md:hidden
            "
          >
            <span
              className={`
                absolute h-[2px] w-6
                rounded-full bg-current
                transition-transform duration-300
                ${
                  menuOpen
                    ? 'rotate-45'
                    : '-translate-y-2'
                }
              `}
            />

            <span
              className={`
                absolute h-[2px] w-6
                rounded-full bg-current
                transition-opacity duration-300
                ${menuOpen ? 'opacity-0' : 'opacity-100'}
              `}
            />

            <span
              className={`
                absolute h-[2px] w-6
                rounded-full bg-current
                transition-transform duration-300
                ${
                  menuOpen
                    ? '-rotate-45'
                    : 'translate-y-2'
                }
              `}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
