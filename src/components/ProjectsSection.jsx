
import { useMemo, useState } from 'react';
import { projects } from '../data/projects.js';
import TagFilter from './TagFilter.jsx';
import ProjectList from './ProjectList.jsx';

function normalizeText(text = '') {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

const tags = [
  ...new Set(projects.flatMap((project) => project.tags)),
].sort((a, b) => a.localeCompare(b));

const inputClass = `
  w-full rounded-xl
  border border-brand-200
  bg-white px-4 py-3
  text-sm text-slate-700
  outline-none
  transition-all duration-300
  focus:border-brand-500
  focus:ring-2 focus:ring-brand-300/30
  dark:border-brand-900/60
  dark:bg-slate-900
  dark:text-slate-200
  dark:focus:border-brand-500
`;

export default function ProjectsSection() {
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');

  /* Search, filter and sort */

  const shownProjects = useMemo(() => {
    const keywords = normalizeText(search)
      .split(/\s+/)
      .filter(Boolean);

    const filtered = projects.filter((project) => {
      const searchableText = normalizeText(
        [
          project.title,
          project.description,
          ...project.tags,
        ].join(' ')
      );

      const matchesSearch = keywords.every(
        (keyword) => searchableText.includes(keyword)
      );

      const matchesTag =
        activeTag === 'all' ||
        project.tags.includes(activeTag);

      return matchesSearch && matchesTag;
    });

    if (sortOrder === 'az') {
      filtered.sort((a, b) =>
        a.title.localeCompare(b.title, 'vi')
      );
    }

    if (sortOrder === 'za') {
      filtered.sort((a, b) =>
        b.title.localeCompare(a.title, 'vi')
      );
    }

    return filtered;
  }, [search, activeTag, sortOrder]);

  const resetFilters = () => {
    setSearch('');
    setActiveTag('all');
    setSortOrder('default');
  };

  const hasFilters =
    search !== '' ||
    activeTag !== 'all' ||
    sortOrder !== 'default';

  return (
    <section
      id="projects"
      className="scroll-mt-24 pt-14 sm:pt-16"
    >
      {/* Section title */}

      <p className="mb-2 text-xs font-bold tracking-[0.2em] text-brand-600 dark:text-brand-300">
        ✦ MY PROJECTS
      </p>

      <h2 className="mb-6 text-3xl font-semibold tracking-tight text-brand-700 dark:text-brand-300">
        Dự án của mình
      </h2>

      <div className="mb-6 h-1 w-16 rounded-full bg-gradient-to-r from-brand-500 to-pink-300" />

      <p className="mb-8 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
        Các dự án mình đã thực hiện hoặc đang phát triển
        trong quá trình học tập, nghiên cứu và thực hành.
      </p>

      {/* Search and sort panel */}

      <div
        className="
          mb-6 rounded-2xl border border-stone-200
          bg-white/80 p-5 shadow-sm sm:p-6
          dark:border-brand-900/50
          dark:bg-slate-900/80
          dark:backdrop-blur-sm
        "
      >
        <div className="grid gap-4 sm:grid-cols-[1fr_190px]">

          {/* Search input */}

          <div>
            <label
              htmlFor="project-search"
              className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
            >
              Tìm kiếm dự án
            </label>

            <div className="relative">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  left-4 top-1/2 h-5 w-5
                  -translate-y-1/2 text-brand-500
                "
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 5 5" strokeLinecap="round" />
              </svg>

              <input
                id="project-search"
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Tên dự án, công nghệ..."
                className={`${inputClass} pl-11 pr-11`}
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="
                    absolute right-3 top-1/2
                    flex h-7 w-7 -translate-y-1/2
                    cursor-pointer items-center
                    justify-center rounded-full
                    text-xl text-slate-400
                    hover:bg-brand-100
                    hover:text-brand-700
                    dark:hover:bg-brand-900/50
                  "
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* Sort select */}

          <div>
            <label
              htmlFor="project-sort"
              className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
            >
              Sắp xếp
            </label>

            <select
              id="project-sort"
              value={sortOrder}
              onChange={(event) =>
                setSortOrder(event.target.value)
              }
              className={`${inputClass} cursor-pointer`}
            >
              <option value="default">Mặc định</option>
              <option value="az">Tên A – Z</option>
              <option value="za">Tên Z – A</option>
            </select>
          </div>
        </div>

        {/* Technology filter */}

        <div className="mt-5 border-t border-brand-100 pt-5 dark:border-brand-900/50">
          <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
            Lọc theo công nghệ
          </p>

          <TagFilter
            tags={tags}
            activeTag={activeTag}
            onChange={setActiveTag}
          />
        </div>
      </div>

      {/* Search results */}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p
          aria-live="polite"
          className="text-sm text-slate-500 dark:text-slate-400"
        >
          Hiển thị{' '}
          <strong className="text-brand-700 dark:text-brand-300">
            {shownProjects.length}/{projects.length}
          </strong>
          {' '}dự án
        </p>

        {hasFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="
              cursor-pointer rounded-lg
              px-3 py-2 text-sm font-medium
              text-brand-700 transition-colors
              hover:bg-brand-100
              dark:text-brand-300
              dark:hover:bg-brand-900/40
            "
          >
            ↻ Đặt lại bộ lọc
          </button>
        )}
      </div>

      {/* Project list or empty state */}

      {shownProjects.length > 0 ? (
        <ProjectList projects={shownProjects} />
      ) : (
        <div
          className="
            flex flex-col items-center
            justify-center rounded-2xl
            border-2 border-dashed border-brand-200
            bg-white/60 px-6 py-14 text-center
            dark:border-brand-900/70
            dark:bg-slate-900/60
          "
        >
          <div
            className="
              mb-5 flex h-20 w-20
              items-center justify-center
              rounded-full bg-brand-100
              text-brand-600
              dark:bg-brand-900/40
              dark:text-brand-300
            "
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              aria-hidden="true"
              className="h-10 w-10"
            >
              <circle cx="10" cy="10" r="7" />
              <path d="m15 15 6 6" />
              <path d="m8 8 4 4M12 8l-4 4" />
            </svg>
          </div>

          <h3 className="mb-2 text-xl font-bold text-slate-800 dark:text-slate-100">
            Không tìm thấy dự án
          </h3>

          <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
            Hãy thử từ khóa hoặc bộ lọc khác.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="
              cursor-pointer rounded-xl
              bg-gradient-to-r from-brand-700 to-pink-600
              px-5 py-3 text-sm font-semibold text-white
              transition-all hover:shadow-lg
              dark:from-brand-300 dark:to-pink-300
              dark:text-slate-950
            "
          >
            Xem tất cả dự án
          </button>
        </div>
      )}
    </section>
  );
}
