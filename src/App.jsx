
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import ContactForm from './components/ContactForm.jsx';
import { GitHubRepos } from './components/GitHubRepos.jsx';
import StarBackground from './components/StarBackground.jsx';

import LanguageProvider from './context/LanguageProvider.jsx';
import { useLanguage } from './context/LanguageContext.js';

import './index.css';

/* SECTION STYLES */

const sectionLabelClass =
  'mb-2 text-xs font-bold tracking-[0.2em] text-brand-600 dark:text-brand-300';

const sectionTitleClass =
  'mb-6 text-3xl font-semibold tracking-tight text-brand-700 dark:text-brand-300';

const sectionLineClass =
  'mb-6 h-1 w-16 rounded-full bg-gradient-to-r from-brand-500 to-pink-300';

/* PORTFOLIO CONTENT */

function PortfolioContent() {
  const { t } = useLanguage();

  return (
    <>
      <StarBackground />

      <Header />

      <main
        className="
          relative z-10 mx-auto
          w-full max-w-6xl
          px-4 sm:px-6 lg:px-8
        "
      >
        {/* HERO */}

        <Hero />

        {/* EDUCATION */}

        <Education />

        {/* SKILLS */}

        <Skills />

        {/* PROJECTS */}

        <ProjectsSection />

        {/* GITHUB */}

        <section
          id="repos"
          className="scroll-mt-24 pt-14 sm:pt-16"
        >
          <p className={sectionLabelClass}>
            ✦ GITHUB REPOSITORIES
          </p>

          <h2 className={sectionTitleClass}>
            {t('Repo GitHub', 'GitHub Repositories')}
          </h2>

          <div className={sectionLineClass} />

          <GitHubRepos username="25thang9" />
        </section>

        {/* CONTACT */}

        <section
          id="contact"
          className="scroll-mt-24 py-14 sm:py-16"
        >
          <p className={sectionLabelClass}>
            ✦ CONTACT
          </p>

          <h2 className={sectionTitleClass}>
            {t('Liên hệ', 'Contact')}
          </h2>

          <div className={sectionLineClass} />

          <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
            {t(
              'Bạn có thể gửi thông tin cho mình bằng biểu mẫu bên dưới.',
              'Feel free to get in touch using the form below.'
            )}
          </p>

          <div className="mt-6">
            <ContactForm />
          </div>
        </section>
      </main>
    </>
  );
}

/* APP */

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioContent />
    </LanguageProvider>
  );
}
