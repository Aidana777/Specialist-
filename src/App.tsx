import { Suspense, lazy, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  Code2,
  Download,
  FileSearch,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  ContactChannel,
  Language,
  PORTFOLIO_CONTENT,
  PortfolioProject,
  ProjectId,
} from './data/portfolioData';
import { Header } from './components/Header';
import { HeroSceneFallback } from './components/HeroSceneFallback';
import { ProjectVisual } from './components/ProjectVisual';
import {
  preloadReelAudio,
  startReelAudioSync,
} from './utils/reelAudio';

const ThreeHeroScene = lazy(() =>
  import('./components/ThreeHeroScene').then((m) => ({
    default: m.ThreeHeroScene,
  })),
);

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({
    default: m.ProjectModal,
  })),
);

const SECTION_IDS = [
  'hero',
  'about',
  'directions',
  'skills',
  'training',
  'projects',
  'experience',
  'background',
  'contacts',
];

function DirectionIcon({ id }: { id: string }) {
  switch (id) {
    case 'ai-tools':
      return <Bot className="w-5 h-5 text-[#54D6E8]" aria-hidden="true" />;
    case 'doc-analysis':
      return <FileSearch className="w-5 h-5 text-[#B7A1FF]" aria-hidden="true" />;
    case 'frontend':
      return <Code2 className="w-5 h-5 text-[#54D6E8]" aria-hidden="true" />;
    default:
      return <Sparkles className="w-5 h-5 text-[#B7A1FF]" aria-hidden="true" />;
  }
}

function ChannelIcon({ id }: { id: ContactChannel['id'] }) {
  switch (id) {
    case 'email':
      return <Mail className="w-4 h-4 text-[#54D6E8]" aria-hidden="true" />;
    case 'whatsapp':
      return <MessageCircle className="w-4 h-4 text-[#54D6E8]" aria-hidden="true" />;
    case 'telegram':
      return <Send className="w-4 h-4 text-[#B7A1FF]" aria-hidden="true" />;
    case 'phone':
      return <Phone className="w-4 h-4 text-[#B7A1FF]" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="w-4 h-4 text-[#54D6E8]" aria-hidden="true" />;
    case 'github':
      return <Github className="w-4 h-4 text-[#F5F7FC]" aria-hidden="true" />;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>('ru');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null,
  );
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [mount3D, setMount3D] = useState(false);

  const content = PORTFOLIO_CONTENT[language];

  // Defer 3D chunk loading until after initial text/CTA frame paints cleanly
  useEffect(() => {
    let timerId: number | undefined;
    const rafId = requestAnimationFrame(() => {
      timerId = window.setTimeout(() => setMount3D(true), 80);
    });
    return () => {
      cancelAnimationFrame(rafId);
      if (timerId !== undefined) clearTimeout(timerId);
    };
  }, []);

  // Keep document lang, title, description, and Open Graph metadata synced with selected language
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.meta.title;

    const setMetaContent = (selector: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', value);
      }
    };

    setMetaContent('meta[name="description"]', content.meta.description);
    setMetaContent('meta[property="og:title"]', content.meta.title);
    setMetaContent('meta[property="og:description"]', content.meta.description);
    setMetaContent(
      'meta[property="og:locale"]',
      language === 'ru' ? 'ru_RU' : 'en_US',
    );
  }, [language, content.meta.title, content.meta.description]);

  // Track visible section for subtle active underline in Header
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    preloadReelAudio(language);
  }, [language]);

  const openProjectWithGesture = (project: PortfolioProject) => {
    if (project.videoScenes && project.videoScenes.length > 0) {
      startReelAudioSync(language, 0);
    }
    setSelectedProject(project);
  };

  const handleOpenProjectById = (projectId: ProjectId) => {
    const found = content.portfolio.projects.find((p) => p.id === projectId);
    if (found) {
      openProjectWithGesture(found);
    }
  };

  // Keep modal project localized if language switches while open
  const activeModalProject = selectedProject
    ? content.portfolio.projects.find((p) => p.id === selectedProject.id) ??
      selectedProject
    : null;

  return (
    <div className="min-h-screen bg-[#0B1020] text-[#F5F7FC] flex flex-col">
      <Header
        brand={content.header.brand}
        nav={content.header.nav}
        contactCta={content.header.contactCta}
        menuOpenLabel={content.header.menuOpenLabel}
        menuCloseLabel={content.header.menuCloseLabel}
        langSwitchLabel={content.header.langSwitchLabel}
        language={language}
        activeSection={activeSection}
        onLanguageChange={setLanguage}
      />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section
          id="hero"
          className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
        >
          {/* Subtle ambient radial light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.16),rgba(84,214,232,0.06)_55%,transparent_72%)] blur-2xl z-0"
          />
          <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium tracking-wide">
                  <span className="text-[#54D6E8]">{content.hero.pillars[0]}</span>
                  <span className="text-[#29344A]" aria-hidden="true">
                    /
                  </span>
                  <span className="text-[#B7A1FF]">{content.hero.pillars[1]}</span>
                  <span className="text-[#29344A]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#AAB5C8]">{content.hero.name}</span>
                </div>

                <h1 className="text-[clamp(1.85rem,3.6vw,3.05rem)] font-semibold leading-[1.15] tracking-tight text-[#F5F7FC]">
                  {content.hero.headline}
                </h1>

                <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#F5F7FC]/90">
                  {content.hero.mission}
                </p>

                <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#AAB5C8]">
                  {content.hero.description}
                </p>

                <p className="font-mono text-xs text-[#54D6E8]/90 tracking-wide">
                  {content.hero.stackSummary}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#8B5CF6] text-[#F5F7FC] text-sm font-semibold hover:bg-[#7C3AED] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{content.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="/resume-ru.pdf"
                    download="Aidana_Niyazalieva_Resume_RU.pdf"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#29344A] bg-[#121A2B] text-[#F5F7FC] text-sm font-medium hover:border-[#54D6E8] hover:text-[#54D6E8] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>{content.hero.resumeCta}</span>
                  </a>
                </div>

                {language === 'en' && (
                  <p className="text-xs text-[#AAB5C8]">
                    {content.hero.resumeNote}
                  </p>
                )}
              </div>

              {/* Dedicated Deferred 3D Scene Mount */}
              <div className="lg:col-span-5 flex items-center justify-center">
                {mount3D ? (
                  <Suspense
                    fallback={
                      <HeroSceneFallback
                        ariaLabel={content.hero.sceneLabel}
                        caption={content.hero.sceneFallbackCaption}
                      />
                    }
                  >
                    <ThreeHeroScene
                      ariaLabel={content.hero.sceneLabel}
                      fallbackCaption={content.hero.sceneFallbackCaption}
                    />
                  </Suspense>
                ) : (
                  <HeroSceneFallback
                    ariaLabel={content.hero.sceneLabel}
                    caption={content.hero.sceneFallbackCaption}
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT ME */}
        <section
          id="about"
          className="py-16 sm:py-20 bg-[#121A2B]/65 border-y border-[#29344A]"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7 space-y-5">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                  {content.about.title}
                </h2>
                <div className="space-y-4 text-sm sm:text-base leading-[1.7] text-[#AAB5C8] max-w-2xl">
                  {content.about.paragraphs.map((paragraph, index) => (
                    <p key={index} className="text-[#F5F7FC]/85">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#182338] border border-[#29344A] p-5 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                  <div className="sm:col-span-5 mx-auto sm:mx-0 w-full max-w-[220px] sm:max-w-none aspect-[3/4] rounded-xl overflow-hidden border border-[#29344A] bg-[#0B1020]">
                    {portraitFailed ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#182338] to-[#0B1020]">
                        <span className="font-display text-lg font-semibold text-[#54D6E8]">
                          AN
                        </span>
                        <span className="mt-1 text-xs text-[#AAB5C8]">
                          {content.hero.name}
                        </span>
                      </div>
                    ) : (
                      <img
                        src="/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg"
                        alt={content.about.photoAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitFailed(true)}
                        className="w-full h-full object-cover object-[50%_14%]"
                      />
                    )}
                  </div>

                  <div className="sm:col-span-7 min-w-0">
                    <h3 className="text-sm font-semibold text-[#54D6E8] tracking-wide">
                      {content.about.highlightsTitle}
                    </h3>
                    <dl className="mt-3.5 divide-y divide-[#29344A]">
                      {content.about.highlights.map((row) => (
                        <div key={row.label} className="py-3 first:pt-0 last:pb-0">
                          <dt className="text-xs text-[#AAB5C8]">{row.label}</dt>
                          <dd className="mt-1 text-sm font-medium text-[#F5F7FC]">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. WORK DIRECTIONS */}
        <section id="directions" className="py-16 sm:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                {content.directions.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                {content.directions.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {content.directions.items.map((direction) => (
                <article
                  key={direction.id}
                  className="rounded-2xl bg-[#182338] border border-[#29344A] p-6 flex flex-col justify-between transition-colors duration-200 hover:border-[#8B5CF6]/70"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#121A2B] border border-[#29344A] flex items-center justify-center">
                      <DirectionIcon id={direction.id} />
                    </div>
                    <h3 className="mt-5 text-base sm:text-lg font-semibold text-[#F5F7FC]">
                      {direction.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-[#AAB5C8] leading-relaxed">
                      {direction.items.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1 h-1 rounded-full bg-[#54D6E8] shrink-0"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SKILLS & TOOLS */}
        <section
          id="skills"
          className="py-16 sm:py-20 bg-[#121A2B]/65 border-y border-[#29344A]"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                {content.skills.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                {content.skills.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {content.skills.groups.map((group) => (
                <div
                  key={group.id}
                  className="rounded-2xl bg-[#182338] border border-[#29344A] p-6 sm:p-7"
                >
                  <h3 className="text-base sm:text-lg font-semibold text-[#F5F7FC]">
                    {group.title}
                  </h3>
                  <ul className="mt-5 divide-y divide-[#29344A]">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="py-2.5 text-sm text-[#F5F7FC]/90 first:pt-0 last:pb-0"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CHEKSIZ AI 2026 TRAINING */}
        <section id="training" className="py-16 sm:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                {content.training.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                {content.training.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {content.training.topics.map((topic) =>
                topic.linkedProjectId ? (
                  <button
                    key={topic.index}
                    type="button"
                    onClick={() => handleOpenProjectById(topic.linkedProjectId!)}
                    className="group rounded-2xl bg-[#121A2B] border border-[#29344A] p-5 flex flex-col justify-between gap-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#54D6E8] cursor-pointer"
                  >
                    <div>
                      <span className="font-mono tabular-nums text-xs font-medium text-[#54D6E8]">
                        {topic.index}
                      </span>
                      <h3 className="mt-2.5 text-sm font-medium leading-snug text-[#F5F7FC] group-hover:text-[#54D6E8] transition-colors">
                        {topic.title}
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B7A1FF] group-hover:text-[#54D6E8] transition-colors">
                      <span>{content.training.outcomeHint}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                ) : (
                  <div
                    key={topic.index}
                    className="rounded-2xl bg-[#121A2B] border border-[#29344A] p-5 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#54D6E8]/60"
                  >
                    <div>
                      <span className="font-mono tabular-nums text-xs font-medium text-[#54D6E8]">
                        {topic.index}
                      </span>
                      <h3 className="mt-2.5 text-sm font-medium leading-snug text-[#F5F7FC]">
                        {topic.title}
                      </h3>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </section>

        {/* 6. PORTFOLIO (SELECTED PROJECTS) */}
        <section
          id="projects"
          className="relative overflow-hidden py-16 sm:py-20 bg-[#121A2B]/65 border-y border-[#29344A]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-24 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(84,214,232,0.12),rgba(139,92,246,0.06)_55%,transparent_75%)] blur-2xl z-0"
          />
          <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                {content.portfolio.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                {content.portfolio.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
              {content.portfolio.projects.map((project, index) => {
                const spanClass =
                  index < 2 || index >= 5 ? 'lg:col-span-3' : 'lg:col-span-2';
                const cardBody = (
                  <div className="w-full">
                    <ProjectVisual
                      imageSrc={project.imageSrc}
                      imageAlt={project.imageAlt}
                      title={project.title}
                      isVideo={Boolean(project.videoScenes?.length)}
                    />

                    <p className="mt-5 text-xs text-[#AAB5C8]">
                      <span className="text-[#54D6E8] font-medium">
                        {project.featured
                          ? content.portfolio.featuredLabel
                          : content.portfolio.practiceLabel}
                      </span>
                      <span
                        className="mx-2 text-[#29344A]"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                      <span>{project.role}</span>
                      <span
                        className="mx-2 text-[#29344A]"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                      <span className="text-[#B7A1FF]">{project.status}</span>
                    </p>

                    <h3 className="mt-2 text-lg sm:text-xl font-semibold text-[#F5F7FC] group-hover:text-[#54D6E8] transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#AAB5C8]">
                      {project.shortDescription}
                    </p>
                  </div>
                );

                return (
                  <article
                    key={project.id}
                    className={`${spanClass} group rounded-2xl bg-[#182338] border ${
                      project.featured
                        ? 'border-[#29344A] hover:border-[#54D6E8]'
                        : 'border-[#29344A] hover:border-[#8B5CF6]'
                    } hover:-translate-y-1 transition-all duration-300 flex flex-col`}
                  >
                    {project.demoUrl ? (
                      <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between">
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-left rounded-xl focus-visible:outline-2 focus-visible:outline-[#54D6E8]"
                        >
                          {cardBody}
                        </a>

                        <div className="w-full mt-6 pt-4 border-t border-[#29344A] flex flex-wrap items-center justify-between gap-2.5">
                          <span className="text-xs text-[#54D6E8] truncate max-w-[180px] sm:max-w-[220px]">
                            {project.tools.join(' · ')}
                          </span>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => openProjectWithGesture(project)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121A2B] border border-[#29344A] text-xs font-medium text-[#AAB5C8] hover:border-[#54D6E8] hover:text-[#F5F7FC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <span>{content.portfolio.viewDetailsLabel}</span>
                            </button>

                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8B5CF6] text-xs font-semibold text-[#F5F7FC] hover:bg-[#7C3AED] transition-colors whitespace-nowrap shrink-0"
                            >
                              <span>{content.portfolio.openSiteLabel}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openProjectWithGesture(project)}
                        className="w-full h-full p-5 sm:p-6 flex flex-col justify-between text-left cursor-pointer rounded-2xl"
                      >
                        {cardBody}

                        <div className="w-full mt-6 pt-4 border-t border-[#29344A] flex items-center justify-between gap-4">
                          <span className="text-xs text-[#54D6E8] truncate">
                            {project.tools.join(' · ')}
                          </span>

                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121A2B] border border-[#29344A] text-xs font-semibold text-[#F5F7FC] group-hover:border-[#54D6E8] group-hover:text-[#54D6E8] transition-colors whitespace-nowrap shrink-0">
                            <span>{content.portfolio.viewDetailsLabel}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. WORK EXPERIENCE (VERTICAL TIMELINE) */}
        <section id="experience" className="py-16 sm:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                {content.experience.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                {content.experience.subtitle}
              </p>
            </div>

            <div className="mt-10 relative pl-6 sm:pl-8 border-l border-[#29344A] space-y-8">
              {content.experience.items.map((item) => (
                <article
                  key={`${item.organization}-${item.period}`}
                  className="relative rounded-2xl bg-[#182338] border border-[#29344A] p-6 sm:p-7"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[39px] top-7 w-3 h-3 rounded-full border-2 border-[#54D6E8] bg-[#0B1020]"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5">
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-[#F5F7FC]">
                        {item.organization}
                      </h3>
                      <p className="text-sm font-medium text-[#B7A1FF]">
                        {item.role}
                      </p>
                    </div>
                    <span className="font-mono tabular-nums text-xs text-[#54D6E8] whitespace-nowrap shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-[#AAB5C8] leading-relaxed">
                    {item.responsibilities.map((task) => (
                      <li key={task} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1 h-1 rounded-full bg-[#8B5CF6] shrink-0"
                        />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. EDUCATION & ACHIEVEMENTS */}
        <section
          id="background"
          className="py-16 sm:py-20 bg-[#121A2B]/65 border-y border-[#29344A]"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
              {/* Education */}
              <div>
                <div className="flex items-center gap-2.5">
                  <GraduationCap
                    className="w-5 h-5 text-[#54D6E8]"
                    aria-hidden="true"
                  />
                  <h2 className="text-2xl font-semibold tracking-tight text-[#F5F7FC]">
                    {content.background.educationTitle}
                  </h2>
                </div>

                <div className="mt-6 rounded-2xl bg-[#182338] border border-[#29344A] divide-y divide-[#29344A]">
                  {content.background.education.map((edu) => (
                    <div
                      key={`${edu.institution}-${edu.period}`}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2"
                    >
                      <div>
                        <h3 className="text-sm sm:text-base font-semibold text-[#F5F7FC]">
                          {edu.institution}
                        </h3>
                        <p className="mt-1 text-sm text-[#AAB5C8]">{edu.program}</p>
                      </div>
                      <span className="font-mono tabular-nums text-xs text-[#54D6E8] whitespace-nowrap shrink-0">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <div className="flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-[#B7A1FF]" aria-hidden="true" />
                  <h2 className="text-2xl font-semibold tracking-tight text-[#F5F7FC]">
                    {content.background.achievementsTitle}
                  </h2>
                </div>

                <div className="mt-6 rounded-2xl bg-[#182338] border border-[#29344A] divide-y divide-[#29344A]">
                  {content.background.achievements.map((ach) => (
                    <div key={`${ach.date}-${ach.title}`} className="p-5 sm:p-6">
                      <span className="font-mono tabular-nums text-xs text-[#54D6E8]">
                        {ach.date}
                      </span>
                      <h3 className="mt-1.5 text-sm sm:text-base font-semibold text-[#F5F7FC]">
                        {ach.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#AAB5C8]">{ach.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. CONTACTS */}
        <section id="contacts" className="py-16 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                {content.contacts.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                {content.contacts.description}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {content.contacts.channels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  aria-label={channel.ariaLabel}
                  className="group rounded-2xl bg-[#182338] border border-[#29344A] p-5 flex items-center justify-between gap-4 hover:border-[#54D6E8] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#121A2B] border border-[#29344A] flex items-center justify-center shrink-0">
                      <ChannelIcon id={channel.id} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[#AAB5C8]">{channel.label}</div>
                      <div className="mt-0.5 text-sm font-medium text-[#F5F7FC] truncate group-hover:text-[#54D6E8] transition-colors">
                        {channel.value}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#AAB5C8] group-hover:text-[#54D6E8] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 10. FOOTER */}
      <footer className="border-t border-[#29344A] bg-[#0B1020] py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="font-display text-sm font-semibold text-[#F5F7FC]">
                {content.footer.name}
              </p>
              <p className="mt-1 text-xs text-[#AAB5C8]">{content.footer.role}</p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
              {content.header.nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-xs font-medium text-[#AAB5C8] hover:text-[#F5F7FC] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contacts"
                className="text-xs font-medium text-[#AAB5C8] hover:text-[#F5F7FC] transition-colors whitespace-nowrap"
              >
                {content.header.contactCta}
              </a>
            </nav>
          </div>

          <div className="pt-6 border-t border-[#29344A] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#AAB5C8]">
            <span>{content.footer.copyright}</span>
            <span>{content.footer.tagline}</span>
          </div>
        </div>
      </footer>

      {activeModalProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={activeModalProject}
            language={language}
            labels={{
              roleLabel: content.portfolio.roleLabel,
              problemLabel: content.portfolio.problemLabel,
              architectureLabel: content.portfolio.architectureLabel,
              contributionLabel: content.portfolio.contributionLabel,
              constraintsLabel: content.portfolio.constraintsLabel,
              outcomeLabel: content.portfolio.outcomeLabel,
              toolsLabel: content.portfolio.toolsLabel,
              statusLabel: content.portfolio.statusLabel,
              interactiveLabel: content.portfolio.interactiveLabel,
              closeModalLabel: content.portfolio.closeModalLabel,
            }}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
