import { Suspense, lazy, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ContactChannel,
  Language,
  PORTFOLIO_CONTENT,
  PortfolioProject,
  ProjectId,
} from './data/portfolioData';
import { Header } from './components/Header';
import { StarfieldBackdrop } from './components/StarfieldBackdrop';
import { UniverseIntro } from './components/UniverseIntro';
import { PlanetWorksOrbit } from './components/PlanetWorksOrbit';
import { LearningNodes } from './components/LearningNodes';
import { WorkProcessRocket } from './components/WorkProcessRocket';
import { StarWordFinale } from './components/StarWordFinale';
import { preloadReelAudio, startReelAudioSync } from './utils/reelAudio';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({
    default: m.ProjectModal,
  })),
);

const LANG_STORAGE_KEY = 'aidana_portfolio_lang';

const SECTION_IDS = [
  'hero',
  'projects',
  'training',
  'about',
  'directions',
  'process',
  'more-about',
  'contacts',
];

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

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

function ChannelIcon({ id }: { id: ContactChannel['id'] }) {
  switch (id) {
    case 'email':
      return <Mail className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />;
    case 'whatsapp':
      return <MessageCircle className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />;
    case 'telegram':
      return <Send className="w-4 h-4 text-[#C084FC]" aria-hidden="true" />;
    case 'phone':
      return <Phone className="w-4 h-4 text-[#C084FC]" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />;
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
  const [heroPortraitFailed, setHeroPortraitFailed] = useState(false);
  const [aboutPortraitFailed, setAboutPortraitFailed] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [selectedPlanetId, setSelectedPlanetId] = useState<ProjectId | null>(null);

  const content = PORTFOLIO_CONTENT[language];
  const telegramHref =
    content.contacts.channels.find((c) => c.id === 'telegram')?.href ??
    'https://t.me/+996555270399';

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
      setShowBackToTop(window.scrollY > 520);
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
  }, [
    language,
    isNotFound,
    content.meta.title,
    content.meta.description,
    content.notFound.code,
    content.notFound.title,
  ]);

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
    setSelectedPlanetId(null);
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#03040A] text-[#F5F7FC] flex flex-col overflow-x-clip relative">
        <StarfieldBackdrop />

        {!isNotFound && !introDone && (
          <UniverseIntro
            promptText={content.hero.promptText}
            skipLabel={content.hero.skipLabel}
            onComplete={() => setIntroDone(true)}
          />
        )}

        <div className="relative z-10 flex flex-col flex-1">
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
            <div className="max-w-lg w-full rounded-3xl bg-[#0E1324]/70 backdrop-blur-xl border border-white/10 p-8 text-center space-y-5">
              <p className="font-mono text-sm font-semibold text-[#22D3EE]">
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
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#8B5CF6] text-[#F5F7FC] text-sm font-semibold hover:bg-[#9D4EDD] transition-colors whitespace-nowrap"
                >
                  {content.notFound.ruLinkLabel}
                </a>
                <a
                  href="/en"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToLocale('en');
                  }}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 text-[#F5F7FC] text-sm font-medium hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors whitespace-nowrap"
                >
                  {content.notFound.enLinkLabel}
                </a>
              </div>
            </div>
          </main>
        ) : (
          <main className="flex-1">
            {/* 1. HERO: NAME, TAGLINE, 2 BUTTONS + GLOWING ORBITAL PORTRAIT */}
            <section
              id="hero"
              className="relative scroll-mt-20 overflow-hidden pt-12 pb-18 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
            >
              <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
                  {/* Left: Name, Headline, Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: REVEAL_EASE }}
                    className="order-2 lg:order-1 lg:col-span-7 space-y-6 min-w-0"
                  >
                    <p className="text-xs sm:text-sm font-medium tracking-wide text-[#AAB5C8]">
                      <span className="text-[#22D3EE]">{content.hero.pillars[0]}</span>
                      <span className="mx-2 text-white/25" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#C084FC]">{content.hero.pillars[1]}</span>
                    </p>

                    <h1 className="text-[clamp(2.15rem,5vw,3.85rem)] font-semibold leading-[1.06] tracking-tight text-[#F5F7FC] break-words">
                      {content.hero.name}
                    </h1>

                    <p className="text-lg sm:text-2xl leading-relaxed text-[#F5F7FC]/88 max-w-xl">
                      {content.hero.headline}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-3.5">
                      <a
                        href="#projects"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#8B5CF6] text-[#F5F7FC] text-sm font-semibold shadow-[0_0_30px_-6px_rgba(139,92,246,0.8)] hover:bg-[#9D4EDD] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0"
                      >
                        <span>{content.hero.primaryCta}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>

                      <a
                        href="#contacts"
                        className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/15 bg-[#0E1324]/60 backdrop-blur-xl text-[#F5F7FC] text-sm font-medium hover:border-[#22D3EE]/70 hover:text-[#22D3EE] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0"
                      >
                        {content.hero.contactCta}
                      </a>
                    </div>
                  </motion.div>

                  {/* Right: Cosmic Halo Portrait */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease: REVEAL_EASE }}
                    className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end"
                  >
                    <div className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-[320px] lg:h-[320px] flex items-center justify-center">
                      {/* Decorative Orbit Rings */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-[#8B5CF6]/35 animate-[spin_28s_linear_infinite]"
                      >
                        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#22D3EE] shadow-[0_0_14px_rgba(34,211,238,0.9)]" />
                      </div>
                      <div
                        aria-hidden="true"
                        className="absolute inset-3.5 rounded-full border border-[#22D3EE]/25 border-dashed animate-[spin_36s_linear_infinite_reverse]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.45),rgba(34,211,238,0.2)_55%,transparent_72%)] blur-2xl"
                      />

                      <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-60 lg:h-60 rounded-full p-[3px] bg-gradient-to-tr from-[#22D3EE] via-[#8B5CF6] to-[#C084FC] shadow-[0_0_55px_-10px_rgba(139,92,246,0.75)]">
                        <div className="w-full h-full rounded-full overflow-hidden bg-[#03040A]">
                          {heroPortraitFailed ? (
                            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#131D33] to-[#03040A]">
                              <span className="font-display text-xl font-semibold text-[#22D3EE]">
                                AN
                              </span>
                            </div>
                          ) : (
                            <img
                              src="/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg"
                              alt={content.about.photoAlt}
                              referrerPolicy="no-referrer"
                              onError={() => setHeroPortraitFailed(true)}
                              className="w-full h-full object-cover object-[50%_14%]"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* 2. PLANETS-WORKS: 4 ORBITING PLANETS (DESKTOP) + SWIPEABLE CARDS (MOBILE) */}
            <PlanetWorksOrbit
              title={content.portfolio.title}
              subtitle={content.portfolio.subtitle}
              projects={content.portfolio.projects}
              language={language}
              selectedPlanetId={selectedPlanetId}
              onSelectPlanet={setSelectedPlanetId}
              onOpenModal={openProjectWithGesture}
              labels={{
                taskLabel: content.portfolio.taskLabel,
                toolLabel: content.portfolio.toolLabel,
                resultLabel: content.portfolio.resultLabel,
                openCaseLabel: content.portfolio.openCaseLabel,
                playVideoLabel: content.portfolio.playVideoLabel,
                closeVideoLabel: content.portfolio.closeVideoLabel,
                closePlanetLabel: content.portfolio.closePlanetLabel,
                orbitHintLabel: content.portfolio.orbitHintLabel,
              }}
            />

            {/* 3. WHAT I LEARNED: 5 GLOWING NODES CONNECTED ON SCROLL */}
            <LearningNodes
              title={content.training.title}
              subtitle={content.training.subtitle}
              hint={content.training.outcomeHint}
              topics={content.training.topics}
              onOpenProject={handleOpenProjectById}
            />

            {/* 4. ABOUT ME: PHOTO + CONCISE STATEMENT */}
            <section
              id="about"
              className="scroll-mt-20 py-20 sm:py-28 border-t border-white/10"
            >
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: REVEAL_EASE }}
                  className="rounded-3xl border border-white/10 bg-[#0E1324]/55 backdrop-blur-xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 md:grid-cols-12 items-center gap-8 lg:gap-12"
                >
                  <div className="md:col-span-4 flex justify-center md:justify-start">
                    <div className="w-44 sm:w-52 md:w-full max-w-[230px] aspect-[3/4] rounded-2xl overflow-hidden border border-white/15 bg-[#03040A]">
                      {aboutPortraitFailed ? (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#131D33] to-[#03040A]">
                          <span className="font-display text-lg font-semibold text-[#22D3EE]">
                            AN
                          </span>
                        </div>
                      ) : (
                        <img
                          src="/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg"
                          alt={content.about.photoAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() => setAboutPortraitFailed(true)}
                          className="w-full h-full object-cover object-[50%_14%]"
                        />
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-8 space-y-5">
                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F7FC]">
                      {content.about.title}
                    </h2>
                    <p className="text-xl sm:text-2xl leading-relaxed text-[#F5F7FC]/92 max-w-2xl">
                      {content.about.statement}
                    </p>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* 5. SERVICES: 3 GLASS CARDS */}
            <section
              id="directions"
              className="scroll-mt-20 py-20 sm:py-28 border-t border-white/10"
            >
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
                <motion.h2
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.48, ease: REVEAL_EASE }}
                  className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-[#F5F7FC]"
                >
                  {content.directions.title}
                </motion.h2>

                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {content.directions.items.map((service, idx) => (
                    <motion.article
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.08,
                        ease: REVEAL_EASE,
                      }}
                      className="rounded-3xl border border-white/10 bg-[#0E1324]/60 backdrop-blur-xl p-7 sm:p-8 flex flex-col gap-4 hover:border-[#8B5CF6]/60 hover:shadow-[0_20px_50px_-24px_rgba(139,92,246,0.45)] transition-all duration-300"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono tabular-nums text-xs font-semibold text-[#22D3EE]"
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F7FC]">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                        {service.description}
                      </p>
                    </motion.article>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. WORK PROCESS: ROCKET FLYING ACROSS 4 STEPS ON SCROLL */}
            <WorkProcessRocket
              title={content.process.title}
              steps={content.process.steps}
            />

            {/* 7. COLLAPSIBLE: EXPERIENCE & EDUCATION */}
            <section
              id="more-about"
              className="scroll-mt-20 py-14 sm:py-20 border-t border-white/10"
            >
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
                <button
                  type="button"
                  onClick={() => setMoreOpen((prev) => !prev)}
                  aria-expanded={moreOpen}
                  aria-controls="experience-education-panel"
                  className="w-full py-5 px-6 rounded-2xl border border-white/10 bg-[#0E1324]/65 backdrop-blur-xl hover:border-[#22D3EE]/50 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-[#F5F7FC]">
                    {moreOpen
                      ? content.moreAbout.collapseLabel
                      : content.moreAbout.toggleLabel}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#22D3EE] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      moreOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {moreOpen && (
                    <motion.div
                      id="experience-education-panel"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.32, ease: REVEAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pt-10 pb-2 px-1 space-y-14">
                        {/* Experience */}
                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F7FC]">
                            {content.experience.title}
                          </h3>
                          <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
                            {content.experience.items.map((item) => (
                              <div
                                key={`${item.organization}-${item.period}`}
                                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6"
                              >
                                <div className="md:col-span-4 space-y-1">
                                  <p className="font-mono tabular-nums text-xs text-[#22D3EE]">
                                    {item.period}
                                  </p>
                                  <h4 className="text-base font-semibold text-[#F5F7FC]">
                                    {item.organization}
                                  </h4>
                                  <p className="text-sm text-[#C084FC]">
                                    {item.role}
                                  </p>
                                </div>
                                <ul className="md:col-span-8 space-y-1.5 text-sm text-[#AAB5C8] leading-relaxed">
                                  {item.responsibilities.map((task) => (
                                    <li key={task} className="flex items-start gap-2.5">
                                      <span
                                        aria-hidden="true"
                                        className="font-mono text-xs text-[#8B5CF6] shrink-0 mt-0.5"
                                      >
                                        —
                                      </span>
                                      <span>{task}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Education & Achievements */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                          <div>
                            <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F7FC]">
                              {content.background.educationTitle}
                            </h3>
                            <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
                              {content.background.education.map((edu) => (
                                <div
                                  key={`${edu.institution}-${edu.period}`}
                                  className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5"
                                >
                                  <div className="min-w-0">
                                    <h4 className="text-sm sm:text-base font-semibold text-[#F5F7FC]">
                                      {edu.institution}
                                    </h4>
                                    <p className="text-sm text-[#AAB5C8]">
                                      {edu.program}
                                    </p>
                                  </div>
                                  <span className="font-mono tabular-nums text-xs text-[#22D3EE] whitespace-nowrap shrink-0">
                                    {edu.period}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F7FC]">
                              {content.background.achievementsTitle}
                            </h3>
                            <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
                              {content.background.achievements.map((ach) => (
                                <div
                                  key={`${ach.date}-${ach.title}`}
                                  className="py-4 space-y-1"
                                >
                                  <span className="font-mono tabular-nums text-xs text-[#22D3EE]">
                                    {ach.date}
                                  </span>
                                  <h4 className="text-sm sm:text-base font-semibold text-[#F5F7FC]">
                                    {ach.title}
                                  </h4>
                                  <p className="text-sm text-[#AAB5C8]">
                                    {ach.detail}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Skills */}
                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F7FC]">
                            {content.skills.title}
                          </h3>
                          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                            {content.skills.groups.map((group) => (
                              <div key={group.id} className="space-y-3">
                                <h4 className="text-sm font-semibold text-[#22D3EE]">
                                  {group.title}
                                </h4>
                                <ul className="space-y-2 text-sm text-[#F5F7FC]/85 leading-relaxed">
                                  {group.items.map((skill) => (
                                    <li key={skill}>{skill}</li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Preserved PDF Resume Links */}
                        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                          <div className="space-y-0.5">
                            <p className="text-sm font-semibold text-[#F5F7FC]">
                              {content.moreAbout.resumeTitle}
                            </p>
                            {content.moreAbout.resumeNote && (
                              <p className="text-xs text-[#AAB5C8]">
                                {content.moreAbout.resumeNote}
                              </p>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-3">
                            <a
                              href="/resume-ru.pdf"
                              download="Aidana_Niyazalieva_Resume_RU.pdf"
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E1324] border border-white/15 text-sm font-medium text-[#F5F7FC] hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors whitespace-nowrap"
                            >
                              <Download className="w-4 h-4" aria-hidden="true" />
                              <span>{content.moreAbout.resumeDownloadLabel}</span>
                            </a>
                            <a
                              href="/resume-ru.pdf"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-white/15 text-sm font-medium text-[#AAB5C8] hover:border-[#C084FC] hover:text-[#F5F7FC] transition-colors whitespace-nowrap"
                            >
                              <ExternalLink className="w-4 h-4" aria-hidden="true" />
                              <span>{content.moreAbout.resumeOpenLabel}</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </section>

            {/* 8. FINALE & CONTACTS: STAR WORD + LAUNCH IDEA + TELEGRAM CTA */}
            <section
              id="contacts"
              className="scroll-mt-20 relative overflow-hidden py-24 sm:py-32 border-t border-white/10"
            >
              <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
                <StarWordFinale word={content.contacts.finaleWord} />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: REVEAL_EASE }}
                  className="mt-4 text-center max-w-3xl mx-auto space-y-6"
                >
                  <h2 className="text-[clamp(1.85rem,4.6vw,3.4rem)] font-semibold leading-[1.12] tracking-tight text-[#F5F7FC]">
                    {content.contacts.title}
                  </h2>

                  <div className="pt-2 flex justify-center">
                    <a
                      href={telegramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-[#8B5CF6] text-[#F5F7FC] text-sm sm:text-base font-semibold shadow-[0_0_40px_-6px_rgba(139,92,246,0.85)] hover:bg-[#9D4EDD] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>{content.contacts.telegramCta}</span>
                    </a>
                  </div>

                  <p className="text-sm text-[#AAB5C8]">
                    {content.contacts.description}
                  </p>
                </motion.div>

                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {content.contacts.channels.map((channel, idx) => (
                    <motion.a
                      key={channel.id}
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noopener noreferrer' : undefined}
                      aria-label={channel.ariaLabel}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.4,
                        delay: (idx % 3) * 0.05,
                        ease: REVEAL_EASE,
                      }}
                      className="group rounded-2xl border border-white/10 bg-[#0E1324]/60 backdrop-blur-xl p-4 sm:p-5 flex items-center justify-between gap-4 hover:border-[#22D3EE]/55 hover:-translate-y-0.5 transition-all duration-200 min-w-0"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#05060D] border border-white/10 flex items-center justify-center shrink-0">
                          <ChannelIcon id={channel.id} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs text-[#AAB5C8]">
                            {channel.label}
                          </div>
                          <div className="mt-0.5 text-sm font-medium text-[#F5F7FC] truncate group-hover:text-[#22D3EE] transition-colors">
                            {channel.value}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#AAB5C8] group-hover:text-[#22D3EE] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </motion.a>
                  ))}
                </div>
              </div>
            </section>
          </main>
        )}

        {/* FOOTER */}
        <footer className="border-t border-white/10 bg-[#03040A]/80 backdrop-blur-md py-10">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#AAB5C8]">
            <div>
              <span className="font-display text-sm font-semibold text-[#F5F7FC]">
                {content.footer.name}
              </span>
              <span className="mx-2 text-white/20" aria-hidden="true">
                ·
              </span>
              <span>{content.footer.role}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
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
                  className="hover:text-[#F5F7FC] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
              <span>{content.footer.copyright}</span>
            </div>
          </div>
        </footer>

        {showBackToTop && !isNotFound && (
          <button
            type="button"
            onClick={handleScrollTop}
            aria-label={content.header.backToTopLabel}
            className="fixed bottom-5 right-5 z-30 w-11 h-11 rounded-xl bg-[#0E1324]/90 backdrop-blur-xl border border-white/15 text-[#F5F7FC] hover:border-[#22D3EE] hover:text-[#22D3EE] shadow-lg flex items-center justify-center transition-colors cursor-pointer"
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
      </div>
    </MotionConfig>
  );
}
