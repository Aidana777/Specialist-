export type Language = 'ru' | 'en';

export type ProjectId =
  | 'cheksyz-jewelry'
  | 'custom-ai-skill'
  | 'custom-ai-video'
  | 'custom-website';

export interface NavItem {
  id: string;
  label: string;
}

export interface DirectionItem {
  id: string;
  title: string;
  items: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface TrainingTopic {
  index: string;
  title: string;
  detail?: string;
  linkedProjectId?: ProjectId;
}

export interface AuditCaseExample {
  id: string;
  label: string;
  documentType: string;
  sampleDataBadge: string;
  inputExcerpt: string;
  findings: string[];
  conclusion: string;
}

export interface SkillExample {
  id: string;
  label: string;
  roleInstruction: string;
  sampleInput: string;
  sampleOutput: string[];
}

export interface SpecTabExample {
  id: string;
  label: string;
  summary: string;
  highlights: string[];
}

export interface PortfolioProject {
  id: ProjectId;
  featured?: boolean;
  title: string;
  category: string;
  role: string;
  status: string;
  shortDescription: string;
  fullDescription: string;
  problem: string;
  architecture: string;
  contribution: string;
  constraints: string;
  verifiableOutcome: string;
  tools: string[];
  toolsNote?: string;
  imageSrc: string;
  imageAlt: string;
  videoScenes?: string[];
  websitePreview?: boolean;
  workBreakdown?: { step: string; title: string; detail: string }[];
  auditCases?: AuditCaseExample[];
  skillExamples?: SkillExample[];
  specTabs?: SpecTabExample[];
  demoUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  responsibilities: string[];
}

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
}

export interface AchievementItem {
  date: string;
  title: string;
  detail: string;
}

export interface ContactChannel {
  id: 'whatsapp' | 'telegram' | 'email' | 'phone' | 'linkedin' | 'github';
  label: string;
  value: string;
  href: string;
  external: boolean;
  ariaLabel: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PortfolioLocaleContent {
  meta: {
    title: string;
    description: string;
  };
  header: {
    brand: string;
    nav: NavItem[];
    contactCta: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    langSwitchLabel: string;
    backToTopLabel: string;
  };
  hero: {
    name: string;
    role: string;
    pillars: [string, string];
    headline: string;
    mission: string;
    primaryCta: string;
    resumeCta: string;
    openResumeCta: string;
    contactCta: string;
    resumeNote: string;
    sceneLabel: string;
    sceneFallbackCaption: string;
  };
  about: {
    title: string;
    photoAlt: string;
    paragraphs: string[];
    highlightsTitle: string;
    highlights: { label: string; value: string }[];
  };
  directions: {
    title: string;
    subtitle: string;
    items: DirectionItem[];
  };
  process: {
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  skills: {
    title: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  training: {
    title: string;
    subtitle: string;
    topics: TrainingTopic[];
    outcomeHint: string;
  };
  portfolio: {
    title: string;
    subtitle: string;
    featuredLabel: string;
    practiceLabel: string;
    viewDetailsLabel: string;
    openSiteLabel: string;
    roleLabel: string;
    problemLabel: string;
    architectureLabel: string;
    contributionLabel: string;
    constraintsLabel: string;
    outcomeLabel: string;
    toolsLabel: string;
    statusLabel: string;
    interactiveLabel: string;
    closeModalLabel: string;
    projects: PortfolioProject[];
  };
  experience: {
    title: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  background: {
    educationTitle: string;
    achievementsTitle: string;
    education: EducationItem[];
    achievements: AchievementItem[];
  };
  contacts: {
    title: string;
    description: string;
    channels: ContactChannel[];
  };
  footer: {
    name: string;
    role: string;
    tagline: string;
    copyright: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    ruLinkLabel: string;
    enLinkLabel: string;
  };
}

export const PORTFOLIO_CONTENT: Record<Language, PortfolioLocaleContent> = {
  ru: {
    meta: {
      title: 'Айдана Ниязалиева — AI Specialist & Front-end Developer',
      description:
        'Портфолио Айданы Ниязалиевой: искусственный интеллект, Front-end разработка, AI Skills, анализ документов и цифровые проекты.',
    },
    header: {
      brand: 'AIDANA',
      nav: [
        { id: 'about', label: 'Обо мне' },
        { id: 'directions', label: 'Услуги' },
        { id: 'projects', label: 'Работы' },
        { id: 'process', label: 'Процесс' },
        { id: 'training', label: 'Cheksiz AI' },
      ],
      contactCta: 'Связаться',
      menuOpenLabel: 'Открыть меню навигации',
      menuCloseLabel: 'Закрыть меню навигации',
      langSwitchLabel: 'Переключение языка',
      backToTopLabel: 'Вернуться наверх',
    },
    hero: {
      name: 'Айдана Ниязалиева',
      role: 'AI Specialist · Front-end Developer',
      pillars: ['AI Specialist', 'Front-end Developer'],
      headline:
        'Создаю цифровые решения на стыке искусственного интеллекта и Front-end разработки',
      mission:
        'Соединяю искусственный интеллект, веб-разработку и креативный подход, чтобы превращать идеи в полезные цифровые решения.',
      primaryCta: 'Посмотреть проекты',
      resumeCta: 'Скачать резюме',
      openResumeCta: 'Открыть PDF',
      contactCta: 'Связаться',
      resumeNote: 'PDF-резюме (RU)',
      sceneLabel:
        'Интерактивная 3D-композиция: объёмные стеклянные сферы, светящиеся частицы и орбиты',
      sceneFallbackCaption: 'AI Specialist · Front-end Developer',
    },
    about: {
      title: 'Обо мне',
      photoAlt: 'Айдана Ниязалиева — AI Specialist и Front-end Developer',
      paragraphs: [
        'Меня зовут Айдана Ниязалиева. Я AI-специалист и Front-end разработчик. Мне интересно находить практическое применение новым технологиям: анализировать информацию, работать с искусственным интеллектом, создавать визуальный контент и разрабатывать удобные веб-интерфейсы.',
        'У меня есть опыт работы с веб-технологиями, цифровыми инструментами, внутренними IT-системами и организационными задачами. Я постоянно учусь, осваиваю новые инструменты и стараюсь применять знания на практике.',
      ],
      highlightsTitle: 'Ключевой профиль',
      highlights: [
        {
          label: 'Позиционирование',
          value: 'AI Specialist · Front-end Developer',
        },
        {
          label: 'Языки',
          value: 'Русский · English (лингвист-переводчик)',
        },
        {
          label: 'Актуальное обучение',
          value: 'Cheksiz AI 2026',
        },
      ],
    },
    directions: {
      title: 'Чем я могу помочь',
      subtitle:
        'Три практических направления задач для бизнеса, IT-команд и цифровых проектов.',
      items: [
        {
          id: 'ai-tools',
          title: 'Настройка AI Skills и анализ документов',
          items: [
            'Постановка чётких задач для ИИ и создание AI Skills («Мозг ИИ отдела») в Claude и ChatGPT',
            'Сравнение и тестирование промптов и моделей через Arena.ai и Deep Research',
            'AI-аудит документов: проверка фактов, поиск несоответствий и подготовка выводов',
          ],
        },
        {
          id: 'frontend',
          title: 'Front-end разработка и доработка сайтов',
          items: [
            'Создание и улучшение веб-интерфейсов (HTML, CSS/SCSS, Tailwind, JS, React, Angular)',
            'Адаптивная вёрстка под Mobile, Tablet и Desktop без визуального перегруза',
            'Подключение REST API и аккуратная работа с кодом в Git',
          ],
        },
        {
          id: 'digital-content',
          title: 'AI-видео и визуальный контент',
          items: [
            'Разработка идеи, структуры и сценария короткого презентационного ролика',
            'Генерация изображений, сцен и озвучки (Google Flow, Kling AI, Nano Banana, ElevenLabs)',
            'Монтаж и оформление видеороликов с субтитрами (CapCut, Edits)',
          ],
        },
      ],
    },
    process: {
      title: 'Как я работаю',
      subtitle:
        'Понятный пошаговый процесс: от разбора задачи и исходных материалов до проверки готового результата.',
      steps: [
        {
          step: '01',
          title: 'Бриф и анализ задачи',
          description:
            'Изучаю цель, целевую аудиторию, исходные документы и ограничения проекта, чтобы сформулировать точные требования без домыслов.',
        },
        {
          step: '02',
          title: 'Структура и выбор инструментов',
          description:
            'Проектирую логику решения: пользовательский путь интерфейса, регламент и роль AI Skill или сценарий будущего видеоролика.',
        },
        {
          step: '03',
          title: 'Реализация и итерации',
          description:
            'Собираю адаптивный Front-end код, тестирую промпты и правила на реальных кейсах или генерирую и монтирую визуальные сцены.',
        },
        {
          step: '04',
          title: 'Проверка деталей и результат',
          description:
            'Провожу аудит текстов, адаптивности от 375px до десктопа и сценариев использования, передавая структурированный готовый продукт.',
        },
      ],
    },
    skills: {
      title: 'Навыки и инструменты',
      subtitle:
        'Фактический стек технологий и рабочие компетенции без выдуманных уровней.',
      groups: [
        {
          id: 'frontend',
          title: 'Front-end',
          items: [
            'HTML',
            'CSS / SCSS / Tailwind',
            'JavaScript',
            'React / Redux',
            'Angular',
            'Git',
            'RESTful API',
            'AJAX',
          ],
        },
        {
          id: 'ai',
          title: 'AI и генеративные инструменты',
          items: [
            'Claude / ChatGPT',
            'Arena.ai',
            'Google Flow (flow.google)',
            'Kling AI',
            'Nano Banana',
            'ElevenLabs',
            'CapCut',
            'Edits',
            'Runway · Pika · DALL·E · Stable Diffusion · Fusion Brain · Rytr',
          ],
        },
        {
          id: 'competencies',
          title: 'Рабочие компетенции',
          items: [
            'Постановка задач ИИ',
            'Работа со скиллами',
            'AI-аудит документов',
            'Deep Research',
            'Подготовка отчётов',
            'Критическое мышление',
            'Внимание к деталям',
            'Коммуникация',
            'Самоорганизация',
          ],
        },
      ],
    },
    training: {
      title: 'Чему я научилась · Cheksiz AI 2026',
      subtitle:
        'Пройденные модули курса Cheksiz AI 2026: от постановки задач и SKILL.MD до генерации изображений, киноязыка, видео, вайбкодинга и финального проекта.',
      outcomeHint: 'Открыть проект',
      topics: [
        {
          index: '01',
          title: 'Постановка задач ИИ',
          detail: 'Промпты и цели',
        },
        {
          index: '02',
          title: 'AI-аудит документов и Deep Research',
          detail: 'Анализ и отчёты',
        },
        {
          index: '03',
          title: 'Создание SKILL.MD и Мозг ИИ отдела',
          detail: 'Урок 7 · Скиллы',
          linkedProjectId: 'custom-ai-skill',
        },
        {
          index: '04',
          title: 'AI по профилям',
          detail: '4 урока',
        },
        {
          index: '05',
          title: 'Генерация изображений',
          detail: '4 урока',
        },
        {
          index: '06',
          title: 'Видео и аудио для контента',
          detail: '8 уроков',
          linkedProjectId: 'custom-ai-video',
        },
        {
          index: '07',
          title: 'Киноязык',
          detail: '5 уроков',
          linkedProjectId: 'custom-ai-video',
        },
        {
          index: '08',
          title: 'Идеи и сценарий',
          detail: '4 урока',
          linkedProjectId: 'custom-ai-video',
        },
        {
          index: '09',
          title: 'Вайбкодинг',
          detail: '15 уроков',
          linkedProjectId: 'custom-website',
        },
        {
          index: '10',
          title: 'Специализация — фин. проект',
          detail: '1 урок',
        },
      ],
    },
    portfolio: {
      title: 'Портфолио',
      subtitle:
        'Четыре ключевых проекта с честным описанием задачи, личного вклада, статуса и фактических инструментов.',
      featuredLabel: 'Проект портфолио',
      practiceLabel: 'Практическая работа',
      viewDetailsLabel: 'Подробнее',
      openSiteLabel: 'Открыть сайт',
      roleLabel: 'Роль',
      problemLabel: 'Задача',
      architectureLabel: 'Реализация',
      contributionLabel: 'Личный вклад',
      constraintsLabel: 'Статус и границы',
      outcomeLabel: 'Результат',
      toolsLabel: 'Технологии и инструменты',
      statusLabel: 'Статус',
      interactiveLabel: 'Демонстрация',
      closeModalLabel: 'Закрыть окно проекта',
      projects: [
        {
          id: 'cheksyz-jewelry',
          featured: true,
          title: 'Cheksiz Jewelry',
          category: 'Front-end / UI/UX / техническое проектирование',
          role: 'UI/UX проектирование · Front-end (стек спецификации)',
          status: 'Подготовлено ТЗ + живое демо витрины',
          shortDescription:
            'Концепция двуязычного магазина украшений в эстетике Light Premium Minimalism: каталог, фильтры, карточка товара и корзина.',
          fullDescription:
            'Проработана концепция двуязычного интернет-магазина украшений в стиле Light Premium Minimalism. В техническом задании определены структура страниц, каталог, поиск, фильтры, сортировка, карточка товара, корзина, избранное, адаптивность и пользовательский путь.',
          problem:
            'Продумать структуру двуязычного каталога с несколькими фильтрами и логичным пользовательским путём без перегрузки интерфейса.',
          architecture:
            'В спецификации предусмотрен стек Angular, TypeScript и SCSS, а также единая логика переключения языков RU/EN и адаптивные сетки от 375px до 1920px.',
          contribution:
            'Проектирование архитектуры страниц, пользовательского пути, структуры каталога, карточки товара и требований к адаптивности.',
          constraints:
            'Публичное демо работает как демонстрационная витрина без подключения реального платёжного шлюза; стек Angular/TypeScript/SCSS описан согласно ТЗ.',
          verifiableOutcome:
            'Готовое техническое задание на магазин и интерактивное превью витрины по внешней ссылке.',
          tools: ['Angular (ТЗ)', 'TypeScript (ТЗ)', 'SCSS (ТЗ)', 'UI/UX'],
          demoUrl: 'https://aura-alpha-rose.vercel.app/',
          imageSrc: '/src/assets/images/project_cheksyz_jewelry_1796447963089.jpg',
          imageAlt: 'Минималистичная презентация ювелирных украшений Cheksiz Jewelry',
          specTabs: [
            {
              id: 'catalog',
              label: 'Каталог и фильтры',
              summary: 'Удобный подбор украшений без визуального перегруза.',
              highlights: [
                'Фильтрация по категории, металлу, коллекции и ценовому диапазону.',
                'Мгновенная сортировка по популярности, новизне и стоимости.',
                'Поиск по названию и артикулу с сохранением выбранного языка.',
              ],
            },
            {
              id: 'product',
              label: 'Карточка и избранное',
              summary: 'Фокус на деталях изделия и комфортном выборе размера.',
              highlights: [
                'Галерея крупных ракурсов, состав материалов и подсказка по размеру.',
                'Добавление в избранное и корзину в один клик.',
                'Блок сопутствующих изделий из той же коллекции.',
              ],
            },
            {
              id: 'ux',
              label: 'Двуязычный UX',
              summary: 'Единая логика переключения RU/EN на всех экранах.',
              highlights: [
                'Сохранение состояния корзины и избранного при смене языка.',
                'Адаптивная сетка от 375px до широких мониторов.',
              ],
            },
          ],
        },
        {
          id: 'custom-ai-skill',
          featured: true,
          title: 'Собственный AI Skill',
          category: 'AI / Prompt Engineering / Workflow',
          role: 'AI Specialist · Prompt Architect',
          status: 'Практические шаблоны · Тестовые сценарии',
          shortDescription:
            'Настройка роли, строгих правил и алгоритма проверки для предсказуемых ответов ИИ (включая сценарий «Мозг ИИ отдела»).',
          fullDescription:
            'Собственный AI Skill для структурированной работы с ИИ: определение роли и задачи, следование заданному процессу и подготовка результата в соответствии с инструкциями.',
          problem:
            'Снизить разброс формата ответов и исключить додумывание несуществующих правил при рутинных запросах команды.',
          architecture:
            'Шаблоны системных инструкций со строгой ролью, проверкой по входным данным и фиксированной структурой результата.',
          contribution:
            'Определение роли, ограничений, пошаговой инструкции скилла и тестирование на трёх учебных сценариях.',
          constraints:
            'Показаны демонстрационные сценарии («Мозг ИИ отдела», генератор структуры ТЗ, выжимка встреч) на тестовых данных без подключения внешнего API.',
          verifiableOutcome:
            'Три интерактивных примера скиллов с входным запросом и структурированным выводом в модальном окне.',
          tools: ['AI Skills', 'Мозг ИИ отдела', 'Prompt Engineering'],
          imageSrc: '/src/assets/images/project_ai_skill_1796447963883.jpg',
          imageAlt: 'Схема узлов конвейера AI Skill и структурированной обработки данных',
          skillExamples: [
            {
              id: 'dept-brain',
              label: '1 · Мозг ИИ отдела',
              roleInstruction:
                'Роль: Внутренний ассистент отдела. Правило: отвечать строго по утверждённым регламентам компании, указывая номер пункта; если правила нет — честно сообщать об этом.',
              sampleInput:
                'Вопрос нового сотрудника: «Как оформить срочную заявку в IT-отдел и кто её подтверждает?» (тестовый сценарий).',
              sampleOutput: [
                '1. Где оформить: задача в Bitrix с тегом «IT-Urgent» (Регламент, п. 2.1).',
                '2. Согласование: руководитель вашего отдела подтверждает заявку в течение 4 часов (п. 2.4).',
                '3. Если доступа к Bitrix ещё нет: временный канал связи — почта дежурного IT-специалиста.',
              ],
            },
            {
              id: 'brief-builder',
              label: '2 · Генератор структуры ТЗ',
              roleInstruction:
                'Роль: Системный аналитик. Правило: превратить сырую идею заказчика в разделы будущего сайта и список уточняющих вопросов.',
              sampleInput:
                '«Нужен небольшой сайт для студии керамики с расписанием мастер-классов и записью в WhatsApp» (тестовый запрос).',
              sampleOutput: [
                '1. Цель: презентация мастер-классов и прямая запись в мессенджер без лишних шагов.',
                '2. Структура: Hero → Расписание и цены → Галерея работ → Отзывы → Кнопка записи.',
                '3. Вопросы заказчику: нужна ли фильтрация по датам и отображение свободных мест?',
              ],
            },
            {
              id: 'meeting-digest',
              label: '3 · Выжимка встреч для команды',
              roleInstruction:
                'Роль: Ассистент проекта. Правило: извлечь из переписки только решения, задачи с дедлайнами и блокеры.',
              sampleInput:
                '«Макет карточки утвердили, Айдана обновит сетку к пятнице, по фото ждём подтверждения от клиента» (тестовая заметка).',
              sampleOutput: [
                'Решение: утверждена структура карточки товара.',
                'Задача: обновить адаптивную сетку (ответственный: Айдана, срок: пятница).',
                'Блокер: ожидание финальных фотографий от заказчика.',
              ],
            },
          ],
        },
        {
          id: 'custom-ai-video',
          featured: true,
          title: 'Собственный AI-ролик',
          category: 'AI Video / Digital Content',
          role: 'Сценарий · Режиссура сцен · Сборка ролика',
          status: 'Ролик ~22 сек · Google Flow · Голосовая озвучка',
          shortDescription:
            'Видеовизитка на 12 сцен: разработка идеи, сценарий, генерация визуальных сцен и синхронизированная озвучка RU/EN.',
          fullDescription:
            'Практическая работа по созданию видеоконтента с помощью генеративных инструментов: разработка идеи, подготовка сценария, создание визуальных сцен и сборка итогового ролика с синхронизированным голосом и субтитрами.',
          problem:
            'Передать специализацию в динамичном коротком видеоролике с надёжным воспроизведением звука на мобильных, планшетных и десктопных устройствах.',
          architecture:
            'HTML5 Canvas-плеер (12 сцен, 6 смысловых глав) синхронизирован с предгенерированной WAV-озвучкой RU/EN и выбором глав.',
          contribution:
            'Авторская идея, двуязычный сценарий, режиссура 12 визуальных сцен и сборка интерактивного ролика.',
          constraints:
            'Встроенный плеер воспроизводит предгенерированную озвучку статически; живая доозвучка глав требует серверного ключа.',
          verifiableOutcome:
            'Готовый интерактивный видеоплеер прямо в модальном окне с перемоткой, субтитрами и звуком на RU и EN.',
          tools: ['Google Flow'],
          imageSrc: '/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg',
          imageAlt: 'Айдана Ниязалиева — обложка собственного AI-ролика',
          videoScenes: [
            '/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg',
            '/src/assets/images/video_frame_creative_desk_1796449033338.jpg',
            '/src/assets/images/reel_scene_research_data_1796450898867.jpg',
            '/src/assets/images/course_audit_research_cover_1796449528403.jpg',
            '/src/assets/images/reel_scene_doc_audit_1796450900173.jpg',
            '/src/assets/images/photo_doc_audit_real_1796448366034.jpg',
            '/src/assets/images/reel_scene_ai_brain_1796450899855.jpg',
            '/src/assets/images/course_ai_skills_cover_1796449527157.jpg',
            '/src/assets/images/reel_scene_frontend_motion_1796450901652.jpg',
            '/src/assets/images/photo_frontend_workspace_1796448367491.jpg',
            '/src/assets/images/reel_scene_global_finale_1796450900673.jpg',
            '/src/assets/images/video_frame_korea_stage_1796449032927.jpg',
          ],
        },
        {
          id: 'custom-website',
          featured: true,
          title: 'Собственный сайт',
          category: 'Front-end / Web Development',
          role: 'Front-end Developer · UI/UX дизайн',
          status: 'Учебный проект · Живой сайт + превью 3 экранов',
          shortDescription:
            'Образовательная веб-платформа курсов по ИИ и Front-end: структура разделов, интерактивный выбор цели и адаптивный интерфейс.',
          fullDescription:
            'Создание собственного веб-проекта с продуманной структурой, визуальной системой и адаптивным интерфейсом. Доступен живой опубликованный сайт и интерактивная проверка Desktop / Tablet / Mobile макетов прямо в этом окне.',
          problem:
            'Организовать понятную навигацию по направлениям курсов и адаптивное отображение на экранах от 375px до 1280px.',
          architecture:
            'Модульные компоненты React + TypeScript + Tailwind CSS, поиск и фильтрация курсов, трекер модулей и переключатель брейкпоинтов 1280/768/375px.',
          contribution:
            'Проектирование структуры страниц, UI-дизайн, адаптивная вёрстка и интерактивный трекер плана обучения.',
          constraints:
            'Отдельный учебный веб-проект (не путать с этим сайтом-портфолио); форма записи во встроенном превью работает локально без backend.',
          verifiableOutcome:
            'Опубликованный сайт lime-course-compass.lovable.app и интерактивный просмотр трёх размеров экрана внутри модального окна.',
          tools: ['React', 'TypeScript', 'Tailwind CSS', 'Adaptive UI'],
          demoUrl: 'https://lime-course-compass.lovable.app/',
          imageSrc: '/src/assets/images/course_frontend_cover_1796449527875.jpg',
          imageAlt: 'Синхронизированный адаптивный интерфейс собственного веб-проекта на мониторе, планшете и смартфоне',
          websitePreview: true,
          workBreakdown: [
            {
              step: '01',
              title: 'Структура и пользовательский путь',
              detail:
                'Продумана логика от выбора цели обучения и поиска по курсам до сборки персонального плана.',
            },
            {
              step: '02',
              title: 'Визуальная система и вёрстка',
              detail:
                'Контрастная тёмная палитра, чёткая иерархия карточек и аккуратная типографика без перегруза.',
            },
            {
              step: '03',
              title: 'Интерактивный подбор и модули',
              detail:
                'Реализованы выбор цели, фильтрация каталога по категориям и отметка выполненных модулей.',
            },
            {
              step: '04',
              title: 'Адаптация Desktop · Tablet · Mobile',
              detail:
                'Проверенные сетки для 1280px, 768px и 375px с удобными кликабельными зонами и меню.',
            },
          ],
          specTabs: [
            {
              id: 'architecture',
              label: 'Структура сайта',
              summary: 'Логика разделов от первого экрана до персонального учебного маршрута.',
              highlights: [
                'Адаптивная шапка со счётчиком сохранённых курсов и мобильным меню.',
                'Hero-блок с интерактивным подбором цели обучения.',
                'Каталог практических курсов с поиском и фильтрами.',
              ],
            },
            {
              id: 'responsive',
              label: 'Экраны: Desktop · Tablet · Mobile',
              summary: 'Проверенные макеты для десктопа (1280px), планшета (768px) и смартфона (375px).',
              highlights: [
                'Desktop (1280px): 2-колоночный план и развёрнутая навигация.',
                'Tablet (768px): адаптивная сетка в 2 колонки без переноса кнопок.',
                'Mobile (375px): одноколоночная вёрстка и выдвижное меню.',
              ],
            },
          ],
        },
      ],
    },
    experience: {
      title: 'Опыт работы',
      subtitle:
        'Практический опыт в веб-разработке, генеративных инструментах ИИ и сопровождении IT-систем.',
      items: [
        {
          role: 'AI и Front-end',
          organization: 'Freelancer',
          period: '2022 — настоящее время',
          responsibilities: [
            'Разработка интеллектуальных решений с использованием Fusion Brain для анализа данных',
            'Создание медиа-контента и визуализаций с помощью Gen-2, Runway и Pika',
            'Генерация иллюстраций и графики с помощью DALL·E и Stable Diffusion',
            'Подготовка текстов с помощью Rytr',
            'Улучшение существующего Front-end кода: HTML, CSS, JavaScript, React',
          ],
        },
        {
          role: 'STA IT Specialist — стажировка',
          organization: 'STA',
          period: '2024–2025',
          responsibilities: [
            'Поддержка и администрирование IT-инфраструктуры',
            'Обеспечение работы веб-приложений и внутренних систем',
            'Анализ и решение технических задач',
            'Взаимодействие с командой по разработке и внедрению IT-решений',
          ],
        },
        {
          role: 'Ассистент генерального директора',
          organization: 'NEOSTYLE ARCHITECTURAL GROUP',
          period: '2021–2023',
          responsibilities: [
            'Работа с Bitrix для управления задачами и контроля сроков',
            'Подготовка отчётов',
            'Взаимодействие с клиентами через социальные сети',
          ],
        },
      ],
    },
    background: {
      educationTitle: 'Образование',
      achievementsTitle: 'Достижения',
      education: [
        {
          institution: 'Cheksiz AI',
          program: 'Обучение',
          period: '2026',
        },
        {
          institution: 'OrleTECH',
          program: 'Образование AI-специалиста',
          period: '2024',
        },
        {
          institution: 'Кыргызская Ассоциация Разработчиков Программного Обеспечения (KSSDA)',
          program: 'Front-end разработчик',
          period: '2021–2022',
        },
        {
          institution: 'Бишкекский государственный университет им. К. Карасаева',
          program: 'Лингвист-переводчик',
          period: '2017–2021',
        },
      ],
      achievements: [
        {
          date: '2019',
          title: '2-е место в международной программе «Глобальный IT Challenge»',
          detail: 'Южная Корея',
        },
        {
          date: '2021',
          title: 'Участие в программе «Программист Айымдар 2» по Front-end разработке',
          detail: 'Получено благодарственное письмо за успешную реализацию идей',
        },
        {
          date: '12 и 14 ноября 2021 года',
          title: 'Участие в программе «Digital Skills Kyrgyzstan 2021»',
          detail: 'В качестве эксперта по веб-технологиям',
        },
      ],
    },
    contacts: {
      title: 'Есть задача или интересный проект? Давайте обсудим.',
      description:
        'Открыта к профессиональному общению, интересным задачам и предложениям о сотрудничестве. Напишите мне — буду рада обсудить, чем могу быть полезна.',
      channels: [
        {
          id: 'email',
          label: 'Email',
          value: 'aidananiazalieva27@gmail.com',
          href: 'mailto:aidananiazalieva27@gmail.com',
          external: false,
          ariaLabel: 'Написать на Email aidananiazalieva27@gmail.com',
        },
        {
          id: 'whatsapp',
          label: 'WhatsApp',
          value: '+996 555 270 399',
          href: 'https://wa.me/996555270399',
          external: true,
          ariaLabel: 'Открыть чат в WhatsApp по номеру +996 555 270 399',
        },
        {
          id: 'telegram',
          label: 'Telegram',
          value: '+996 555 270 399',
          href: 'https://t.me/+996555270399',
          external: true,
          ariaLabel: 'Написать в Telegram по номеру +996 555 270 399',
        },
        {
          id: 'phone',
          label: 'Телефон',
          value: '+996 555 270 399',
          href: 'tel:+996555270399',
          external: false,
          ariaLabel: 'Позвонить по номеру +996 555 270 399',
        },
        {
          id: 'linkedin',
          label: 'LinkedIn',
          value: 'linkedin.com/in/айдана-ниязалиева',
          href: 'https://linkedin.com/in/айдана-ниязалиева-3b705016a',
          external: true,
          ariaLabel: 'Открыть профиль LinkedIn в новой вкладке',
        },
        {
          id: 'github',
          label: 'GitHub',
          value: 'github.com/Aidana777',
          href: 'https://github.com/Aidana777',
          external: true,
          ariaLabel: 'Открыть профиль GitHub Aidana777 в новой вкладке',
        },
      ],
    },
    footer: {
      name: 'Айдана Ниязалиева',
      role: 'AI Specialist · Front-end Developer',
      tagline: 'Designed with curiosity. Built with technology.',
      copyright: '© 2026 Айдана Ниязалиева',
    },
    notFound: {
      code: '404',
      title: 'Страница не найдена',
      description:
        'Запрошенный адрес не существует. Вы можете перейти на главную страницу портфолио на русском или английском языке.',
      ruLinkLabel: 'Открыть русскую версию (/ru)',
      enLinkLabel: 'Открыть английскую версию (/en)',
    },
  },
  en: {
    meta: {
      title: 'Aidana Niyazalieva — AI Specialist & Front-end Developer',
      description:
        'Portfolio of Aidana Niyazalieva: Artificial Intelligence, Front-end Development, AI Skills, Document Analysis, and Digital Projects.',
    },
    header: {
      brand: 'AIDANA',
      nav: [
        { id: 'about', label: 'About' },
        { id: 'directions', label: 'Services' },
        { id: 'projects', label: 'Works' },
        { id: 'process', label: 'Process' },
        { id: 'training', label: 'Cheksiz AI' },
      ],
      contactCta: 'Contact',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
      langSwitchLabel: 'Switch language',
      backToTopLabel: 'Back to top',
    },
    hero: {
      name: 'Aidana Niyazalieva',
      role: 'AI Specialist · Front-end Developer',
      pillars: ['AI Specialist', 'Front-end Developer'],
      headline:
        'Creating digital solutions at the intersection of Artificial Intelligence and Front-end development',
      mission:
        'Combining Artificial Intelligence, web engineering, and a creative approach to turn ideas into practical digital solutions.',
      primaryCta: 'View Projects',
      resumeCta: 'Open RU Resume (PDF)',
      openResumeCta: 'Download RU PDF',
      contactCta: 'Contact Me',
      resumeNote: 'English resume PDF is in preparation; Russian PDF is ready.',
      sceneLabel:
        'Interactive 3D composition of volumetric glass spheres, glowing particles, and orbital rings',
      sceneFallbackCaption: 'AI Specialist · Front-end Developer',
    },
    about: {
      title: 'About Me',
      photoAlt: 'Aidana Niyazalieva — AI Specialist and Front-end Developer',
      paragraphs: [
        'My name is Aidana Niyazalieva. I am an AI Specialist and Front-end Developer. I enjoy finding practical ways to apply emerging technologies: analyzing information, working with artificial intelligence, creating visual content, and developing responsive web interfaces.',
        'I have hands-on experience with web technologies, digital tools, internal IT systems, and organizational workflows. I continuously learn, master new instruments, and apply my knowledge to real-world tasks.',
      ],
      highlightsTitle: 'Core Profile',
      highlights: [
        {
          label: 'Role',
          value: 'AI Specialist · Front-end Developer',
        },
        {
          label: 'Languages',
          value: 'Russian · English (Linguist & Translator)',
        },
        {
          label: 'Current Training',
          value: 'Cheksiz AI 2026',
        },
      ],
    },
    directions: {
      title: 'How I Can Help',
      subtitle:
        'Three practical service areas uniting artificial intelligence workflows, web interfaces, and visual content.',
      items: [
        {
          id: 'ai-tools',
          title: 'AI Skills Setup & Document Analysis',
          items: [
            'Framing structured prompts and building AI Skills (Department AI Brain) in Claude & ChatGPT',
            'Prompt evaluation and model comparison in Arena.ai plus Deep Research synthesis',
            'AI document audit: verifying consistency, spotting discrepancies, and drafting summaries',
          ],
        },
        {
          id: 'frontend',
          title: 'Front-end Development & Website Refinement',
          items: [
            'Building and refining web interfaces (HTML, CSS/SCSS, Tailwind, JS, React, Angular)',
            'Responsive layouts across Mobile, Tablet, and Desktop without visual clutter',
            'Integrating REST APIs and maintaining clean Git workflows',
          ],
        },
        {
          id: 'digital-content',
          title: 'AI Video & Visual Content Creation',
          items: [
            'Concept development, structure, and scriptwriting for short showcase videos',
            'Generating visual scenes, images, and speech (Google Flow, Kling AI, Nano Banana, ElevenLabs)',
            'Editing and assembling showcase reels with subtitles and voiceover (CapCut, Edits)',
          ],
        },
      ],
    },
    process: {
      title: 'My Work Process',
      subtitle:
        'A transparent four-step workflow from analyzing requirements to delivering a verified result.',
      steps: [
        {
          step: '01',
          title: 'Brief & Task Analysis',
          description:
            'Review the goal, audience, source documents, and technical constraints to clarify exact requirements without guesswork.',
        },
        {
          step: '02',
          title: 'Structure & Tool Selection',
          description:
            'Outline user flows for web UI, strict role instructions for an AI Skill, or a visual storyboard for a video reel.',
        },
        {
          step: '03',
          title: 'Build & Iteration',
          description:
            'Implement responsive Front-end code, test prompts against real inputs, or generate and refine visual scenes.',
        },
        {
          step: '04',
          title: 'Quality Review & Delivery',
          description:
            'Audit copy consistency, test responsiveness across 375px–1440px screens, and hand over a clear working solution.',
        },
      ],
    },
    skills: {
      title: 'Skills & Tools',
      subtitle:
        'Core technical stack and practical competencies without fabricated skill percentages.',
      groups: [
        {
          id: 'frontend',
          title: 'Front-end',
          items: [
            'HTML',
            'CSS / SCSS / Tailwind',
            'JavaScript',
            'React / Redux',
            'Angular',
            'Git',
            'RESTful API',
            'AJAX',
          ],
        },
        {
          id: 'ai',
          title: 'AI & Generative Tools',
          items: [
            'Claude / ChatGPT',
            'Arena.ai',
            'Google Flow (flow.google)',
            'Kling AI',
            'Nano Banana',
            'ElevenLabs',
            'CapCut',
            'Edits',
            'Runway · Pika · DALL·E · Stable Diffusion · Fusion Brain · Rytr',
          ],
        },
        {
          id: 'competencies',
          title: 'Core Competencies',
          items: [
            'AI Task Framing',
            'Working with AI Skills',
            'AI Document Audit',
            'Deep Research',
            'Report Preparation',
            'Critical Thinking',
            'Attention to Detail',
            'Communication',
            'Self-Organization',
          ],
        },
      ],
    },
    training: {
      title: 'What I Learned · Cheksiz AI 2026',
      subtitle:
        'Completed Cheksiz AI 2026 curriculum modules: from task framing and SKILL.MD to image generation, film language, video/audio, vibe coding, and final project.',
      outcomeHint: 'Open project',
      topics: [
        {
          index: '01',
          title: 'Framing Tasks for AI',
          detail: 'Prompts & goals',
        },
        {
          index: '02',
          title: 'AI Document Audit & Deep Research',
          detail: 'Analysis & reports',
        },
        {
          index: '03',
          title: 'Creating SKILL.MD & Department AI Brain',
          detail: 'Lesson 7 · AI Skills',
          linkedProjectId: 'custom-ai-skill',
        },
        {
          index: '04',
          title: 'AI by Profiles',
          detail: '4 lessons',
        },
        {
          index: '05',
          title: 'Image Generation',
          detail: '4 lessons',
        },
        {
          index: '06',
          title: 'Video & Audio for Content',
          detail: '8 lessons',
          linkedProjectId: 'custom-ai-video',
        },
        {
          index: '07',
          title: 'Film Language',
          detail: '5 lessons',
          linkedProjectId: 'custom-ai-video',
        },
        {
          index: '08',
          title: 'Ideas & Scriptwriting',
          detail: '4 lessons',
          linkedProjectId: 'custom-ai-video',
        },
        {
          index: '09',
          title: 'Vibe Coding',
          detail: '15 lessons',
          linkedProjectId: 'custom-website',
        },
        {
          index: '10',
          title: 'Specialization — Final Project',
          detail: '1 lesson',
        },
      ],
    },
    portfolio: {
      title: 'Portfolio',
      subtitle:
        'Four core projects with transparent problem statements, personal contributions, honest statuses, and verified tools.',
      featuredLabel: 'Portfolio Project',
      practiceLabel: 'Practical Work',
      viewDetailsLabel: 'Details',
      openSiteLabel: 'Open site',
      roleLabel: 'Role',
      problemLabel: 'Task',
      architectureLabel: 'Implementation',
      contributionLabel: 'Personal Contribution',
      constraintsLabel: 'Status & Scope',
      outcomeLabel: 'Result',
      toolsLabel: 'Technologies & Tools',
      statusLabel: 'Status',
      interactiveLabel: 'Showcase',
      closeModalLabel: 'Close project details',
      projects: [
        {
          id: 'cheksyz-jewelry',
          featured: true,
          title: 'Cheksiz Jewelry',
          category: 'Front-end / UI/UX / Technical Design',
          role: 'UI/UX Architecture · Front-end (Spec Stack)',
          status: 'Technical Specification + Live Storefront Demo',
          shortDescription:
            'Bilingual Light Premium Minimalism jewelry store concept: page architecture, catalog, filters, product card, and cart.',
          fullDescription:
            'Designed the concept for a bilingual jewelry e-commerce store in a Light Premium Minimalism aesthetic. The technical specification defines page structure, catalog, search, filters, sorting, product detail cards, cart, wishlist, responsiveness, and customer journey.',
          problem:
            'Design a bilingual catalog with multi-criteria filtering and a clear user flow without cluttering product presentation.',
          architecture:
            'Specification outlines an Angular, TypeScript, and SCSS stack with consistent RU/EN language switching and responsive 375px–1920px layouts.',
          contribution:
            'Page architecture, user journey design, catalog structure, product detail layout, and responsive UI specification.',
          constraints:
            'Live demo operates as a public storefront showcase without payment gateway integration; Angular/TypeScript/SCSS reflects the specification stack.',
          verifiableOutcome:
            'Complete store specification paired with a live interactive storefront preview.',
          tools: ['Angular (Spec)', 'TypeScript (Spec)', 'SCSS (Spec)', 'UI/UX'],
          demoUrl: 'https://aura-alpha-rose.vercel.app/',
          imageSrc: '/src/assets/images/project_cheksyz_jewelry_1796447963089.jpg',
          imageAlt: 'Minimalist jewelry showcase for Cheksiz Jewelry',
          specTabs: [
            {
              id: 'catalog',
              label: 'Catalog & Filters',
              summary: 'Intuitive jewelry discovery without visual noise.',
              highlights: [
                'Filtering by category, metal, collection, and price range.',
                'Sorting by popularity, newest arrivals, and price.',
                'Search by item title and SKU preserving active language.',
              ],
            },
            {
              id: 'product',
              label: 'Product Card & Wishlist',
              summary: 'Focusing on material craftsmanship and effortless sizing.',
              highlights: [
                'Macro gallery views, material composition, and ring size guide.',
                'One-click wishlist and shopping bag actions.',
                'Related pieces from the matching collection.',
              ],
            },
            {
              id: 'ux',
              label: 'Bilingual UX',
              summary: 'Consistent RU/EN language switching across every step.',
              highlights: [
                'Cart and wishlist preserved when toggling interface language.',
                'Responsive layout from 375px phones to wide desktops.',
              ],
            },
          ],
        },
        {
          id: 'custom-ai-skill',
          featured: true,
          title: 'Custom AI Skill',
          category: 'AI / Prompt Engineering / Workflow',
          role: 'AI Specialist · Prompt Architect',
          status: 'Practical Templates · Sample Scenarios',
          shortDescription:
            'Role definition, grounding rules, and structured workflow templates including the Department AI Brain scenario.',
          fullDescription:
            'Custom AI Skill for structured work with AI: defining role and task boundaries, following a step-by-step workflow, and delivering outputs matching explicit instructions.',
          problem:
            'Prevent inconsistent formatting and hallucinated internal policies during routine team queries.',
          architecture:
            'System instruction blueprints enforcing explicit roles, input grounding, and structured checklist outputs.',
          contribution:
            'Role design, grounding constraints, step-by-step skill rules, and testing across three sample scenarios.',
          constraints:
            'Interactive modal showcases sample scenarios (Department AI Brain, Spec Generator, Meeting Digest) with illustrative inputs without external API connections.',
          verifiableOutcome:
            'Three inspectable AI Skill examples with role rules, sample inputs, and structured outputs inside this modal.',
          tools: ['AI Skills', 'Department AI Brain', 'Prompt Engineering'],
          imageSrc: '/src/assets/images/project_ai_skill_1796447963883.jpg',
          imageAlt: 'Isometric diagram of an AI Skill structured processing workflow',
          skillExamples: [
            {
              id: 'dept-brain',
              label: '1 · Department AI Brain',
              roleInstruction:
                'Role: Internal Department Assistant. Rule: answer strictly from approved company guidelines citing clause numbers; state clearly if a rule is missing.',
              sampleInput:
                'New hire question: "How do I submit an urgent IT ticket and who approves it?" (sample scenario).',
              sampleOutput: [
                '1. Where to submit: create a Bitrix task tagged "IT-Urgent" (Policy, Sec. 2.1).',
                '2. Approval: your Department Lead confirms within 4 hours (Sec. 2.4).',
                '3. Without Bitrix access yet: use the on-duty IT support email channel.',
              ],
            },
            {
              id: 'brief-builder',
              label: '2 · Spec Structurer',
              roleInstruction:
                'Role: Systems Analyst. Rule: turn a raw client idea into website sections and clarifying questions without inventing features.',
              sampleInput:
                '"Need a site for a ceramics studio showing workshop schedule and WhatsApp booking" (sample prompt).',
              sampleOutput: [
                '1. Goal: showcase workshops and enable direct WhatsApp booking without friction.',
                '2. Structure: Hero → Schedule & Pricing → Gallery → Reviews → Booking CTA.',
                '3. Open Questions: do you need date filtering or live seat availability?',
              ],
            },
            {
              id: 'meeting-digest',
              label: '3 · Team Meeting Digest',
              roleInstruction:
                'Role: Project Assistant. Rule: extract only confirmed decisions, assigned actions with deadlines, and blockers.',
              sampleInput:
                '"Approved product card layout, Aidana updates grid by Friday, waiting on client photos" (sample note).',
              sampleOutput: [
                'Decision: product card layout approved.',
                'Action: update responsive grid (owner: Aidana, due: Friday).',
                'Blocker: awaiting final product photography from client.',
              ],
            },
          ],
        },
        {
          id: 'custom-ai-video',
          featured: true,
          title: 'Custom AI Video',
          category: 'AI Video / Digital Content',
          role: 'Scriptwriting · Scene Direction · Assembly',
          status: '~22s Showreel · Google Flow · Bilingual Voiceover',
          shortDescription:
            '12-scene showcase video built from concept, script, AI visual scenes, and synced RU/EN human voiceover.',
          fullDescription:
            'Practical AI video production workflow: concept development, bilingual scriptwriting, generating 12 visual scenes, and assembling the final showreel with synchronized RU/EN voiceover and captions.',
          problem:
            'Deliver a cohesive self-presentation reel whose audio track starts reliably across mobile, tablet, and desktop browsers.',
          architecture:
            'HTML5 Canvas player (12 scenes across 6 narrative beats) time-synced to pre-generated RU/EN WAV voiceover with chapter seeking.',
          contribution:
            'Showreel concept, bilingual script, 12-scene visual direction, and interactive player assembly.',
          constraints:
            'Static pre-generated WAV tracks work out of the box; dynamic chapter regeneration requires a server-side API key.',
          verifiableOutcome:
            'Playable interactive showreel inside this modal featuring scrubbing, captions, and RU/EN audio tracks.',
          tools: ['Google Flow'],
          imageSrc: '/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg',
          imageAlt: 'Aidana Niyazalieva — Custom AI Video showreel cover',
          videoScenes: [
            '/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg',
            '/src/assets/images/video_frame_creative_desk_1796449033338.jpg',
            '/src/assets/images/reel_scene_research_data_1796450898867.jpg',
            '/src/assets/images/course_audit_research_cover_1796449528403.jpg',
            '/src/assets/images/reel_scene_doc_audit_1796450900173.jpg',
            '/src/assets/images/photo_doc_audit_real_1796448366034.jpg',
            '/src/assets/images/reel_scene_ai_brain_1796450899855.jpg',
            '/src/assets/images/course_ai_skills_cover_1796449527157.jpg',
            '/src/assets/images/reel_scene_frontend_motion_1796450901652.jpg',
            '/src/assets/images/photo_frontend_workspace_1796448367491.jpg',
            '/src/assets/images/reel_scene_global_finale_1796450900673.jpg',
            '/src/assets/images/video_frame_korea_stage_1796449032927.jpg',
          ],
        },
        {
          id: 'custom-website',
          featured: true,
          title: 'Custom Website',
          category: 'Front-end / Web Development',
          role: 'Front-end Developer · UI/UX Design',
          status: 'Live Learning Project + 3-Screen Showcase',
          shortDescription:
            'Educational courses platform featuring clear site structure, goal matching, and responsive desktop/tablet/mobile UI.',
          fullDescription:
            'Custom web project with a well-structured architecture, dark visual system, and responsive interface across desktop, tablet, and mobile viewports.',
          problem:
            'Present AI and Front-end courses clearly across 375px–1280px viewports without overwhelming the user.',
          architecture:
            'Modular React + TypeScript + Tailwind CSS components featuring keyword search, category filtering, module tracking, and live viewport switching.',
          contribution:
            'Information architecture, UI design, responsive layout implementation, and interactive study-plan builder.',
          constraints:
            'Independent educational web project (distinct from this portfolio website); embedded form uses local validation without backend storage.',
          verifiableOutcome:
            'Live deployed website at lime-course-compass.lovable.app plus an interactive 3-breakpoint preview inside this modal.',
          tools: ['React', 'TypeScript', 'Tailwind CSS', 'Adaptive UI'],
          demoUrl: 'https://lime-course-compass.lovable.app/',
          imageSrc: '/src/assets/images/course_frontend_cover_1796449527875.jpg',
          imageAlt: 'Synchronized responsive course website across desktop, tablet, and mobile devices',
          websitePreview: true,
          workBreakdown: [
            {
              step: '01',
              title: 'Structure & User Journey',
              detail:
                'Designed a clear progression from selecting a learning goal and searching courses to assembling a study plan.',
            },
            {
              step: '02',
              title: 'Visual System & Layout',
              detail:
                'High-contrast dark aesthetic with clear card hierarchy and balanced typography.',
            },
            {
              step: '03',
              title: 'Interactive Filtering & Modules',
              detail:
                'Goal matching, category filters, and interactive module completion progress tracking.',
            },
            {
              step: '04',
              title: 'Desktop · Tablet · Mobile Adaptation',
              detail:
                'Verified layouts at 1280px, 768px, and 375px with accessible touch targets and drawer menu.',
            },
          ],
          specTabs: [
            {
              id: 'architecture',
              label: 'Site Structure',
              summary: 'Flow from landing hero to a personalized study track.',
              highlights: [
                'Adaptive top navigation with live saved-course counter and mobile drawer.',
                'Hero section with interactive learner goal matching.',
                'Hands-on course catalog with instant filtering and search.',
              ],
            },
            {
              id: 'responsive',
              label: 'Desktop · Tablet · Mobile',
              summary: 'Tested layouts for 1280px desktops, 768px tablets, and 375px phones.',
              highlights: [
                'Desktop (1280px): 2-column study planner and full horizontal navigation.',
                'Tablet (768px): balanced 2-column course grid with zero wrapping.',
                'Mobile (375px): single-column flow with collapsible menu drawer.',
              ],
            },
          ],
        },
      ],
    },
    experience: {
      title: 'Work Experience',
      subtitle:
        'Hands-on practice across web interfaces, generative AI tools, and IT systems support.',
      items: [
        {
          role: 'AI & Front-end',
          organization: 'Freelancer',
          period: '2022 — Present',
          responsibilities: [
            'Developing intelligent solutions using Fusion Brain for data analysis',
            'Creating media content and visualizations with Gen-2, Runway, and Pika',
            'Generating illustrations and graphics using DALL·E and Stable Diffusion',
            'Drafting and preparing copy with Rytr',
            'Improving existing Front-end codebases: HTML, CSS, JavaScript, React',
          ],
        },
        {
          role: 'STA IT Specialist — Internship',
          organization: 'STA',
          period: '2024–2025',
          responsibilities: [
            'Supporting and administering IT infrastructure',
            'Maintaining web applications and internal systems',
            'Analyzing and resolving technical issues',
            'Collaborating with the team on developing and deploying IT solutions',
          ],
        },
        {
          role: 'Executive Assistant to CEO',
          organization: 'NEOSTYLE ARCHITECTURAL GROUP',
          period: '2021–2023',
          responsibilities: [
            'Working with Bitrix for task management and deadline tracking',
            'Preparing reports',
            'Communicating with clients via social media',
          ],
        },
      ],
    },
    background: {
      educationTitle: 'Education',
      achievementsTitle: 'Achievements',
      education: [
        {
          institution: 'Cheksiz AI',
          program: 'Practical AI Training',
          period: '2026',
        },
        {
          institution: 'OrleTECH',
          program: 'AI Specialist Program',
          period: '2024',
        },
        {
          institution: 'Kyrgyz Software and Services Developers Association (KSSDA)',
          program: 'Front-end Developer',
          period: '2021–2022',
        },
        {
          institution: 'K. Karasaev Bishkek State University',
          program: 'Linguist & Translator',
          period: '2017–2021',
        },
      ],
      achievements: [
        {
          date: '2019',
          title: '2nd Place — International "Global IT Challenge" Program',
          detail: 'South Korea',
        },
        {
          date: '2021',
          title: 'Participation in "Programmer Ayymdar 2" Front-end Development Program',
          detail: 'Awarded a Letter of Appreciation for successful idea implementation',
        },
        {
          date: 'Nov 12 & 14, 2021',
          title: '"Digital Skills Kyrgyzstan 2021" Program',
          detail: 'Participated as a Web Technologies Expert',
        },
      ],
    },
    contacts: {
      title: 'Have a task or an interesting project? Let’s discuss.',
      description:
        'Open to professional conversations, challenging tasks, and collaboration opportunities. Reach out — I would be glad to discuss how I can help.',
      channels: [
        {
          id: 'email',
          label: 'Email',
          value: 'aidananiazalieva27@gmail.com',
          href: 'mailto:aidananiazalieva27@gmail.com',
          external: false,
          ariaLabel: 'Send email to aidananiazalieva27@gmail.com',
        },
        {
          id: 'whatsapp',
          label: 'WhatsApp',
          value: '+996 555 270 399',
          href: 'https://wa.me/996555270399',
          external: true,
          ariaLabel: 'Open WhatsApp chat with +996 555 270 399',
        },
        {
          id: 'telegram',
          label: 'Telegram',
          value: '+996 555 270 399',
          href: 'https://t.me/+996555270399',
          external: true,
          ariaLabel: 'Message on Telegram at +996 555 270 399',
        },
        {
          id: 'phone',
          label: 'Phone',
          value: '+996 555 270 399',
          href: 'tel:+996555270399',
          external: false,
          ariaLabel: 'Call +996 555 270 399',
        },
        {
          id: 'linkedin',
          label: 'LinkedIn',
          value: 'linkedin.com/in/айдана-ниязалиева',
          href: 'https://linkedin.com/in/айдана-ниязалиева-3b705016a',
          external: true,
          ariaLabel: 'Open LinkedIn profile in a new tab',
        },
        {
          id: 'github',
          label: 'GitHub',
          value: 'github.com/Aidana777',
          href: 'https://github.com/Aidana777',
          external: true,
          ariaLabel: 'Open GitHub profile Aidana777 in a new tab',
        },
      ],
    },
    footer: {
      name: 'Aidana Niyazalieva',
      role: 'AI Specialist · Front-end Developer',
      tagline: 'Designed with curiosity. Built with technology.',
      copyright: '© 2026 Aidana Niyazalieva',
    },
    notFound: {
      code: '404',
      title: 'Page Not Found',
      description:
        'The requested route does not exist. Open Aidana Niyazalieva’s portfolio in Russian or English below.',
      ruLinkLabel: 'Open Russian version (/ru)',
      enLinkLabel: 'Open English version (/en)',
    },
  },
};
