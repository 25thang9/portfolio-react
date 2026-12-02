
import { useState } from 'react';
import { projects } from './data/projects.js';

import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Skills from './components/Skills.jsx';
import Education from './components/Education.jsx';
import TagFilter from './components/TagFilter.jsx';
import ProjectList from './components/ProjectList.jsx';
import ContactForm from './components/ContactForm.jsx';
import { GitHubRepos } from './components/GitHubRepos.jsx';
import StarBackground from './components/StarBackground.jsx';

import './index.css';

const sectionTitleClass =
  'mb-6 text-3xl font-semibold tracking-tight text-brand-700 dark:text-brand-300';

const sectionLineClass =
  'mb-8 h-1 w-16 rounded-full bg-gradient-to-r from-brand-500 to-pink-300';

export default function App() {
  const [activeTag, setActiveTag] = useState('all');

  const tags = [
    ...new Set(projects.flatMap((p) => p.tags)),
  ];

  const shown =
    activeTag === 'all'
      ? projects
      : projects.filter((p) =>
          p.tags.includes(activeTag),
        );

  return (
    <>
      <StarBackground />

      <Header />

      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* HERO */}

        <Hero />

        {/* SKILLS */}

        <Skills />

        {/* EDUCATION */}

        <Education />

        {/* PROJECTS */}

        <section
          id="projects"
          className="scroll-mt-24 py-14 sm:py-16"
        >
          <h2 className={sectionTitleClass}>
            Dự án của mình
          </h2>

          <div className={sectionLineClass} />

          <TagFilter
            tags={tags}
            activeTag={activeTag}
            onChange={setActiveTag}
          />

          <ProjectList projects={shown} />
        </section>

        {/* GITHUB REPOSITORIES */}

        <section
          id="repos"
          className="scroll-mt-24 py-14 sm:py-16"
        >
          <h2 className={sectionTitleClass}>
            Repo GitHub
          </h2>

          <div className={sectionLineClass} />

          <GitHubRepos username="25thang9" />
        </section>

        {/* CONTACT */}

        <section
          id="contact"
          className="scroll-mt-24 py-14 sm:py-16"
        >
          <h2 className={sectionTitleClass}>
            Liên hệ
          </h2>

          <div className={sectionLineClass} />

          <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
            Bạn có thể gửi thông tin cho mình bằng biểu mẫu bên dưới.
          </p>

          <div className="mt-6">
            <ContactForm />
          </div>
        </section>

      </main>
    </>
  );
}
