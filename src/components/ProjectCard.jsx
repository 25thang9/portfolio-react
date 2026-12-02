export default function ProjectCard({ project, onOpen }) {
  return (
    <article
      className="
        flex h-full flex-col rounded-[1.15rem]
        border border-stone-200 bg-white p-6 shadow-sm
        transition hover:-translate-y-0.5 hover:shadow-md
        motion-reduce:transition-none
        motion-reduce:hover:translate-y-0
        dark:border-slate-700 dark:bg-slate-800
      "
    >
      <h3 className="mb-3 text-[1.15rem] font-semibold leading-[1.2] text-slate-900 dark:text-slate-100">
        {project.title}
      </h3>

      <p className="text-base font-normal leading-7 text-slate-600 dark:text-slate-300">
        {project.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-lg border border-stone-300 px-2 py-1 text-sm font-medium text-brand-700 dark:border-slate-600 dark:text-brand-300"
          >
            {tag}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onOpen}
        className="
          mt-5 w-fit rounded-[0.85rem]
          bg-brand-500 px-4 py-2
          text-base font-semibold text-slate-950
          shadow-sm transition
          hover:-translate-y-0.5 hover:brightness-95
          motion-reduce:transition-none
          motion-reduce:hover:translate-y-0
        "
      >
        Xem chi tiết
      </button>
    </article>
  );
}