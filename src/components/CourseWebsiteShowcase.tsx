import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  ExternalLink,
  Laptop,
  Layers,
  Menu,
  PlayCircle,
  Search,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';
import { Language } from '../data/portfolioData';

type ViewportMode = 'desktop' | 'tablet' | 'mobile';
type CourseCategory = 'all' | 'ai' | 'audit' | 'frontend' | 'video';
type LearnerGoal = 'starter' | 'specialist' | 'lead';

interface CourseModule {
  id: string;
  title: string;
  practice: string;
}

interface CourseItem {
  id: string;
  category: Exclude<CourseCategory, 'all'>;
  categoryLabel: string;
  goalFit: LearnerGoal[];
  level: string;
  durationWeeks: number;
  lessonsCount: number;
  title: string;
  subtitle: string;
  outcome: string;
  imageSrc: string;
  imageAlt: string;
  modules: CourseModule[];
}

interface CourseSiteLocale {
  siteBrand: string;
  viewportLabels: {
    desktop: string;
    tablet: string;
    mobile: string;
  };
  nav: {
    catalog: string;
    plan: string;
    process: string;
  };
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  goalLabel: string;
  goals: { id: LearnerGoal; label: string; recommendation: string }[];
  searchPlaceholder: string;
  categories: { id: CourseCategory; label: string }[];
  stats: { label: string; value: string }[];
  inspectCourse: string;
  addToPlan: string;
  inPlan: string;
  syllabusHeading: string;
  practicePrefix: string;
  outcomeLabel: string;
  markLessonHint: string;
  planDrawerTitle: string;
  planEmpty: string;
  totalDurationLabel: string;
  weeksShort: string;
  lessonsShort: string;
  enrollHeading: string;
  enrollNote: string;
  namePlaceholder: string;
  contactPlaceholder: string;
  enrollButton: string;
  enrollSuccess: string;
  demoNotice: string;
  closeSyllabus: string;
  noResults: string;
  resetFilters: string;
  courses: CourseItem[];
}

const COURSE_SITE_DATA: Record<Language, CourseSiteLocale> = {
  ru: {
    siteBrand: 'Cheksiz Academy',
    viewportLabels: {
      desktop: 'Desktop',
      tablet: 'Планшет',
      mobile: 'Мобильный',
    },
    nav: {
      catalog: 'Курсы',
      plan: 'Мой план',
      process: 'Запись',
    },
    heroKicker: 'Учебная платформа по AI и Front-end · Проект Cheksiz AI',
    heroTitle: 'Освойте практический ИИ, аудит документов и современный Front-end',
    heroLead:
      'Интерактивный каталог курсов с подбором траектории под вашу цель, проверкой программы по модулям и адаптацией под любой экран.',
    goalLabel: 'Ваша цель обучения:',
    goals: [
      {
        id: 'starter',
        label: 'Старт в профессии',
        recommendation: 'Рекомендуемый фокус: AI Skills и адаптивный Front-end с практикой на реальных макетах.',
      },
      {
        id: 'specialist',
        label: 'Усилить навыки ИИ',
        recommendation: 'Рекомендуемый фокус: «Мозг ИИ отдела», AI-аудит документов и Deep Research.',
      },
      {
        id: 'lead',
        label: 'Для команды и бизнеса',
        recommendation: 'Рекомендуемый фокус: системный аудит договоров и визуальный контент с помощью AI Video.',
      },
    ],
    searchPlaceholder: 'Поиск курса, инструмента или темы...',
    categories: [
      { id: 'all', label: 'Все курсы' },
      { id: 'ai', label: 'AI и скиллы' },
      { id: 'audit', label: 'Аудит и Research' },
      { id: 'frontend', label: 'Front-end' },
      { id: 'video', label: 'AI-видео' },
    ],
    stats: [
      { label: 'Практических треков', value: '4' },
      { label: 'Модулей с заданиями', value: '12' },
      { label: 'Формат', value: 'Онлайн · RU/EN' },
    ],
    inspectCourse: 'Программа курса',
    addToPlan: 'В план обучения',
    inPlan: 'В плане',
    syllabusHeading: 'Модули и практика (отмечайте изученное)',
    practicePrefix: 'Практика:',
    outcomeLabel: 'Результат модуля:',
    markLessonHint: 'Интерактивный трекер прогресса курса',
    planDrawerTitle: 'Мой учебный план',
    planEmpty: 'Добавьте один или несколько курсов из каталога, чтобы собрать персональный маршрут.',
    totalDurationLabel: 'Итого по выбранному плану:',
    weeksShort: 'нед.',
    lessonsShort: 'мод.',
    enrollHeading: 'Демо-форма заявки (локальное превью)',
    enrollNote: 'Интерактивный макет без подключённого сервера: данные не отправляются.',
    namePlaceholder: 'Ваше имя',
    contactPlaceholder: 'Telegram или Email',
    enrollButton: 'Проверить форму в превью',
    enrollSuccess: 'Валидация пройдена локально в браузере (бэкенд-отправка не подключена).',
    demoNotice: 'Интерактивная демонстрация учебного веб-проекта',
    closeSyllabus: 'Свернуть',
    noResults: 'По вашему запросу курсы не найдены.',
    resetFilters: 'Сбросить фильтры',
    courses: [
      {
        id: 'ai-skills-architect',
        category: 'ai',
        categoryLabel: 'AI и промпт-инжиниринг',
        goalFit: ['starter', 'specialist'],
        level: 'Базовый → Продвинутый',
        durationWeeks: 4,
        lessonsCount: 3,
        title: 'AI Skills и «Мозг ИИ отдела»',
        subtitle: 'Постановка точных задач ИИ, системные инструкции и база знаний команды без галлюцинаций.',
        outcome: 'Готовый корпоративный AI-скилл и шаблон регламентов для команды.',
        imageSrc: '/src/assets/images/course_ai_skills_cover_1796449527157.jpg',
        imageAlt: 'Блокнот промпт-инженерии и планшет со схемой AI-узлов',
        modules: [
          {
            id: 'm1',
            title: '01. Постановка задачи и ограничения роли',
            practice: 'Составление системной инструкции с запретом домысливания фактов',
          },
          {
            id: 'm2',
            title: '02. Установка и тестирование собственного скилла',
            practice: 'Прогон на 10 контрольных запросах сотрудников',
          },
          {
            id: 'm3',
            title: '03. Сборка базы знаний «Мозг ИИ отдела»',
            practice: 'Интеграция регламентов Bitrix и чек-листов согласования',
          },
        ],
      },
      {
        id: 'frontend-responsive-craft',
        category: 'frontend',
        categoryLabel: 'Front-end разработка',
        goalFit: ['starter', 'specialist'],
        level: 'Практический курс',
        durationWeeks: 6,
        lessonsCount: 3,
        title: 'Адаптивный Front-end: от макета к React и Angular',
        subtitle: 'Проектирование чистых сеток для Desktop, планшета (768px) и мобильных устройств (375px).',
        outcome: 'Полностью адаптивное веб-приложение с доступным интерфейсом и REST API.',
        imageSrc: '/src/assets/images/course_frontend_cover_1796449527875.jpg',
        imageAlt: 'Рабочий стол с синхронизированным интерфейсом на мониторе, планшете и смартфоне',
        modules: [
          {
            id: 'f1',
            title: '01. Модульная сетка и типографика',
            practice: 'Перестроение 3-колоночного каталога в 2 колонки для планшета и 1 для смартфона',
          },
          {
            id: 'f2',
            title: '02. Компоненты, состояния и REST API',
            practice: 'Обработка загрузки, фильтрации, ошибок сети и доступности с клавиатуры',
          },
          {
            id: 'f3',
            title: '03. Полировка интерфейса и контроль качества',
            practice: 'Проверка переполнения, контрастности WCAG AA и prefers-reduced-motion',
          },
        ],
      },
      {
        id: 'audit-deep-research',
        category: 'audit',
        categoryLabel: 'Аудит документов · Research',
        goalFit: ['specialist', 'lead'],
        level: 'Для аналитиков и руководителей',
        durationWeeks: 3,
        lessonsCount: 3,
        title: 'AI-аудит документации и Deep Research',
        subtitle: 'Быстрый поиск противоречий в договорах, ТЗ и сметах, фактчекинг и сводные матрицы выбора.',
        outcome: 'Матрица рисков по договорам и аналитический отчёт для руководителя.',
        imageSrc: '/src/assets/images/course_audit_research_cover_1796449528403.jpg',
        imageAlt: 'Печатные аналитические отчёты и планшет со сравнительными таблицами',
        modules: [
          {
            id: 'a1',
            title: '01. Проверка договоров, смет и сроков',
            practice: 'Выявление скрытых расхождений в днях оплаты, налогах и правах доступа',
          },
          {
            id: 'a2',
            title: '02. Перекрёстный Deep Research и фактчекинг',
            practice: 'Сравнение 3 решений по заданным критериям с отсевом маркетинга',
          },
          {
            id: 'a3',
            title: '03. Упаковка выводов для принятия решений',
            practice: 'Одностраничный executive brief с рекомендациями',
          },
        ],
      },
      {
        id: 'ai-video-storytelling',
        category: 'video',
        categoryLabel: 'Digital-контент и AI Video',
        goalFit: ['lead', 'starter'],
        level: 'Креативная лаборатория',
        durationWeeks: 3,
        lessonsCount: 3,
        title: 'AI-видео и визуальный сторителлинг',
        subtitle: 'Сценарии, раскадровка, генерация сцен в Google Flow и живая голосовая озвучка.',
        outcome: 'Готовый презентационный видеоролик с синхронизированной озвучкой.',
        imageSrc: '/src/assets/images/course_video_story_cover_1796449528966.jpg',
        imageAlt: 'Студия видеомонтажа с раскадровкой на экране и контроллером',
        modules: [
          {
            id: 'v1',
            title: '01. Сценарий и ритм удержания внимания',
            practice: 'Структура презентации проекта в 6 динамичных главах',
          },
          {
            id: 'v2',
            title: '02. Генерация сцен и единый визуальный стиль',
            practice: 'Подбор сменных кадров и плавных переходов без скачков',
          },
          {
            id: 'v3',
            title: '03. Живая озвучка и финальная сборка',
            practice: 'Работа с интонацией, паузами, субтитрами и композитингом',
          },
        ],
      },
    ],
  },
  en: {
    siteBrand: 'Cheksiz Academy',
    viewportLabels: {
      desktop: 'Desktop',
      tablet: 'Tablet',
      mobile: 'Mobile',
    },
    nav: {
      catalog: 'Courses',
      plan: 'Study Plan',
      process: 'Enroll',
    },
    heroKicker: 'AI & Front-end Learning Platform · Cheksiz AI Web Project',
    heroTitle: 'Master Applied AI, Document Auditing & Responsive Front-end',
    heroLead:
      'An interactive course platform with goal-based recommendations, expandable module syllabi, study-plan builder, and adaptive layouts.',
    goalLabel: 'Choose your learning goal:',
    goals: [
      {
        id: 'starter',
        label: 'Career Launch',
        recommendation: 'Recommended track: Custom AI Skills & Responsive Front-end with hands-on projects.',
      },
      {
        id: 'specialist',
        label: 'Level Up with AI',
        recommendation: 'Recommended track: Department AI Brain, AI Document Audit & Deep Research.',
      },
      {
        id: 'lead',
        label: 'Teams & Leadership',
        recommendation: 'Recommended track: Risk-proof document reviews and AI video storytelling.',
      },
    ],
    searchPlaceholder: 'Search courses, tools, or topics...',
    categories: [
      { id: 'all', label: 'All Courses' },
      { id: 'ai', label: 'AI & Skills' },
      { id: 'audit', label: 'Audit & Research' },
      { id: 'frontend', label: 'Front-end' },
      { id: 'video', label: 'AI Video' },
    ],
    stats: [
      { label: 'Practical tracks', value: '4' },
      { label: 'Hands-on modules', value: '12' },
      { label: 'Format', value: 'Online · RU/EN' },
    ],
    inspectCourse: 'View Syllabus',
    addToPlan: 'Add to Plan',
    inPlan: 'In Plan',
    syllabusHeading: 'Modules & Practice (check off completed steps)',
    practicePrefix: 'Practice:',
    outcomeLabel: 'Deliverable:',
    markLessonHint: 'Interactive module completion tracker',
    planDrawerTitle: 'My Study Plan',
    planEmpty: 'Add courses from the catalog to build your personalized learning path.',
    totalDurationLabel: 'Selected track total:',
    weeksShort: 'wks',
    lessonsShort: 'mod.',
    enrollHeading: 'Demo Form (Local UI Preview)',
    enrollNote: 'Client-side preview only: data is not sent until a backend service is connected.',
    namePlaceholder: 'Your name',
    contactPlaceholder: 'Telegram or Email',
    enrollButton: 'Preview Validation',
    enrollSuccess: 'Local validation passed inside preview (no backend server connected).',
    demoNotice: 'Interactive preview of the built course web project',
    closeSyllabus: 'Collapse',
    noResults: 'No courses match your current search or filter.',
    resetFilters: 'Reset filters',
    courses: [
      {
        id: 'ai-skills-architect',
        category: 'ai',
        categoryLabel: 'AI & Prompt Engineering',
        goalFit: ['starter', 'specialist'],
        level: 'Foundation → Applied',
        durationWeeks: 4,
        lessonsCount: 3,
        title: 'AI Skills & Department AI Brain',
        subtitle: 'Designing reliable system prompts, strict grounding rules, and team knowledge assistants.',
        outcome: 'A tested internal AI Skill and policy-grounded assistant blueprint.',
        imageSrc: '/src/assets/images/course_ai_skills_cover_1796449527157.jpg',
        imageAlt: 'Prompt engineering notebook beside dark glass tablet showing AI workflow nodes',
        modules: [
          {
            id: 'm1',
            title: '01. Role Boundaries & Grounding Rules',
            practice: 'Writing strict system instructions that prevent fabricated facts',
          },
          {
            id: 'm2',
            title: '02. Installing & Testing a Custom Skill',
            practice: 'Stress-testing outputs against 10 real team prompts',
          },
          {
            id: 'm3',
            title: '03. Building a Department AI Brain',
            practice: 'Indexing Bitrix guidelines and SLA checklists cleanly',
          },
        ],
      },
      {
        id: 'frontend-responsive-craft',
        category: 'frontend',
        categoryLabel: 'Front-end Engineering',
        goalFit: ['starter', 'specialist'],
        level: 'Hands-on Track',
        durationWeeks: 6,
        lessonsCount: 3,
        title: 'Responsive Front-end: Design System to React & Angular',
        subtitle: 'Crafting fluid layouts calibrated across Desktop (1280px), Tablet (768px), and Mobile (375px).',
        outcome: 'Accessible multi-breakpoint web app wired with typed REST API states.',
        imageSrc: '/src/assets/images/course_frontend_cover_1796449527875.jpg',
        imageAlt: 'Developer workstation showing synchronized desktop, tablet, and mobile responsive grids',
        modules: [
          {
            id: 'f1',
            title: '01. Fluid Grids & Editorial Typography',
            practice: 'Adapting a 3-column desktop catalog cleanly to 2-column tablet and 1-column mobile',
          },
          {
            id: 'f2',
            title: '02. Components, State & REST APIs',
            practice: 'Loading, filtering, error recovery, and full keyboard accessibility',
          },
          {
            id: 'f3',
            title: '03. UI Polish & Breakpoint QA',
            practice: 'Testing overflow prevention, WCAG AA contrast, and reduced motion',
          },
        ],
      },
      {
        id: 'audit-deep-research',
        category: 'audit',
        categoryLabel: 'Document Audit · Research',
        goalFit: ['specialist', 'lead'],
        level: 'Analysts & Managers',
        durationWeeks: 3,
        lessonsCount: 3,
        title: 'AI Document Auditing & Deep Research',
        subtitle: 'Spotting conflicting clauses in contracts, technical specs, and quotes alongside verified market matrices.',
        outcome: 'Executive risk audit table and source-checked comparison brief.',
        imageSrc: '/src/assets/images/course_audit_research_cover_1796449528403.jpg',
        imageAlt: 'Printed analytical briefs and dark tablet showing structured comparison tables',
        modules: [
          {
            id: 'a1',
            title: '01. Auditing Contracts, Estimates & Timelines',
            practice: 'Catching mismatched day units, pricing totals, and role conflicts',
          },
          {
            id: 'a2',
            title: '02. Cross-Checked Deep Research',
            practice: 'Evaluating 3 platforms against concrete criteria without marketing fluff',
          },
          {
            id: 'a3',
            title: '03. Executive Decision Briefs',
            practice: 'Synthesizing findings into a clear 1-page action summary',
          },
        ],
      },
      {
        id: 'ai-video-storytelling',
        category: 'video',
        categoryLabel: 'Digital Content & AI Video',
        goalFit: ['lead', 'starter'],
        level: 'Creative Studio',
        durationWeeks: 3,
        lessonsCount: 3,
        title: 'AI Video Production & Storytelling',
        subtitle: 'Storyboarding, generative scene direction with Google Flow, and expressive voice narration.',
        outcome: 'Multi-scene showcase film with synchronized pacing and subtitles.',
        imageSrc: '/src/assets/images/course_video_story_cover_1796449528966.jpg',
        imageAlt: 'Creative video editing monitor showing storyboard frames and tactile aluminum dial',
        modules: [
          {
            id: 'v1',
            title: '01. Script Pacing & Story Arcs',
            practice: 'Structuring a 6-chapter visual showcase for hiring managers',
          },
          {
            id: 'v2',
            title: '02. Generative Scenes & Motion Flow',
            practice: 'Pairing shifting scenes with continuous camera movement and smooth dissolves',
          },
          {
            id: 'v3',
            title: '03. Human Voiceover & Finishing',
            practice: 'Shifting vocal tone, breathing cues, and synchronized subtitle timing',
          },
        ],
      },
    ],
  },
};

interface CourseWebsiteShowcaseProps {
  language: Language;
}

function CourseCoverImage({
  src,
  alt,
  title,
  fit = 'cover',
}: {
  src: string;
  alt: string;
  title: string;
  fit?: 'cover' | 'contain';
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#182338] via-[#121A2B] to-[#1D1635] p-4 text-center">
        <BookOpen className="w-6 h-6 text-[#54D6E8]" aria-hidden="true" />
        <span className="text-xs font-medium text-[#F5F7FC]/85 line-clamp-2">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full ${
        fit === 'contain' ? 'object-contain bg-white' : 'object-cover'
      }`}
    />
  );
}

export function CourseWebsiteShowcase({ language }: CourseWebsiteShowcaseProps) {
  const t = COURSE_SITE_DATA[language];

  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeGoal, setActiveGoal] = useState<LearnerGoal>('starter');
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    'frontend-responsive-craft',
  );
  const [savedCourseIds, setSavedCourseIds] = useState<string[]>([
    'ai-skills-architect',
    'frontend-responsive-craft',
  ]);
  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>([
    'f1',
  ]);
  const [learnerName, setLearnerName] = useState('');
  const [learnerContact, setLearnerContact] = useState('');
  const [enrolledNotice, setEnrolledNotice] = useState(false);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return t.courses.filter((course) => {
      const catMatch =
        activeCategory === 'all' || course.category === activeCategory;
      const textMatch =
        q === '' ||
        course.title.toLowerCase().includes(q) ||
        course.subtitle.toLowerCase().includes(q) ||
        course.categoryLabel.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [t.courses, activeCategory, searchQuery]);

  const selectedCourse =
    t.courses.find((c) => c.id === selectedCourseId) ?? t.courses[0];

  const savedCourses = useMemo(
    () => t.courses.filter((c) => savedCourseIds.includes(c.id)),
    [t.courses, savedCourseIds],
  );

  const totalWeeks = savedCourses.reduce((acc, c) => acc + c.durationWeeks, 0);
  const totalModules = savedCourses.reduce((acc, c) => acc + c.lessonsCount, 0);

  const selectedGoalObj =
    t.goals.find((g) => g.id === activeGoal) ?? t.goals[0];

  const completedInSelected = selectedCourse.modules.filter((m) =>
    completedModuleIds.includes(m.id),
  ).length;
  const selectedProgressPct = Math.round(
    (completedInSelected / selectedCourse.modules.length) * 100,
  );

  const toggleSaveCourse = (id: string) => {
    setEnrolledNotice(false);
    setSavedCourseIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleModuleComplete = (moduleId: string) => {
    setCompletedModuleIds((prev) =>
      prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId],
    );
  };

  const handleEnrollSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!learnerName.trim() || !learnerContact.trim()) return;
    setEnrolledNotice(true);
    setLearnerName('');
    setLearnerContact('');
  };

  const scrollToPreviewSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    setMobileMenuOpen(false);
  };

  const frameWidthClass =
    viewport === 'desktop'
      ? 'w-full'
      : viewport === 'tablet'
        ? 'w-full max-w-[768px] mx-auto shadow-2xl'
        : 'w-full max-w-[375px] mx-auto shadow-2xl';

  const gridColsClass =
    viewport === 'desktop'
      ? 'grid-cols-1 md:grid-cols-2'
      : viewport === 'tablet'
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-1';

  const heroLayoutClass =
    viewport === 'desktop' ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1';

  const viewportWidthLabel =
    viewport === 'desktop' ? '1280px' : viewport === 'tablet' ? '768px' : '375px';

  return (
    <div className="space-y-4">
      {/* Responsive Device Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0B1020] border border-[#29344A] px-3.5 py-2.5">
        <div className="flex items-center gap-2 text-xs text-[#AAB5C8]">
          <Layers className="w-4 h-4 text-[#54D6E8] shrink-0" aria-hidden="true" />
          <span className="font-medium text-[#F5F7FC]">{t.demoNotice}</span>
          <span aria-hidden="true" className="text-[#29344A]">
            ·
          </span>
          <span className="font-mono tabular-nums text-[#54D6E8]">
            {viewportWidthLabel}
          </span>
        </div>

        <div
          role="group"
          aria-label="Viewport breakpoint preview switcher"
          className="flex items-center gap-1 p-1 rounded-lg bg-[#121A2B] border border-[#29344A]"
        >
          <button
            type="button"
            onClick={() => {
              setViewport('desktop');
              setMobileMenuOpen(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewport === 'desktop'
                ? 'bg-[#8B5CF6] text-[#F5F7FC]'
                : 'text-[#AAB5C8] hover:text-[#F5F7FC]'
            }`}
          >
            <Laptop className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.viewportLabels.desktop}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setViewport('tablet');
              setMobileMenuOpen(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewport === 'tablet'
                ? 'bg-[#8B5CF6] text-[#F5F7FC]'
                : 'text-[#AAB5C8] hover:text-[#F5F7FC]'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.viewportLabels.tablet}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewport('mobile')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewport === 'mobile'
                ? 'bg-[#8B5CF6] text-[#F5F7FC]'
                : 'text-[#AAB5C8] hover:text-[#F5F7FC]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.viewportLabels.mobile}</span>
          </button>
        </div>
      </div>

      {/* Live Interactive Website Frame */}
      <div className="rounded-2xl bg-[#070B15] border border-[#29344A] p-2 sm:p-4 overflow-x-hidden">
        <div
          className={`${frameWidthClass} transition-all duration-300 rounded-xl border border-[#29344A] bg-[#0B1020] overflow-hidden`}
        >
          {/* Embedded Course Site Navigation */}
          <header className="border-b border-[#29344A] bg-[#101729] px-4 sm:px-6 py-3.5">
            <div className="flex items-center justify-between gap-4">
              <a
                href="https://lime-course-compass.lovable.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-w-0 hover:text-[#54D6E8] transition-colors"
              >
                <Compass
                  className="w-5 h-5 text-[#54D6E8] shrink-0"
                  aria-hidden="true"
                />
                <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-[#F5F7FC] whitespace-nowrap">
                  {t.siteBrand}
                </span>
                <ExternalLink
                  className="w-3.5 h-3.5 text-[#AAB5C8] shrink-0"
                  aria-hidden="true"
                />
              </a>

              {viewport !== 'mobile' ? (
                <nav
                  aria-label="Course platform preview navigation"
                  className="flex items-center gap-5 text-xs font-medium text-[#AAB5C8]"
                >
                  <button
                    type="button"
                    onClick={() => scrollToPreviewSection('preview-catalog')}
                    className="hover:text-[#54D6E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.nav.catalog}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToPreviewSection('preview-syllabus')}
                    className="hover:text-[#54D6E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.syllabusHeading.split(' ')[0]}
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToPreviewSection('preview-plan')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#182338] border border-[#29344A] text-[#F5F7FC] hover:border-[#54D6E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{t.nav.plan}</span>
                    <span className="font-mono tabular-nums text-[#54D6E8]">
                      ({savedCourseIds.length})
                    </span>
                  </button>
                </nav>
              ) : (
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-label={mobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#29344A] bg-[#182338] text-[#F5F7FC] cursor-pointer"
                >
                  {mobileMenuOpen ? (
                    <X className="w-4 h-4" />
                  ) : (
                    <Menu className="w-4 h-4" />
                  )}
                </button>
              )}
            </div>

            {viewport === 'mobile' && mobileMenuOpen && (
              <div className="mt-3 pt-3 border-t border-[#29344A] flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => scrollToPreviewSection('preview-catalog')}
                  className="text-left py-2 px-2 rounded-lg text-xs font-medium text-[#F5F7FC] hover:bg-[#182338] cursor-pointer"
                >
                  {t.nav.catalog}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToPreviewSection('preview-syllabus')}
                  className="text-left py-2 px-2 rounded-lg text-xs font-medium text-[#F5F7FC] hover:bg-[#182338] cursor-pointer"
                >
                  {t.syllabusHeading.split(' ')[0]}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToPreviewSection('preview-plan')}
                  className="text-left py-2 px-2 rounded-lg text-xs font-medium text-[#54D6E8] hover:bg-[#182338] cursor-pointer"
                >
                  {t.nav.plan} ({savedCourseIds.length})
                </button>
              </div>
            )}
          </header>

          {/* Embedded Website Hero + Interactive Goal Selector */}
          <div className="p-4 sm:p-6 space-y-7">
            <section className={`grid ${heroLayoutClass} gap-6 items-stretch`}>
              <div
                className={`${viewport === 'desktop' ? 'lg:col-span-7' : ''} rounded-2xl bg-gradient-to-br from-[#162038] via-[#121A2B] to-[#1A1635] border border-[#29344A] p-5 sm:p-6 flex flex-col justify-between gap-5`}
              >
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#54D6E8]">
                    {t.heroKicker}
                  </p>
                  <h4
                    className={`${
                      viewport === 'mobile' ? 'text-xl' : 'text-2xl sm:text-[26px]'
                    } font-semibold leading-tight tracking-tight text-[#F5F7FC]`}
                  >
                    {t.heroTitle}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#AAB5C8]">
                    {t.heroLead}
                  </p>
                </div>

                {/* Goal Picker */}
                <div className="space-y-2.5 pt-3 border-t border-[#29344A]/80">
                  <div className="text-xs font-medium text-[#F5F7FC]">
                    {t.goalLabel}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {t.goals.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setActiveGoal(g.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activeGoal === g.id
                            ? 'bg-[#54D6E8] text-[#0B1020] font-semibold'
                            : 'bg-[#0B1020] border border-[#29344A] text-[#AAB5C8] hover:text-[#F5F7FC]'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-[#B7A1FF] leading-relaxed">
                    {selectedGoalObj.recommendation}
                  </p>
                </div>
              </div>

              {/* Right/Bottom Key Summary Card */}
              <div
                className={`${viewport === 'desktop' ? 'lg:col-span-5' : ''} rounded-2xl bg-[#121A2B] border border-[#29344A] p-5 flex flex-col justify-between gap-4`}
              >
                <div className="space-y-3">
                  <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#29344A] bg-white">
                    <CourseCoverImage
                      src="/src/assets/images/cheksiz_website_preview_1798020847371.jpg"
                      alt={t.courses[1].imageAlt}
                      title={t.courses[1].title}
                      fit="contain"
                    />
                  </div>
                  <div
                    className={`grid ${
                      viewport === 'mobile' ? 'grid-cols-1 gap-2' : 'grid-cols-3 gap-2'
                    } pt-1`}
                  >
                    {t.stats.map((st) => (
                      <div
                        key={st.label}
                        className="rounded-lg bg-[#0B1020] border border-[#29344A] px-3 py-2"
                      >
                        <div className="font-mono tabular-nums text-sm font-semibold text-[#54D6E8]">
                          {st.value}
                        </div>
                        <div className="text-[11px] text-[#AAB5C8] truncate">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToPreviewSection('preview-plan')}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#8B5CF6] text-[#F5F7FC] text-xs font-semibold hover:bg-[#7C3AED] transition-colors cursor-pointer"
                >
                  <span>
                    {t.nav.plan}: {savedCourseIds.length} ({totalWeeks} {t.weeksShort})
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </section>

            {/* Filter & Search Toolbar */}
            <section id="preview-catalog" className="space-y-4">
              <div
                className={`flex ${
                  viewport === 'mobile'
                    ? 'flex-col items-stretch'
                    : 'flex-col sm:flex-row sm:items-center sm:justify-between'
                } gap-3`}
              >
                <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#121A2B] border border-[#29344A]">
                  {t.categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeCategory === cat.id
                          ? 'bg-[#182338] text-[#54D6E8]'
                          : 'text-[#AAB5C8] hover:text-[#F5F7FC]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <label className="relative block min-w-[200px]">
                  <span className="sr-only">{t.searchPlaceholder}</span>
                  <Search
                    className="w-3.5 h-3.5 text-[#AAB5C8] absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#121A2B] border border-[#29344A] text-xs text-[#F5F7FC] placeholder:text-[#AAB5C8]/70 focus:outline-none focus:border-[#54D6E8]"
                  />
                </label>
              </div>

              {/* Adaptive Course Catalog Grid */}
              {filteredCourses.length === 0 ? (
                <div className="rounded-xl bg-[#121A2B] border border-[#29344A] p-6 text-center space-y-3">
                  <p className="text-sm text-[#AAB5C8]">{t.noResults}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('all');
                      setSearchQuery('');
                    }}
                    className="px-4 py-2 rounded-lg bg-[#182338] border border-[#29344A] text-xs font-medium text-[#54D6E8] hover:border-[#54D6E8] cursor-pointer"
                  >
                    {t.resetFilters}
                  </button>
                </div>
              ) : (
                <div className={`grid ${gridColsClass} gap-4`}>
                  {filteredCourses.map((course) => {
                    const isSaved = savedCourseIds.includes(course.id);
                    const isSelected = selectedCourse.id === course.id;
                    const matchesGoal = course.goalFit.includes(activeGoal);
                    return (
                      <article
                        key={course.id}
                        className={`rounded-2xl bg-[#121A2B] border transition-colors p-4 flex flex-col justify-between gap-4 ${
                          isSelected
                            ? 'border-[#54D6E8]'
                            : 'border-[#29344A] hover:border-[#8B5CF6]/70'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#29344A] bg-[#0B1020]">
                            <CourseCoverImage
                              src={course.imageSrc}
                              alt={course.imageAlt}
                              title={course.title}
                            />
                          </div>

                          <p className="text-[11px] text-[#AAB5C8]">
                            <span className="text-[#54D6E8]">
                              {course.categoryLabel}
                            </span>
                            <span className="mx-1.5 text-[#29344A]" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-mono tabular-nums">
                              {course.durationWeeks} {t.weeksShort}
                            </span>
                            {matchesGoal && (
                              <>
                                <span
                                  className="mx-1.5 text-[#29344A]"
                                  aria-hidden="true"
                                >
                                  ·
                                </span>
                                <span className="text-[#B7A1FF] font-medium">
                                  {selectedGoalObj.label}
                                </span>
                              </>
                            )}
                          </p>

                          <h5 className="text-sm sm:text-base font-semibold text-[#F5F7FC] leading-snug">
                            {course.title}
                          </h5>

                          <p className="text-xs leading-relaxed text-[#AAB5C8]">
                            {course.subtitle}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#29344A] flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCourseId(course.id);
                              scrollToPreviewSection('preview-syllabus');
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#182338] border border-[#29344A] text-xs font-medium text-[#F5F7FC] hover:border-[#54D6E8] hover:text-[#54D6E8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.inspectCourse}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleSaveCourse(course.id)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isSaved
                                ? 'bg-[#54D6E8]/15 border border-[#54D6E8]/60 text-[#54D6E8]'
                                : 'bg-[#8B5CF6] text-[#F5F7FC] hover:bg-[#7C3AED]'
                            }`}
                          >
                            {isSaved && (
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            <span>{isSaved ? t.inPlan : t.addToPlan}</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Interactive Module Syllabus & Progress Tracker */}
            <section
              id="preview-syllabus"
              className="rounded-2xl bg-[#121A2B] border border-[#29344A] p-4 sm:p-5 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-[#54D6E8]">{t.markLessonHint}</p>
                  <h5 className="mt-1 text-base font-semibold text-[#F5F7FC]">
                    {selectedCourse.title}
                  </h5>
                </div>
                <span className="font-mono tabular-nums text-xs font-semibold text-[#B7A1FF]">
                  {completedInSelected}/{selectedCourse.modules.length} ·{' '}
                  {selectedProgressPct}%
                </span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-[#0B1020] overflow-hidden">
                <div
                  className="h-full bg-[#54D6E8] transition-all duration-300"
                  style={{ width: `${selectedProgressPct}%` }}
                />
              </div>

              <div className="space-y-2.5">
                {selectedCourse.modules.map((mod) => {
                  const done = completedModuleIds.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModuleComplete(mod.id)}
                      className={`w-full text-left rounded-xl border p-3.5 flex items-start gap-3 transition-colors cursor-pointer ${
                        done
                          ? 'bg-[#182338] border-[#54D6E8]/60'
                          : 'bg-[#0B1020] border-[#29344A] hover:border-[#8B5CF6]/60'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          done ? 'text-[#54D6E8]' : 'text-[#AAB5C8]/60'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="space-y-1 min-w-0">
                        <div className="text-xs sm:text-sm font-medium text-[#F5F7FC]">
                          {mod.title}
                        </div>
                        <div className="text-xs text-[#AAB5C8]">
                          <span className="text-[#B7A1FF]">{t.practicePrefix}</span>{' '}
                          {mod.practice}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-[#AAB5C8] pt-1">
                <span className="font-medium text-[#54D6E8]">{t.outcomeLabel}</span>{' '}
                {selectedCourse.outcome}
              </p>
            </section>

            {/* Study Plan Summary & Enrollment Demo */}
            <section
              id="preview-plan"
              className={`grid ${
                viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
              } gap-4 rounded-2xl bg-[#121A2B] border border-[#29344A] p-4 sm:p-5`}
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <PlayCircle
                    className="w-4 h-4 text-[#54D6E8]"
                    aria-hidden="true"
                  />
                  <h5 className="text-sm font-semibold text-[#F5F7FC]">
                    {t.planDrawerTitle}
                  </h5>
                </div>

                {savedCourses.length === 0 ? (
                  <p className="text-xs text-[#AAB5C8] leading-relaxed">
                    {t.planEmpty}
                  </p>
                ) : (
                  <>
                    <ul className="space-y-2">
                      {savedCourses.map((c) => (
                        <li
                          key={c.id}
                          className="flex items-center justify-between gap-2 rounded-lg bg-[#0B1020] border border-[#29344A] px-3 py-2 text-xs"
                        >
                          <span className="text-[#F5F7FC] truncate">{c.title}</span>
                          <button
                            type="button"
                            onClick={() => toggleSaveCourse(c.id)}
                            aria-label={`Remove ${c.title}`}
                            className="text-[#AAB5C8] hover:text-[#54D6E8] shrink-0 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                    <p className="font-mono tabular-nums text-xs text-[#54D6E8]">
                      {t.totalDurationLabel} {totalWeeks} {t.weeksShort} ·{' '}
                      {totalModules} {t.lessonsShort}
                    </p>
                  </>
                )}
              </div>

              <form onSubmit={handleEnrollSubmit} className="space-y-2.5">
                <h5 className="text-sm font-semibold text-[#F5F7FC]">
                  {t.enrollHeading}
                </h5>
                <p className="text-[11px] leading-relaxed text-[#AAB5C8]">
                  {t.enrollNote}
                </p>
                <input
                  type="text"
                  required
                  aria-label={t.namePlaceholder}
                  value={learnerName}
                  onChange={(e) => setLearnerName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1020] border border-[#29344A] text-xs text-[#F5F7FC] placeholder:text-[#AAB5C8]/70 focus:outline-none focus:border-[#54D6E8]"
                />
                <input
                  type="text"
                  required
                  aria-label={t.contactPlaceholder}
                  value={learnerContact}
                  onChange={(e) => setLearnerContact(e.target.value)}
                  placeholder={t.contactPlaceholder}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1020] border border-[#29344A] text-xs text-[#F5F7FC] placeholder:text-[#AAB5C8]/70 focus:outline-none focus:border-[#54D6E8]"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#8B5CF6] text-[#F5F7FC] text-xs font-semibold hover:bg-[#7C3AED] transition-colors cursor-pointer"
                >
                  <span>{t.enrollButton}</span>
                </button>
                {enrolledNotice && (
                  <p role="status" aria-live="polite" className="text-xs text-[#54D6E8] leading-relaxed">
                    {t.enrollSuccess}
                  </p>
                )}
              </form>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
