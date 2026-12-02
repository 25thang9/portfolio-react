
import { education } from '../data/education.js';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver.js';

/* EDUCATION ICON */

function EducationIcon({ type }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-6 w-6"
    >
      {type === 'school' ? (
        <>
          <path d="M3 21h18" />
          <path d="M5 21V9l7-5 7 5v12" />
          <path d="M9 21v-6h6v6" />
          <path d="M9 11h.01M15 11h.01" />
          <path d="M12 4V1l5 2-5 2" />
        </>
      ) : (
        <>
          <path d="m2 10 10-5 10 5-10 5-10-5Z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
          <path d="M22 10v7" />
        </>
      )}
    </svg>
  );
}

/* LOCATION ICON */

function LocationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

/* REUSABLE EDUCATION CARD */

function EducationCard({ item, index }) {
  const { ref, isVisible } =
    useIntersectionObserver();

  return (
    <li
      ref={ref}
      className={`
        relative pl-16 sm:pl-20
        transition-all duration-700 ease-out
        motion-reduce:translate-y-0
        motion-reduce:opacity-100
        motion-reduce:transition-none
        ${
          isVisible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-6 opacity-0'
        }
      `}
      style={{
        transitionDelay: `${index * 150}ms`,
      }}
    >
      {/* TIMELINE ICON */}

      <div
        className="
          absolute left-0 top-6 z-10
          flex h-11 w-11
          items-center justify-center
          rounded-full border-2
          border-brand-300
          bg-white text-brand-700
          shadow-sm
          sm:h-14 sm:w-14
          dark:border-brand-500
          dark:bg-slate-900
          dark:text-brand-300
          dark:shadow-[0_0_18px_rgba(216,164,238,0.25)]
        "
      >
        <EducationIcon type={item.icon} />
      </div>

      {/* EDUCATION CONTENT */}

      <article
        className="
          group relative overflow-hidden
          rounded-2xl border border-stone-200
          bg-white p-5 shadow-sm
          transition-all duration-300
          hover:-translate-y-1
          hover:border-brand-300
          hover:shadow-lg
          sm:p-7
          dark:border-brand-900/60
          dark:bg-slate-900/85
          dark:hover:border-brand-500
          dark:hover:shadow-[0_8px_35px_rgba(168,85,247,0.15)]
          motion-reduce:transform-none
        "
      >
        {/* DECORATIVE GLOW */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-16 -top-16
            h-40 w-40 rounded-full
            bg-brand-100/60 blur-3xl
            dark:bg-brand-800/20
          "
        />

        <div className="relative">

          {/* PERIOD AND STATUS */}

          <div
            className="
              mb-4 flex flex-wrap
              items-center justify-between
              gap-3
            "
          >
            <span
              className="
                rounded-full border
                border-brand-200
                bg-brand-50 px-4 py-1.5
                text-sm font-semibold
                text-brand-700
                dark:border-brand-800
                dark:bg-brand-900/30
                dark:text-brand-300
              "
            >
              {item.period}
            </span>

            <span
              className={`
                inline-flex items-center
                gap-2 text-sm font-medium
                ${
                  item.current
                    ? 'text-brand-700 dark:text-brand-300'
                    : 'text-emerald-700 dark:text-emerald-400'
                }
              `}
            >
              <span
                className={`
                  h-2 w-2 rounded-full
                  ${
                    item.current
                      ? 'bg-brand-500 motion-safe:animate-pulse'
                      : 'bg-emerald-500'
                  }
                `}
              />

              {item.status}
            </span>
          </div>

          {/* SCHOOL NAME */}

          <h3
            className="
              mb-3 text-xl font-bold
              leading-relaxed
              text-slate-800
              sm:text-2xl
              dark:text-slate-100
            "
          >
            {item.school}
          </h3>

          {/* LOCATION */}

          <p
            className="
              flex items-center gap-2
              text-sm text-slate-500
              dark:text-slate-400
            "
          >
            <LocationIcon />
            {item.location}
          </p>

          {/* UNIVERSITY MAJOR */}

          {item.major && (
            <div
              className="
                mt-5 border-t
                border-brand-100 pt-4
                dark:border-brand-900/60
              "
            >
              <p
                className="
                  text-sm font-medium
                  text-slate-600
                  dark:text-slate-300
                "
              >
                Chuyên ngành:{' '}

                <span
                  className="
                    font-semibold
                    text-brand-700
                    dark:text-brand-300
                  "
                >
                  {item.major}
                </span>
              </p>
            </div>
          )}

        </div>
      </article>
    </li>
  );
}

/* MAIN EDUCATION SECTION */

export default function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-24 py-14 sm:py-16"
    >
      {/* SECTION TITLE */}

      <p
        className="
          mb-2 text-xs font-bold
          tracking-[0.2em]
          text-brand-600
          dark:text-brand-300
        "
      >
        ✦ EDUCATION
      </p>

      <h2
        className="
          mb-6 text-3xl font-semibold
          tracking-tight text-brand-700
          dark:text-brand-300
        "
      >
        Học vấn
      </h2>

      <div
        className="
          mb-9 h-1 w-16 rounded-full
          bg-gradient-to-r
          from-brand-500 to-pink-300
        "
      />

      {/* TIMELINE */}

      <ol className="relative space-y-8">

        {/* TIMELINE CONNECTION LINE */}

        <div
          aria-hidden="true"
          className="
            absolute bottom-0 top-0
            left-[21px] w-[2px]
            rounded-full
            bg-gradient-to-b
            from-brand-300
            via-pink-400
            to-brand-100
            sm:left-[27px]
            dark:from-brand-400
            dark:via-pink-400
            dark:to-brand-900
            dark:shadow-[0_0_10px_rgba(216,164,238,0.5)]
          "
        />

        {education.map((item, index) => (
          <EducationCard
            key={item.id}
            item={item}
            index={index}
          />
        ))}

      </ol>
    </section>
  );
}
