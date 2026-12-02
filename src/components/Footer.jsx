
import { useLanguage } from '../context/LanguageContext.js';

const cvAvailable = false;

const links = {
  github: 'https://github.com/25thang9',
  linkedin: 'https://www.linkedin.com/in/th%E1%BA%A3o-v%C5%A9-434aa7296/',
  email: 'vuthithanhthao25@gmail.com',
};

const iconClass = `
  inline-flex h-11 w-11
  items-center justify-center
  rounded-xl border border-brand-200
  bg-brand-50 text-brand-700
  transition-all duration-300
  hover:-translate-y-1
  hover:border-brand-400
  hover:shadow-md
  focus-visible:outline-2
  focus-visible:outline-brand-500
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

      {name === 'linkedin' && (
        <>
          <rect x="3" y="8" width="4" height="13" />
          <circle cx="5" cy="4" r="2" />
          <path d="M11 21V8h4v2a4 4 0 0 1 7 3v8h-4v-7a2 2 0 0 0-4 0v7Z" />
        </>
      )}

      {name === 'mail' && (
        <>
          <rect
            x="3"
            y="5"
            width="18"
            height="14"
            rx="2"
          />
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

      {name === 'location' && (
        <>
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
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

      <circle r="2" fill="currentColor" />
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
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        <div
          className="
            flex flex-col items-center
            justify-between gap-6 py-7
            text-center
            sm:flex-row sm:text-left
          "
        >
          <div>
            <a
              href="#home"
              className="
                inline-flex items-center gap-2
                text-xl font-bold
                text-brand-700
                transition-colors
                hover:text-pink-500
                dark:text-brand-300
              "
            >
              ✦ {name}
            </a>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Robotics · AI · Machine Learning
            </p>

            <p
              className="
                mt-2 flex items-center
                justify-center gap-1.5
                text-xs text-slate-500
                sm:justify-start
                dark:text-slate-400
              "
            >
              <FooterIcon name="location" />

              {t(
                'TP. Hồ Chí Minh, Việt Nam',
                'Ho Chi Minh City, Vietnam'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">

            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="GitHub"
              className={iconClass}
            >
              <FooterIcon name="github" />
            </a>

            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              aria-label="LinkedIn"
              className={iconClass}
            >
              <FooterIcon name="linkedin" />
            </a>

            <a
              href={`mailto:${links.email}`}
              title={links.email}
              aria-label={t(
                'Gửi email',
                'Send email'
              )}
              className={iconClass}
            >
              <FooterIcon name="mail" />
            </a>

            {cvAvailable && (
              <a
                href={`${import.meta.env.BASE_URL}cv.pdf`}
                download="Cinderella-Vu-CV.pdf"
                title={t('Tải CV', 'Download CV')}
                aria-label={t(
                  'Tải CV',
                  'Download CV'
                )}
                className={iconClass}
              >
                <FooterIcon name="download" />
              </a>
            )}
          </div>
        </div>

        <div
          className="
            flex flex-col items-center
            justify-between gap-3
            border-t border-brand-100
            py-4 sm:flex-row
            dark:border-brand-900/50
          "
        >
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {year} {name}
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
