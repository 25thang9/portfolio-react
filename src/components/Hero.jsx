import Typewriter from './Typewriter.jsx';
import { useLanguage } from '../context/LanguageContext.js';

const roles = ['Robotics & AI Research', 'Machine Learning', 'Reinforcement Learning', 'Intelligent Control Systems', 'Embedded Systems Development', 'Software Development'];

export default function Hero() {
  const { t } = useLanguage();
  const name = t('Vũ Thị Thanh Thảo', 'Vu Thi Thanh Thao');
  return (
    <section id="home" className="scroll-mt-24 pt-6">
      <div className="relative overflow-hidden rounded-[2rem] border border-brand-200 bg-white/90 p-7 shadow-sm sm:p-10 lg:p-12 dark:border-brand-900/60 dark:bg-slate-900/85">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-700/15" />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <span className="mb-5 inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-300">✦ {t('Xin chào, mình là', "Hello, I'm")}</span>
            <h1 className="mb-5 bg-gradient-to-r from-brand-800 via-brand-600 to-pink-600 bg-clip-text text-4xl font-bold leading-tight tracking-tight text-transparent sm:text-5xl dark:from-brand-100 dark:via-brand-300 dark:to-pink-300">{name}</h1>
            <div className="mb-6 min-h-12 text-lg font-semibold text-brand-700 sm:text-xl dark:text-brand-300">
              <Typewriter words={roles} typingSpeed={85} deletingSpeed={45} pause={1800} />
            </div>
            <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
              {t('Mình là sinh viên năm cuối chuyên ngành Vật lý Tin học, định hướng nghiên cứu Robotics, Trí tuệ nhân tạo, Học máy và Học tăng cường. Mình quan tâm đến các ứng dụng điều khiển thông minh, mô phỏng, hệ thống nhúng và phát triển phần mềm, hướng đến việc kết hợp các thuật toán AI với hệ thống robot trong thực tế.', 'I am a final-year Physics Informatics student with research interests in robotics, artificial intelligence, machine learning, and reinforcement learning. I am interested in intelligent control, simulation, embedded systems, and software development, with a focus on integrating AI algorithms into real-world robotic systems.')}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-700 to-pink-600 px-5 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:from-brand-300 dark:to-pink-300 dark:text-slate-950 motion-reduce:transform-none">{t('Xem dự án', 'View projects')} →</a>
              <a href="#contact" className="inline-flex items-center justify-center rounded-xl border border-brand-300 px-5 py-3.5 font-semibold text-brand-700 transition-all duration-300 hover:bg-brand-100 dark:border-brand-700 dark:text-brand-300 dark:hover:bg-brand-900/40">{t('Liên hệ', 'Contact')}</a>
            </div>
          </div>
          <div className="relative mx-auto flex items-center justify-center">
            <div aria-hidden="true" className="absolute inset-0 rounded-full bg-brand-400/20 blur-3xl dark:bg-pink-500/20" />
            <span aria-hidden="true" className="absolute -right-3 top-5 text-3xl text-brand-400 motion-safe:animate-pulse dark:text-brand-300">✦</span>
            <span aria-hidden="true" className="absolute -left-4 bottom-10 text-2xl text-pink-400 motion-safe:animate-pulse">✧</span>
            <div className="relative h-64 w-64 rounded-full bg-gradient-to-br from-brand-400 via-brand-500 to-pink-500 p-1 sm:h-72 sm:w-72 lg:h-80 lg:w-80">
              <div className="h-full w-full overflow-hidden rounded-full border-4 border-white dark:border-slate-900">
                <img src={`${import.meta.env.BASE_URL}avatar.webp`} alt={t(`Ảnh đại diện ${name}`, `Portrait of ${name}`)} className="h-full w-full object-cover" fetchPriority="high" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
