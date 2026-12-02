export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative mt-6 overflow-hidden
        rounded-[1.8rem] border border-stone-200
        bg-white px-6 py-10 shadow-sm
        sm:px-10 sm:py-12
        lg:px-[3.2rem]
        dark:border-slate-700 dark:bg-slate-900
      "
    >
      <div className="absolute -right-24 -top-32 h-64 w-64 rounded-full bg-teal-50/80 dark:bg-teal-900/20" />

      <div className="relative z-10">
        <p className="mb-3 inline-block rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-[0.95rem] font-semibold tracking-[0.03em] text-teal-800 dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300">
          Xin chào, mình là
        </p>

        <h1 className="mb-4 text-[clamp(2.6rem,5vw,4.05rem)] font-semibold leading-[1.2] tracking-[-0.045em] text-slate-900 dark:text-slate-100">
          Vũ Thị Thanh Thảo
        </h1>

        <p className="mb-6 max-w-[39rem] text-[1.06rem] font-normal leading-[1.82] text-slate-600 dark:text-slate-300">
          Mình là sinh viên năm 4 chuyên ngành Vật lý Tin học,
          quan tâm đến lập trình, xử lý dữ liệu, mô phỏng và
          phát triển các ứng dụng web đơn giản.
        </p>

        <a
          href="#contact"
          className="
            inline-flex items-center justify-center
            rounded-[0.85rem] bg-brand-500
            px-5 py-3 text-base font-semibold
            text-slate-950 no-underline shadow-sm
            transition
            hover:-translate-y-0.5 hover:brightness-95
            motion-reduce:transition-none
            motion-reduce:hover:translate-y-0
          "
        >
          Liên hệ
        </a>
      </div>
    </section>
  );
}