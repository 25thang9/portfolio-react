
import { useLanguage } from '../context/LanguageContext.js';

const cvAvailable = false;

const navItems = [
  { id: 'home', vi: 'Giới thiệu', en: 'About' },
  { id: 'education', vi: 'Học vấn', en: 'Education' },
  { id: 'skills', vi: 'Kỹ năng', en: 'Skills' },
  { id: 'projects', vi: 'Dự án', en: 'Projects' },
  { id: 'repos', vi: 'GitHub', en: 'GitHub' },
  { id: 'contact', vi: 'Liên hệ', en: 'Contact' },
];

const socialClass = `
  inline-flex items-center gap-2
  rounded-xl border border-brand-200
  bg-brand-50 px-4 py-2.5
  text-sm font-medium text-brand-700
  transition-all duration-300
  hover:-translate-y-1
  hover:border-brand-400
  hover:shadow-md
  dark:border-brand-800/70
  dark:bg-brand-900/25
  dark:text-brand-300
  dark:hover:bg-brand-900/50
  motion-reduce:transform-none
`;

function FooterIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5 shrink-0"
    >
      {name === 'github' && (
        <>
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3" />
          <path d="M15 22v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 6.7-1.6 6.7-7.3A5.7 5.7 0 0 0 19 4a5.3 5.3 0 0 0-.2-3S17.5.6 15 3a14 14 0 0 0-6 0C6.5.6 5.2 1 5.2 1A5.3 5.3 0 0 0 5 4a5.7 5.7 0 0 0-1.7 4c0 5.7 3.4 6.9 6.7 7.3A3.5 3.5 0 0 0 9 18v4" />
        </>
      )}

      {name === 'mail' && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      )}

      {name === 'download' && (
        <>
          <path d="M12 3v12" />
          <path d="m7 10 5 5 5-5" />
          <path d="M4 16v4h16v-4" />
        </>
      )}
    </svg>
  );
}

function ReactIcon() {
  return (
    <svg
      viewBox="-12 -12 24 24"
      aria-hidden="true"
      className="h-6 w-6 text-sky-500 dark:text-sky-300"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <ellipse rx="11" ry="4.5" />
        <ellipse
          rx="11"
          ry="4.5"
          transform="rotate(60)"
        />
        <ellipse
          rx="11"
          ry="4.5"
          transform="rotate(120)"
        />
      </g>

      <circle
        r="2"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Footer() {
  const { t } = useLanguage();

  const name = t(
    'Vũ Thị Thanh Thảo',
    'Cinderella Vu'
  );

  const year = new Date().getFullYear();

  return (
    <footer
      className="
        relative z-10
        border-t border-brand-200/70
        bg-white/60 backdrop-blur-md
        dark:border-brand-900/60
        dark:bg-slate-950/80
      "
    >
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">

        <div className="grid gap-10 pb-9 md:grid-cols-[1.5fr_1fr_1fr]">

          <div>
            <a
              href="#home"
              className="
                mb-4 inline-flex items-center gap-2
                text-2xl font-bold tracking-widest
                text-brand-700
                transition-colors
                hover:text-pink-500
                dark:text-brand-300
              "
            >
              ✦ VTTT
            </a>

            <h3 className="mb-2 text-lg font-semibold text-slate-800 dark:text-slate-100">
              {name}
            </h3>

            <p className="max-w-xs text-sm leading-7 text-slate-500 dark:text-slate-400">
              Robotics · Artificial Intelligence ·
              Machine Learning
            </p>

            <div className="mt-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand-500 motion-safe:animate-pulse" />

              <span className="text-xs text-brand-700 dark:text-brand-300">
                {t(
                  'Không ngừng học hỏi và phát triển',
                  'Always learning and growing'
                )}
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
              {t('Điều hướng', 'Navigation')}
            </h3>

            <nav
              aria-label={t(
                'Điều hướng cuối trang',
                'Footer navigation'
              )}
            >
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="
                        text-sm text-slate-600
                        transition-colors
                        hover:text-brand-700
                        dark:text-slate-400
                        dark:hover:text-brand-300
                      "
                    >
                      {t(item.vi, item.en)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
              {t('Kết nối', 'Connect')}
            </h3>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/25thang9"
                target="_blank"
                rel="noopener noreferrer"
                className={socialClass}
              >
                <FooterIcon name="github" />
                GitHub
              </a>

              <a
                href="#contact"
                className={socialClass}
              >
                <FooterIcon name="mail" />
                {t('Liên hệ', 'Contact')}
              </a>

              {cvAvailable && (
                <a
                  href={`${import.meta.env.BASE_URL}cv.pdf`}
                  download="Cinderella-Vu-CV.pdf"
                  className={socialClass}
                >
                  <FooterIcon name="download" />
                  {t('Tải CV', 'Download CV')}
                </a>
              )}
            </div>
          </div>
        </div>

        <div
          className="
            flex flex-col items-center
            justify-between gap-4
            border-t border-brand-100
            py-6 sm:flex-row
            dark:border-brand-900/50
          "
        >
          <p className="text-center text-xs text-slate-500 dark:text-slate-400">
            © {year} {name}.{' '}
            {t(
              'Bảo lưu mọi quyền.',
              'All rights reserved.'
            )}
          </p>

          <div className="flex items-center gap-2">
            <ReactIcon />

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t(
                'Phát triển bằng',
                'Built with'
              )}{' '}

              <span className="font-semibold text-brand-700 dark:text-brand-300">
                React & Tailwind CSS
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
