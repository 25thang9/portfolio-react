
import Typewriter from './Typewriter.jsx';

const roles = [
  'Robotics & AI Research',
  'Machine Learning',
  'Reinforcement Learning',
  'Intelligent Control Systems',
  'Embedded Systems Development',
  'Software Development',
];

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative mt-6 overflow-hidden
        rounded-[1.8rem]
        border border-stone-200
        bg-white px-6 py-10 shadow-sm
        sm:px-10 sm:py-12
        lg:px-[3.2rem]
        dark:border-brand-900/60
        dark:bg-slate-900/85
        dark:backdrop-blur-sm
      "
    >
      {/* DECORATIVE BACKGROUND */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-24 -top-32
          h-80 w-80 rounded-full
          bg-brand-100/70 blur-3xl
          dark:bg-brand-900/30
        "
      />

      <div
        className="
          relative z-10 grid
          items-center gap-10
          lg:grid-cols-[1.5fr_1fr]
          lg:gap-12
        "
      >
        {/* PERSONAL INFORMATION */}

        <div className="order-2 lg:order-1">
          <p
            className="
              mb-4 inline-block rounded-full
              border border-brand-200
              bg-brand-50 px-4 py-2
              text-sm font-semibold
              tracking-wide text-brand-800
              dark:border-brand-800
              dark:bg-brand-900/30
              dark:text-brand-300
            "
          >
            ✦ Xin chào, mình là
          </p>

          {/* FULL NAME */}

          <h1
            className="
              mb-5 bg-gradient-to-r
              from-brand-800 via-brand-600
              to-pink-500 bg-clip-text
              text-[clamp(2.3rem,4vw,3.8rem)]
              font-bold leading-tight
              tracking-tight text-transparent
              dark:from-brand-100
              dark:via-brand-300
              dark:to-pink-300
            "
          >
            Vũ Thị Thanh Thảo
          </h1>

          {/* TYPEWRITER EFFECT */}

          <p
            className="
              mb-4 min-h-[3.5rem]
              text-lg font-semibold
              text-brand-700
              sm:min-h-14 sm:text-xl
              dark:text-brand-300
            "
          >
            <Typewriter
              words={roles}
              typingSpeed={75}
              deletingSpeed={40}
              pause={1800}
            />
          </p>

          {/* PERSONAL INTRODUCTION */}

          <p
            className="
              mb-7 max-w-[39rem]
              text-[1.06rem] leading-[1.85]
              text-slate-600
              dark:text-slate-300
            "
          >
            Mình là sinh viên năm cuối chuyên ngành Vật lý
            Tin học, định hướng nghiên cứu Robotics, Trí tuệ
            nhân tạo, Học máy và Học tăng cường. Mình quan
            tâm đến các ứng dụng điều khiển thông minh,
            mô phỏng, hệ thống nhúng và phát triển phần mềm,
            hướng đến việc kết hợp các thuật toán AI với
            hệ thống robot trong thực tế.
          </p>

          {/* ACTION BUTTONS */}

          <div className="flex flex-wrap gap-3">

            <a
              href="#projects"
              className="
                inline-flex items-center justify-center
                rounded-xl bg-gradient-to-r
                from-brand-700 to-pink-600
                px-5 py-3 font-semibold text-white
                shadow-sm transition-all duration-300
                hover:-translate-y-1 hover:shadow-lg
                dark:from-brand-500 dark:to-pink-300
                dark:text-slate-950
                motion-reduce:transform-none
              "
            >
              Xem dự án →
            </a>

            <a
              href="#contact"
              className="
                inline-flex items-center justify-center
                rounded-xl border border-brand-300
                px-5 py-3 font-semibold text-brand-700
                transition-all duration-300
                hover:bg-brand-50
                dark:border-brand-700
                dark:text-brand-300
                dark:hover:bg-brand-900/30
              "
            >
              Liên hệ
            </a>

          </div>
        </div>

        {/* PROFILE AVATAR */}

        <div
          className="
            order-1 flex items-center
            justify-center lg:order-2
          "
        >
          <div className="group relative">

            {/* AVATAR GLOWING BACKGROUND */}

            <div
              aria-hidden="true"
              className="
                absolute -inset-5 rounded-full
                bg-gradient-to-br
                from-brand-300 to-pink-300
                opacity-30 blur-3xl
                transition-opacity duration-500
                group-hover:opacity-60
                dark:from-brand-600
                dark:to-pink-500
                dark:opacity-40
              "
            />

            {/* GRADIENT AVATAR BORDER */}

            <div
              className="
                relative h-56 w-56 rounded-full
                bg-gradient-to-br
                from-brand-300 via-brand-600
                to-pink-400 p-[4px] shadow-xl
                transition-transform duration-500
                group-hover:scale-105
                sm:h-64 sm:w-64
                lg:h-72 lg:w-72
                motion-reduce:transform-none
              "
            >
              <img
                src={`${import.meta.env.BASE_URL}avatar.webp`}
                alt="Ảnh đại diện cá nhân"
                width="900"
                height="1195"
                fetchPriority="high"
                className="
                  h-full w-full rounded-full
                  border-4 border-white
                  object-cover object-[center_40%]
                  dark:border-slate-900
                "
              />
            </div>

            {/* DECORATIVE SPARKLES */}

            <span
              aria-hidden="true"
              className="
                absolute -right-3 top-3
                text-3xl text-brand-500
                dark:text-brand-300
                dark:drop-shadow-[0_0_8px_#d8b4fe]
                motion-safe:animate-pulse
              "
            >
              ✦
            </span>

            <span
              aria-hidden="true"
              className="
                absolute -left-3 bottom-8
                text-xl text-pink-400
                dark:text-pink-300
                motion-safe:animate-pulse
              "
            >
              ✧
            </span>

          </div>
        </div>

      </div>
    </section>
  );
}
