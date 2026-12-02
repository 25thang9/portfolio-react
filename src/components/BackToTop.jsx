
import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.js';

export default function BackToTop() {
  const { t } = useLanguage();

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 400);
    }

    handleScroll();

    window.addEventListener(
      'scroll',
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll
      );
    };
  }, []);

  function scrollToTop() {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label={t(
        'Quay về đầu trang',
        'Back to top'
      )}
      title={t(
        'Quay về đầu trang',
        'Back to top'
      )}
      className={`
        fixed bottom-6 right-6 z-40
        flex h-12 w-12
        cursor-pointer items-center
        justify-center rounded-xl
        border border-brand-300
        bg-white/90 text-brand-700
        shadow-lg backdrop-blur-md
        transition-all duration-300
        hover:-translate-y-1
        hover:border-brand-500
        hover:bg-brand-100
        sm:bottom-8 sm:right-8
        dark:border-brand-700
        dark:bg-slate-900/90
        dark:text-brand-300
        dark:hover:bg-brand-900/60
        dark:shadow-[0_0_20px_rgba(168,85,247,0.2)]
        motion-reduce:transition-none
        motion-reduce:transform-none
        ${
          visible
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }
      `}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-6 w-6"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  );
}
