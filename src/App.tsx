import { Suspense, lazy, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Bot,
  Code2,
  Download,
  ExternalLink,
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
import { MotionConfig } from 'motion/react';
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
import { preloadReelAudio, startReelAudioSync } from './utils/reelAudio';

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

const LANG_STORAGE_KEY = 'aidana_portfolio_lang';

const SECTION_IDS = [
  'hero',
  'about',
  'directions',
  'projects',
  'process',
  'training',
  'experience',
  'skills',
  'education',
  'achievements',
  'contacts',
];

function getSavedLanguage(): Language {
  try {
    return window.localStorage.getItem(LANG_STORAGE_KEY) === 'en' ? 'en' : 'ru';
  } catch {
    return 'ru';
  }
}

function saveLanguagePreference(lang: Language) {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage unavailability
  }
}

function resolveRouteState(): { lang: Language; notFound: boolean } {
  const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (cleanPath === '/') {
    const preferred = getSavedLanguage();
    const hash = window.location.hash || '';
    window.history.replaceState(null, '', `/${preferred}${hash}`);
    return { lang: preferred, notFound: false };
  }
  if (cleanPath === '/ru') {
    saveLanguagePreference('ru');
    return { lang: 'ru', notFound: false };
  }
  if (cleanPath === '/en') {
    saveLanguagePreference('en');
    return { lang: 'en', notFound: false };
  }
  return { lang: getSavedLanguage(), notFound: true };
}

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
  const initialRoute = resolveRouteState();
  const [language, setLanguage] = useState<Language>(initialRoute.lang);
  const [isNotFound, setIsNotFound] = useState<boolean>(initialRoute.notFound);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null,
  );
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [mount3D, setMount3D] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const content = PORTFOLIO_CONTENT[language];

  // Defer 3D chunk loading until after initial Hero text/portrait render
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

  // Sync browser Back/Forward navigation across /ru, /en, and 404
  useEffect(() => {
    const onPopState = () => {
      const next = resolveRouteState();
      setLanguage(next.lang);
      setIsNotFound(next.notFound);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Track scroll position for floating Back-to-Top button
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sync document lang, title, description, canonical, and Open Graph tags
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = isNotFound
      ? `${content.notFound.code} — ${content.notFound.title}`
      : content.meta.title;

    const setMetaContent = (selector: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', value);
    };

    const canonicalUrl = `${window.location.origin}/${language}`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', canonicalUrl);
    }

    setMetaContent('meta[name="description"]', content.meta.description);
    setMetaContent('meta[property="og:title"]', content.meta.title);
    setMetaContent('meta[property="og:description"]', content.meta.description);
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    setMetaContent(
      'meta[property="og:locale"]',
      language === 'ru' ? 'ru_RU' : 'en_US',
    );
    setMetaContent('meta[name="twitter:title"]', content.meta.title);
    setMetaContent('meta[name="twitter:description"]', content.meta.description);
  }, [language, isNotFound, content.meta.title, content.meta.description, content.notFound.code, content.notFound.title]);

  // Scroll initial hash into view cleanly on /ru or /en load
  useEffect(() => {
    if (isNotFound || !window.location.hash) return;
    const targetId = window.location.hash.slice(1);
    const el = document.getElementById(targetId);
    if (el) {
      requestAnimationFrame(() => el.scrollIntoView());
    }
  }, [isNotFound]);

  // Track visible section for subtle Header active underline
  useEffect(() => {
    if (isNotFound) return;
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
  }, [isNotFound]);

  useEffect(() => {
    preloadReelAudio(language);
  }, [language]);

  const handleLanguageChange = (nextLang: Language) => {
    saveLanguagePreference(nextLang);
    const preservedHash =
      window.location.hash ||
      (!isNotFound && activeSection !== 'hero' ? `#${activeSection}` : '');
    window.history.pushState(null, '', `/${nextLang}${preservedHash}`);
    setLanguage(nextLang);
    setIsNotFound(false);
  };

  const navigateToLocale = (targetLang: Language) => {
    saveLanguagePreference(targetLang);
    window.history.pushState(null, '', `/${targetLang}`);
    setLanguage(targetLang);
    setIsNotFound(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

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

  const handleScrollTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  const activeModalProject = selectedProject
    ? content.portfolio.projects.find((p) => p.id === selectedProject.id) ??
      selectedProject
    : null;

  const githubChannel = content.contacts.channels.find((c) => c.id === 'github');
  const linkedinChannel = content.contacts.channels.find(
    (c) => c.id === 'linkedin',
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B1020] text-[#F5F7FC] flex flex-col">
        <Header
          brand={content.header.brand}
          nav={isNotFound ? [] : content.header.nav}
          contactCta={content.header.contactCta}
          menuOpenLabel={content.header.menuOpenLabel}
          menuCloseLabel={content.header.menuCloseLabel}
          langSwitchLabel={content.header.langSwitchLabel}
          language={language}
          activeSection={activeSection}
          onLanguageChange={handleLanguageChange}
        />

        {isNotFound ? (
          <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-20">
            <div className="max-w-lg w-full rounded-2xl bg-[#182338] border border-[#29344A] p-8 text-center space-y-5">
              <p className="font-mono text-sm font-semibold text-[#54D6E8]">
                {content.notFound.code}
              </p>
              <h1 className="text-2xl sm:text-3xl font-semibold text-[#F5F7FC]">
                {content.notFound.title}
              </h1>
              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                {content.notFound.description}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="/ru"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToLocale('ru');
                  }}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#8B5CF6] text-[#F5F7FC] text-sm font-semibold hover:bg-[#7C3AED] transition-colors"
                >
                  {content.notFound.ruLinkLabel}
                </a>
                <a
                  href="/en"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToLocale('en');
                  }}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-[#29344A] bg-[#121A2B] text-[#F5F7FC] text-sm font-medium hover:border-[#54D6E8] hover:text-[#54D6E8] transition-colors"
                >
                  {content.notFound.enLinkLabel}
                </a>
              </div>
            </div>
          </main>
        ) : (
          <main className="flex-1">
            {/* 1. HERO: Desktop [Photo | Center Text | 3D], Mobile [1. Text -> 2. Photo -> 3. 3D] */}
            <section
              id="hero"
              className="relative scroll-mt-20 overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.14),rgba(84,214,232,0.06)_55%,transparent_72%)] blur-2xl z-0"
              />
              <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-7">
                  {/* LEFT ON DESKTOP / 2ND ON MOBILE: Approved Portrait Photo */}
                  <div className="order-2 lg:order-1 lg:col-span-3 flex justify-center lg:justify-start">
                    <div className="w-44 sm:w-52 lg:w-full max-w-[260px] aspect-[3/4] rounded-2xl overflow-hidden border border-[#29344A] bg-[#121A2B]">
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
                          referrerPolicy="no-referrer"
                          onError={() => setPortraitFailed(true)}
                          className="w-full h-full object-cover object-[50%_14%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                        />
                      )}
                    </div>
                  </div>

                  {/* CENTER ON DESKTOP / 1ST ON MOBILE: Primary Identity, Positioning & Actions */}
                  <div className="order-1 lg:order-2 lg:col-span-5 space-y-5 reveal-section">
                    <div className="space-y-2">
                      <h1 className="text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-[1.16] tracking-tight text-[#F5F7FC]">
                        {content.hero.name}
                      </h1>
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm sm:text-base font-medium">
                        <span className="text-[#54D6E8]">{content.hero.pillars[0]}</span>
                        <span className="text-[#29344A]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#B7A1FF]">{content.hero.pillars[1]}</span>
                      </p>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed text-[#F5F7FC]/90">
                      {content.hero.mission}
                    </p>

                    {/* Primary Actions */}
                    <div className="pt-1 flex flex-wrap items-center gap-2.5">
                      <a
                        href="#projects"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#8B5CF6] text-[#F5F7FC] text-sm font-semibold hover:bg-[#7C3AED] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{content.hero.primaryCta}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>

                      {language === 'ru' ? (
                        <a
                          href="/resume-ru.pdf"
                          download="Aidana_Niyazalieva_Resume_RU.pdf"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#29344A] bg-[#121A2B] text-[#F5F7FC] text-sm font-medium hover:border-[#54D6E8] hover:text-[#54D6E8] transition-colors whitespace-nowrap shrink-0"
                        >
                          <Download className="w-4 h-4" aria-hidden="true" />
                          <span>{content.hero.resumeCta}</span>
                        </a>
                      ) : (
                        <a
                          href="/resume-ru.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#29344A] bg-[#121A2B] text-[#F5F7FC] text-sm font-medium hover:border-[#54D6E8] hover:text-[#54D6E8] transition-colors whitespace-nowrap shrink-0"
                        >
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                          <span>{content.hero.resumeCta}</span>
                        </a>
                      )}

                      <a
                        href="#contacts"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#29344A] bg-transparent text-[#AAB5C8] text-sm font-medium hover:border-[#B7A1FF] hover:text-[#F5F7FC] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{content.hero.contactCta}</span>
                      </a>
                    </div>

                    {/* PDF browser open + GitHub / LinkedIn */}
                    <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#AAB5C8]">
                      {language === 'ru' ? (
                        <a
                          href="/resume-ru.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#54D6E8] hover:underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{content.hero.openResumeCta}</span>
                        </a>
                      ) : (
                        <span className="text-[#AAB5C8]/85">
                          {content.hero.resumeNote}
                        </span>
                      )}

                      {githubChannel && (
                        <a
                          href={githubChannel.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={githubChannel.ariaLabel}
                          className="inline-flex items-center gap-1.5 hover:text-[#54D6E8] transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}

                      {linkedinChannel && (
                        <a
                          href={linkedinChannel.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={linkedinChannel.ariaLabel}
                          className="inline-flex items-center gap-1.5 hover:text-[#54D6E8] transition-colors"
                        >
                          <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>LinkedIn</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* RIGHT ON DESKTOP / 3RD ON MOBILE: Decorative Light Three.js Scene */}
                  <div className="order-3 lg:order-3 lg:col-span-4 flex items-center justify-center pointer-events-none">
                    {mount3D ? (
                      <Suspense
                        fallback={
                          <HeroSceneFallback
                            caption={content.hero.sceneFallbackCaption}
                          />
                        }
                      >
                        <ThreeHeroScene
                          fallbackCaption={content.hero.sceneFallbackCaption}
                        />
                      </Suspense>
                    ) : (
                      <HeroSceneFallback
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
              className="scroll-mt-20 py-14 sm:py-16 bg-[#121A2B]/65 border-y border-[#29344A]"
            >
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-section">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                      {content.about.title}
                    </h2>
                    <div className="space-y-3.5 text-sm sm:text-base leading-[1.7] text-[#F5F7FC]/85 max-w-2xl">
                      {content.about.paragraphs.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl bg-[#182338] border border-[#29344A] p-5 sm:p-6">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#54D6E8]">
                      {content.about.highlightsTitle}
                    </h3>
                    <dl className="mt-4 divide-y divide-[#29344A]">
                      {content.about.highlights.map((row) => (
                        <div key={row.label} className="py-3 first:pt-0 last:pb-0">
                          <dt className="text-xs text-[#AAB5C8]">{row.label}</dt>
                          <dd className="mt-0.5 text-sm font-medium text-[#F5F7FC]">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. PROFESSIONAL DIRECTIONS */}
            <section id="directions" className="scroll-mt-20 py-14 sm:py-16">
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-section">
                <div className="max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                    {content.directions.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#AAB5C8]">
                    {content.directions.subtitle}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
                  {content.directions.items.map((direction) => (
                    <article
                      key={direction.id}
                      className="rounded-2xl bg-[#182338] border border-[#29344A] p-5 sm:p-6 flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/70"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#121A2B] border border-[#29344A] flex items-center justify-center">
                        <DirectionIcon id={direction.id} />
                      </div>
                      <h3 className="mt-4 text-base sm:text-lg font-semibold text-[#F5F7FC]">
                        {direction.title}
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-[#AAB5C8] leading-relaxed">
                        {direction.items.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="font-mono text-xs text-[#54D6E8] shrink-0"
                            >
                              —
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. PORTFOLIO (4 PROJECTS — UNIFIED CARD PATTERN OPENING MODAL) */}
            <section
              id="projects"
              className="scroll-mt-20 relative overflow-hidden py-14 sm:py-18 bg-[#121A2B]/65 border-y border-[#29344A]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-24 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(84,214,232,0.12),rgba(139,92,246,0.06)_55%,transparent_75%)] blur-2xl z-0"
              />
              <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-section">
                <div className="max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                    {content.portfolio.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#AAB5C8]">
                    {content.portfolio.subtitle}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {content.portfolio.projects.map((project) => (
                    <article
                      key={project.id}
                      className="group rounded-2xl bg-[#182338] border border-[#29344A] hover:border-[#54D6E8] transition-all duration-200 hover:-translate-y-1 flex flex-col"
                    >
                      <button
                        type="button"
                        onClick={() => openProjectWithGesture(project)}
                        className="w-full h-full p-5 sm:p-6 flex flex-col justify-between text-left cursor-pointer rounded-2xl"
                      >
                        <div className="w-full">
                          <ProjectVisual
                            imageSrc={project.imageSrc}
                            imageAlt={project.imageAlt}
                            title={project.title}
                            isVideo={Boolean(project.videoScenes?.length)}
                            siteUrl={project.demoUrl}
                          />

                          <p className="mt-4 text-xs text-[#AAB5C8] flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="text-[#54D6E8] font-medium">
                              {project.category}
                            </span>
                            <span className="text-[#29344A]" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#B7A1FF]">{project.status}</span>
                          </p>

                          <h3 className="mt-2 text-lg sm:text-xl font-semibold text-[#F5F7FC] group-hover:text-[#54D6E8] transition-colors">
                            {project.title}
                          </h3>

                          <p className="mt-2 text-sm leading-relaxed text-[#AAB5C8]">
                            {project.shortDescription}
                          </p>

                          <p className="mt-2.5 text-xs text-[#F5F7FC]/75">
                            <span className="text-[#AAB5C8]">
                              {content.portfolio.roleLabel}:{' '}
                            </span>
                            <span>{project.role}</span>
                          </p>
                        </div>

                        <div className="w-full mt-5 pt-4 border-t border-[#29344A] flex items-center justify-between gap-4">
                          <span className="text-xs text-[#54D6E8] truncate">
                            {project.tools.join(' · ')}
                          </span>

                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121A2B] border border-[#29344A] text-xs font-semibold text-[#F5F7FC] group-hover:border-[#54D6E8] group-hover:text-[#54D6E8] transition-colors whitespace-nowrap shrink-0">
                            <span>{content.portfolio.viewDetailsLabel}</span>
                            <ArrowUpRight
                              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. WORK PROCESS */}
            <section id="process" className="scroll-mt-20 py-14 sm:py-16">
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-section">
                <div className="max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                    {content.process.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#AAB5C8]">
                    {content.process.subtitle}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {content.process.steps.map((item) => (
                    <article
                      key={item.step}
                      className="rounded-2xl bg-[#182338] border border-[#29344A] p-5 sm:p-6 flex flex-col gap-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#54D6E8]/70"
                    >
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#54D6E8]">
                        {item.step}
                      </span>
                      <h3 className="text-base sm:text-lg font-semibold text-[#F5F7FC]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#AAB5C8] leading-relaxed">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. WHAT I LEARNED — CHEKSIZ AI 2026 */}
            <section
              id="training"
              className="scroll-mt-20 py-14 sm:py-16 bg-[#121A2B]/65 border-y border-[#29344A]"
            >
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-section">
                <div className="max-w-3xl">
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                    {content.training.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#AAB5C8]">
                    {content.training.subtitle}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {content.training.topics.map((topic) =>
                    topic.linkedProjectId ? (
                      <button
                        key={topic.index}
                        type="button"
                        onClick={() =>
                          handleOpenProjectById(topic.linkedProjectId!)
                        }
                        className="group rounded-2xl bg-[#182338] border border-[#29344A] p-4 sm:p-5 flex flex-col justify-between gap-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#54D6E8] cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-mono tabular-nums">
                            <span className="font-medium text-[#54D6E8]">
                              {topic.index}
                            </span>
                            {topic.detail && (
                              <>
                                <span className="text-[#29344A]" aria-hidden="true">
                                  ·
                                </span>
                                <span className="font-sans text-[#AAB5C8]">
                                  {topic.detail}
                                </span>
                              </>
                            )}
                          </div>
                          <h3 className="mt-2 text-sm font-medium leading-snug text-[#F5F7FC] group-hover:text-[#54D6E8] transition-colors">
                            {topic.title}
                          </h3>
                        </div>

                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B7A1FF] group-hover:text-[#54D6E8] transition-colors">
                          <span>{content.training.outcomeHint}</span>
                          <ArrowRight
                            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    ) : (
                      <div
                        key={topic.index}
                        className="rounded-2xl bg-[#0B1020]/70 border border-[#29344A] p-4 sm:p-5 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-mono tabular-nums">
                            <span className="font-medium text-[#54D6E8]/85">
                              {topic.index}
                            </span>
                            {topic.detail && (
                              <>
                                <span className="text-[#29344A]" aria-hidden="true">
                                  ·
                                </span>
                                <span className="font-sans text-[#AAB5C8]">
                                  {topic.detail}
                                </span>
                              </>
                            )}
                          </div>
                          <h3 className="mt-2 text-sm font-medium leading-snug text-[#F5F7FC]/90">
                            {topic.title}
                          </h3>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </section>

            {/* 7. WORK EXPERIENCE */}
            <section id="experience" className="scroll-mt-20 py-14 sm:py-16">
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-section">
                <div className="max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                    {content.experience.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#AAB5C8]">
                    {content.experience.subtitle}
                  </p>
                </div>

                <div className="mt-8 relative pl-6 sm:pl-8 border-l border-[#29344A] space-y-6">
                  {content.experience.items.map((item) => (
                    <article
                      key={`${item.organization}-${item.period}`}
                      className="relative rounded-2xl bg-[#182338] border border-[#29344A] p-5 sm:p-6 transition-colors hover:border-[#54D6E8]/60"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] sm:-left-[37px] top-6 w-2.5 h-2.5 rotate-45 border border-[#54D6E8] bg-[#0B1020]"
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

                      <ul className="mt-3.5 space-y-1.5 text-sm text-[#AAB5C8] leading-relaxed">
                        {item.responsibilities.map((task) => (
                          <li key={task} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="font-mono text-xs text-[#8B5CF6] shrink-0"
                            >
                              —
                            </span>
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. SKILLS & TOOLS */}
            <section
              id="skills"
              className="scroll-mt-20 py-14 sm:py-16 bg-[#121A2B]/65 border-y border-[#29344A]"
            >
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-section">
                <div className="max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                    {content.skills.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-[#AAB5C8]">
                    {content.skills.subtitle}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {content.skills.groups.map((group) => (
                    <div
                      key={group.id}
                      className="rounded-2xl bg-[#182338] border border-[#29344A] p-6 transition-colors hover:border-[#54D6E8]/60"
                    >
                      <h3 className="text-base sm:text-lg font-semibold text-[#54D6E8]">
                        {group.title}
                      </h3>
                      <ul className="mt-4 divide-y divide-[#29344A]">
                        {group.items.map((skill) => (
                          <li
                            key={skill}
                            className="py-2 text-sm text-[#F5F7FC]/90 first:pt-0 last:pb-0 transition-transform duration-150 hover:translate-x-1"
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

            {/* 9. EDUCATION */}
            <section id="education" className="scroll-mt-20 py-14 sm:py-16">
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-section">
                <div className="flex items-center gap-2.5">
                  <GraduationCap
                    className="w-5 h-5 text-[#54D6E8]"
                    aria-hidden="true"
                  />
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                    {content.background.educationTitle}
                  </h2>
                </div>

                <div className="mt-6 rounded-2xl bg-[#182338] border border-[#29344A] divide-y divide-[#29344A]">
                  {content.background.education.map((edu) => (
                    <div
                      key={`${edu.institution}-${edu.period}`}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                    >
                      <div>
                        <h3 className="text-sm sm:text-base font-semibold text-[#F5F7FC]">
                          {edu.institution}
                        </h3>
                        <p className="mt-0.5 text-sm text-[#AAB5C8]">{edu.program}</p>
                      </div>
                      <span className="font-mono tabular-nums text-xs text-[#54D6E8] whitespace-nowrap shrink-0">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 8. ACHIEVEMENTS */}
            <section
              id="achievements"
              className="scroll-mt-20 py-14 sm:py-16 bg-[#121A2B]/65 border-y border-[#29344A]"
            >
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-section">
                <div className="flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-[#B7A1FF]" aria-hidden="true" />
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                    {content.background.achievementsTitle}
                  </h2>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                  {content.background.achievements.map((ach) => (
                    <article
                      key={`${ach.date}-${ach.title}`}
                      className="rounded-2xl bg-[#182338] border border-[#29344A] p-5 sm:p-6 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <span className="font-mono tabular-nums text-xs text-[#54D6E8]">
                          {ach.date}
                        </span>
                        <h3 className="mt-2 text-sm sm:text-base font-semibold text-[#F5F7FC] leading-snug">
                          {ach.title}
                        </h3>
                      </div>
                      <p className="text-sm text-[#AAB5C8] leading-relaxed">
                        {ach.detail}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 9. CONTACTS */}
            <section id="contacts" className="scroll-mt-20 py-14 sm:py-20">
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 reveal-section">
                <div className="max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F7FC]">
                    {content.contacts.title}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                    {content.contacts.description}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {content.contacts.channels.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noopener noreferrer' : undefined}
                      aria-label={channel.ariaLabel}
                      className="group rounded-2xl bg-[#182338] border border-[#29344A] p-4 sm:p-5 flex items-center justify-between gap-4 hover:border-[#54D6E8] hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#121A2B] border border-[#29344A] flex items-center justify-center shrink-0">
                          <ChannelIcon id={channel.id} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs text-[#AAB5C8]">
                            {channel.label}
                          </div>
                          <div className="mt-0.5 text-sm font-medium text-[#F5F7FC] truncate group-hover:text-[#54D6E8] transition-colors">
                            {channel.value}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#AAB5C8] group-hover:text-[#54D6E8] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </section>
          </main>
        )}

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

              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap gap-x-5 gap-y-2"
              >
                {content.header.nav.map((item) => (
                  <a
                    key={item.id}
                    href={`/${language}#${item.id}`}
                    onClick={(e) => {
                      if (isNotFound) {
                        e.preventDefault();
                        window.history.pushState(
                          null,
                          '',
                          `/${language}#${item.id}`,
                        );
                        setIsNotFound(false);
                      }
                    }}
                    className="text-xs font-medium text-[#AAB5C8] hover:text-[#F5F7FC] transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={`/${language}#contacts`}
                  onClick={(e) => {
                    if (isNotFound) {
                      e.preventDefault();
                      window.history.pushState(null, '', `/${language}#contacts`);
                      setIsNotFound(false);
                    }
                  }}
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

        {showBackToTop && !isNotFound && (
          <button
            type="button"
            onClick={handleScrollTop}
            aria-label={content.header.backToTopLabel}
            className="fixed bottom-5 right-5 z-30 w-11 h-11 rounded-xl bg-[#182338]/95 border border-[#29344A] text-[#F5F7FC] hover:border-[#54D6E8] hover:text-[#54D6E8] shadow-lg flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        )}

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
    </MotionConfig>
  );
}
