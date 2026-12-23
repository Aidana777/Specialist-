export type Language = 'ru' | 'en';

export type ProjectId =
  | 'cheksiz-jewelry'
  | 'custom-ai-skill'
  | 'custom-ai-video'
  | 'custom-website'
  | 'custom-ai-image';

export interface NavItem {
  id: string;
  label: string;
}

export interface DirectionItem {
  id: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface TrainingTopic {
  index: string;
  title: string;
  linkedProjectId?: ProjectId;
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

export interface ProjectBrief {
  task: string;
  tool: string;
  result: string;
}

export interface PortfolioProject {
  id: ProjectId;
  featured?: boolean;
  title: string;
  category: string;
  role: string;
  status: string;
  brief: ProjectBrief;
  shortDescription: string;
  processNote: string;
  fullDescription: string;
  problem: string;
  architecture: string;
  contribution: string;
  constraints: string;
  verifiableOutcome: string;
  tools: string[];
  imageSrc: string;
  imageAlt: string;
  videoScenes?: string[];
  websitePreview?: boolean;
  workBreakdown?: { step: string; title: string; detail: string }[];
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
    promptText: string;
    skipLabel: string;
    headline: string;
    primaryCta: string;
    contactCta: string;
    sceneFallbackCaption: string;
  };
  portfolio: {
    title: string;
    subtitle: string;
    taskLabel: string;
    toolLabel: string;
    resultLabel: string;
    openCaseLabel: string;
    playVideoLabel: string;
    closeVideoLabel: string;
    closePlanetLabel: string;
    orbitHintLabel: string;
    tapHintLabel: string;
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
  training: {
    title: string;
    subtitle: string;
    outcomeHint: string;
    topics: TrainingTopic[];
  };
  about: {
    title: string;
    photoAlt: string;
    statement: string;
  };
  directions: {
    title: string;
    items: DirectionItem[];
  };
  process: {
    title: string;
    steps: ProcessStep[];
  };
  moreAbout: {
    toggleLabel: string;
    collapseLabel: string;
    resumeTitle: string;
    resumeDownloadLabel: string;
    resumeOpenLabel: string;
    resumeNote?: string;
  };
  skills: {
    title: string;
    groups: SkillGroup[];
  };
  experience: {
    title: string;
    items: ExperienceItem[];
  };
  background: {
    educationTitle: string;
    achievementsTitle: string;
    education: EducationItem[];
    achievements: AchievementItem[];
  };
  contacts: {
    finaleWord: string;
    title: string;
    telegramCta: string;
    description: string;
    channels: ContactChannel[];
  };
  footer: {
    name: string;
    role: string;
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
      title: 'Айдана Ниязалиева — Вселенная Айданы',
      description:
        'Оживляю идеи с помощью ИИ. Портфолио Айданы Ниязалиевой: сайты, AI Skills, картинки, сценарии и AI-видео.',
    },
    header: {
      brand: 'AIDANA',
      nav: [
        { id: 'projects', label: 'Работы' },
        { id: 'training', label: 'Обучение' },
        { id: 'about', label: 'Обо мне' },
        { id: 'directions', label: 'Услуги' },
        { id: 'process', label: 'Процесс' },
      ],
      contactCta: 'Связаться',
      menuOpenLabel: 'Открыть меню',
      menuCloseLabel: 'Закрыть меню',
      langSwitchLabel: 'Язык сайта',
      backToTopLabel: 'Наверх',
    },
    hero: {
      name: 'Айдана Ниязалиева',
      role: 'AI Specialist · Front-end Developer',
      pillars: ['AI Specialist', 'Front-end Developer'],
      promptText: 'Открой вселенную Айданы',
      skipLabel: 'Пропустить',
      headline: 'Оживляю идеи с помощью ИИ',
      primaryCta: 'Мои работы',
      contactCta: 'Связаться',
      sceneFallbackCaption: 'AI · Front-end',
    },
    portfolio: {
      title: 'Работы',
      subtitle: 'Задача → Инструмент → Результат.',
      taskLabel: 'Задача',
      toolLabel: 'Инструмент',
      resultLabel: 'Результат',
      openCaseLabel: 'Подробнее',
      playVideoLabel: 'Смотреть ролик',
      closeVideoLabel: 'Закрыть плеер',
      closePlanetLabel: 'Закрыть карточку проекта',
      orbitHintLabel: 'Нажмите на планету, чтобы приблизить проект',
      tapHintLabel: 'Нажмите',
      viewDetailsLabel: 'Открыть',
      openSiteLabel: 'Открыть сайт',
      roleLabel: 'Роль',
      problemLabel: 'Задача',
      architectureLabel: 'Реализация',
      contributionLabel: 'Личный вклад',
      constraintsLabel: 'Статус и границы',
      outcomeLabel: 'Результат',
      toolsLabel: 'Инструменты',
      statusLabel: 'Статус',
      interactiveLabel: 'Демонстрация',
      closeModalLabel: 'Закрыть окно проекта',
      projects: [
        {
          id: 'cheksiz-jewelry',
          featured: true,
          title: 'Cheksiz Jewelry',
          category: 'UI/UX · Front-end',
          role: 'UI/UX-проектирование · Front-end (ТЗ)',
          status: 'ТЗ + демо-витрина',
          brief: {
            task: 'Двуязычный магазин украшений с фильтрами.',
            tool: 'UI/UX, ТЗ (Angular, TypeScript, SCSS).',
            result: 'Готовое ТЗ и живая демо-витрина.',
          },
          shortDescription:
            'Двуязычный магазин украшений с каталогом и фильтрами. Подготовила ТЗ и живую демо-витрину.',
          processNote:
            'Использовала UI/UX-проектирование и ТЗ под Angular, TypeScript и SCSS. Сложность была в том, чтобы уместить фильтры и сохранить корзину при смене языка на маленьком экране. Решила её единой логикой RU/EN, продуманной структурой каталога и адаптивной сеткой от 375px до 1920px.',
          fullDescription:
            'Концепция двуязычного интернет-магазина украшений в стиле Light Premium Minimalism: каталог, фильтры, карточка товара, корзина и избранное.',
          problem:
            'Продумать структуру каталога с фильтрами и удобный пользовательский путь на RU и EN.',
          architecture:
            'В ТЗ заложен стек Angular, TypeScript и SCSS, единое переключение языков и адаптивная сетка от 375px до 1920px.',
          contribution:
            'Архитектура страниц, пользовательский путь, структура каталога и требования к адаптивности.',
          constraints:
            'Публичное демо работает как витрина без платёжного шлюза; стек Angular/TypeScript/SCSS описан в ТЗ.',
          verifiableOutcome: 'Готовое ТЗ и живая демо-витрина по ссылке.',
          tools: ['Angular (ТЗ)', 'TypeScript (ТЗ)', 'UI/UX'],
          demoUrl: 'https://aura-alpha-rose.vercel.app/',
          imageSrc: '/assets/aistudio/image_5dcb6269.png',
          imageAlt: 'Скриншот сайта ювелирного магазина AURA — свет цельного золота и каталог украшений',
          specTabs: [
            {
              id: 'catalog',
              label: 'Каталог и фильтры',
              summary: 'Подбор украшений без визуального перегруза.',
              highlights: [
                'Фильтры по категории, металлу, коллекции и цене.',
                'Сортировка по популярности, новизне и стоимости.',
                'Поиск по названию и артикулу на выбранном языке.',
              ],
            },
            {
              id: 'product',
              label: 'Карточка и избранное',
              summary: 'Фокус на деталях изделия и выборе размера.',
              highlights: [
                'Крупные фото, состав материалов и подсказка по размеру.',
                'Добавление в избранное и корзину в один клик.',
                'Сопутствующие изделия из той же коллекции.',
              ],
            },
            {
              id: 'ux',
              label: 'Двуязычный UX',
              summary: 'Единая логика RU/EN на всех экранах.',
              highlights: [
                'Сохранение корзины и избранного при смене языка.',
                'Адаптивная сетка от 375px до широких мониторов.',
              ],
            },
          ],
        },
        {
          id: 'custom-ai-skill',
          featured: true,
          title: 'Собственный AI Skill',
          category: 'AI Skills · Промпты',
          role: 'AI-специалист · Prompt Architect',
          status: 'Три рабочих сценария',
          brief: {
            task: 'Предсказуемые ответы команды по регламенту.',
            tool: 'Claude и ChatGPT (SKILL.MD).',
            result: 'Три готовых рабочих сценария.',
          },
          shortDescription:
            'Ассистент для точных ответов по регламенту. Настроила роль и правила в Claude и ChatGPT.',
          processNote:
            'Использовала Claude и ChatGPT с шаблонами SKILL.MD. Сложность заключалась в том, что на типовых запросах ИИ отвечал в разном формате и додумывал лишнее. Решила её жёсткой ролью, правилами проверки по входным данным и фиксированным пошаговым выводом.',
          fullDescription:
            'Набор системных инструкций для предсказуемой работы с ИИ: заданная роль, строгие ограничения и фиксированный формат ответа.',
          problem:
            'Убрать разброс формата и домыслы ИИ при типовых запросах команды.',
          architecture:
            'Шаблоны SKILL.MD со строгой ролью, проверкой по входным данным и пошаговым выводом.',
          contribution:
            'Проектирование роли, правил, ограничений и тестирование на трёх сценариях.',
          constraints:
            'Показаны учебные сценарии на тестовых данных без подключения внешнего API.',
          verifiableOutcome:
            'Три интерактивных примера скиллов с входным запросом и готовым выводом.',
          tools: ['Claude', 'ChatGPT', 'AI Skills'],
          imageSrc: '/src/assets/images/project_ai_skill_1796447963883.jpg',
          imageAlt: 'Схема узлов обработки запросов в собственном AI Skill',
          skillExamples: [
            {
              id: 'dept-brain',
              label: '1 · Мозг ИИ отдела',
              roleInstruction:
                'Роль: внутренний ассистент отдела. Отвечать строго по регламентам с номером пункта; если правила нет — прямо сообщить об этом.',
              sampleInput:
                '«Как оформить срочную заявку в IT-отдел и кто её подтверждает?»',
              sampleOutput: [
                '1. Задача в Bitrix с тегом «IT-Urgent» (Регламент, п. 2.1).',
                '2. Руководитель отдела подтверждает заявку за 4 часа (п. 2.4).',
                '3. Если доступа нет — пишите на почту дежурного IT-специалиста.',
              ],
            },
            {
              id: 'brief-builder',
              label: '2 · Структура ТЗ',
              roleInstruction:
                'Роль: системный аналитик. Превратить идею клиента в разделы сайта и уточняющие вопросы.',
              sampleInput:
                '«Нужен сайт для студии керамики с расписанием и записью в WhatsApp».',
              sampleOutput: [
                '1. Цель: показать мастер-классы и упростить запись в мессенджер.',
                '2. Блоки: первый экран → расписание и цены → галерея → отзывы → запись.',
                '3. Вопрос: нужны ли фильтры по датам и число свободных мест?',
              ],
            },
            {
              id: 'meeting-digest',
              label: '3 · Выжимка встреч',
              roleInstruction:
                'Роль: ассистент проекта. Извлечь только решения, задачи со сроками и блокеры.',
              sampleInput:
                '«Макет карточки утвердили, Айдана обновит сетку к пятнице, по фото ждём клиента».',
              sampleOutput: [
                'Решение: утверждена структура карточки товара.',
                'Задача: обновить адаптивную сетку (Айдана, до пятницы).',
                'Блокер: ждём финальные фотографии от заказчика.',
              ],
            },
          ],
        },
        {
          id: 'custom-ai-video',
          featured: true,
          title: 'Собственный AI-ролик',
          category: 'AI-видео · Озвучка',
          role: 'Сценарий · Сцены · Сборка',
          status: '22 сек · RU / EN',
          brief: {
            task: 'Видеовизитка на 22 секунды.',
            tool: 'Google Flow, Instagram Edits и озвучка RU/EN.',
            result: 'Ролик запускается прямо в карточке.',
          },
          shortDescription:
            'Видеовизитка на 22 секунды. Сцены создала в Google Flow, склеила в Instagram Edits и добавила озвучку.',
          processNote:
            'Использовала Google Flow, ElevenLabs, CapCut и Instagram Edits для склейки сцен. Сложность была в том, чтобы плавно соединить 12 сцен, субтитры и двуязычную озвучку на телефоне и компьютере. Решила это монтажом в Instagram Edits и разбивкой ролика на 6 глав с привязкой к готовой WAV-дорожке RU/EN.',
          fullDescription:
            'Короткая видеовизитка из 12 сцен: идея, сценарий, генерация кадров в Google Flow, склейка видео в Instagram Edits и синхронизированная озвучка на русском и английском.',
          problem:
            'Показать свой профиль в динамичном ролике со стабильным звуком на телефоне, планшете и ПК.',
          architecture:
            'Плеер на 12 сцен (6 глав) с синхронизированной WAV-озвучкой RU/EN и субтитрами.',
          contribution:
            'Идея, двуязычный сценарий, подбор 12 сцен, склейка в Instagram Edits и сборка интерактивного ролика.',
          constraints:
            'Воспроизводится готовая статическая озвучка; перегенерация глав требует серверного ключа.',
          verifiableOutcome:
            'Рабочий плеер прямо в карточке и в этом окне с субтитрами и звуком RU/EN.',
          tools: ['Google Flow', 'Instagram Edits', 'ElevenLabs', 'CapCut'],
          imageSrc: '/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg',
          imageAlt: 'Айдана Ниязалиева — обложка AI-ролика',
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
          title: 'Собственный сайт · Cheksiz AI',
          category: 'Front-end · Вайбкодинг',
          role: 'Front-end разработчик · UI/UX',
          status: 'Живой сайт + превью 3 экранов',
          brief: {
            task: 'Учебный сайт с каталогом курсов.',
            tool: 'Вайбкодинг, React и Tailwind CSS.',
            result: 'Живой адаптивный сайт для телефона и ПК.',
          },
          shortDescription:
            'Учебный сайт с каталогом курсов. Собрала с помощью вайбкодинга и React.',
          processNote:
            'Использовала вайбкодинг, React, TypeScript и Tailwind CSS. Сложность была в удобном подборе курса и ровной сетке от телефона до широкого монитора. Решила её фильтрами по темам, трекером модулей и проверкой макетов на экранах 375px, 768px и 1280px.',
          fullDescription:
            'Образовательная веб-платформа курсов по программированию, аналитике и AI. Доступен живой сайт и интерактивный просмотр Desktop / Tablet / Mobile.',
          problem:
            'Сделать понятный выбор курса и адаптивную вёрстку от 375px до 1280px.',
          architecture:
            'React, TypeScript и Tailwind CSS: поиск, фильтры, трекер модулей и переключение размеров экрана.',
          contribution:
            'Структура страниц, визуальный стиль, адаптивная вёрстка и интерактивный план обучения.',
          constraints:
            'Отдельный учебный проект; форма во встроенном превью работает локально без backend.',
          verifiableOutcome:
            'Опубликованный сайт lime-course-compass.lovable.app и превью трёх экранов.',
          tools: ['Вайбкодинг', 'React', 'Tailwind CSS'],
          demoUrl: 'https://lime-course-compass.lovable.app/',
          imageSrc: '/src/assets/images/cheksiz_website_preview_1798020847371.jpg',
          imageAlt: 'Скриншот сайта Cheksiz AI — курсы по программированию, аналитике и AI',
          websitePreview: true,
          workBreakdown: [
            {
              step: '01',
              title: 'Структура и путь пользователя',
              detail: 'От выбора цели обучения и поиска курса до личного плана.',
            },
            {
              step: '02',
              title: 'Визуальная система',
              detail: 'Контрастная палитра, чёткая иерархия карточек и типографика.',
            },
            {
              step: '03',
              title: 'Фильтры и модули',
              detail: 'Выбор цели, фильтрация по темам и отметка пройденных шагов.',
            },
            {
              step: '04',
              title: 'Адаптация 375px–1280px',
              detail: 'Проверка макетов на телефоне, планшете и десктопе.',
            },
          ],
          specTabs: [
            {
              id: 'architecture',
              label: 'Структура',
              summary: 'Путь от первого экрана до личного плана обучения.',
              highlights: [
                'Адаптивная шапка и мобильное меню.',
                'Подбор направления по цели обучения.',
                'Каталог курсов с поиском и фильтрами.',
              ],
            },
            {
              id: 'responsive',
              label: 'Desktop · Tablet · Mobile',
              summary: 'Проверка на экранах 1280px, 768px и 375px.',
              highlights: [
                'Desktop (1280px): две колонки и полное меню.',
                'Tablet (768px): ровная сетка без переноса кнопок.',
                'Mobile (375px): одна колонка и выдвижное меню.',
              ],
            },
          ],
        },
        {
          id: 'custom-ai-image',
          featured: true,
          title: 'Собственная AI-картинка',
          category: 'AI-арт · Промпты',
          role: 'AI-специалист · Prompt Architect',
          status: 'Концепт-арт · 4:3',
          brief: {
            task: 'Атмосферный арт со сферой и горами.',
            tool: 'Claude / ChatGPT.',
            result: 'Готовая иллюстрация 4:3 без текста и артефактов.',
          },
          shortDescription:
            'Атмосферная иллюстрация со сферой и горным озером. Сценарий и визуал собрала с помощью ИИ.',
          processNote:
            'Использовала Claude / ChatGPT для проработки задачи и генеративный ИИ для создания кадра. Сложность была в том, чтобы получить чистую картинку 4:3 в космической палитре без рамок, водяных знаков и случайного текста. Решила её точными ограничениями по свету и композиции, сравнением вариантов и отбором финального изображения.',
          fullDescription:
            'Демонстрационная AI-иллюстрация в космической эстетике сайта: прозрачная сфера с горным озером Кыргызстана и северным сиянием над тёмной водой. Отработаны композиция, свет, цветовая палитра и чистота деталей без лишнего текста.',
          problem:
            'Создать выразительную иллюстрацию в единой фиолетово-голубой палитре без рамок, водяных знаков и случайного текста.',
          architecture:
            'Формулировка задачи (объект, свет, палитра, ракурс, ограничения), генерация вариантов и отбор финального кадра 4:3.',
          contribution:
            'Идея, настройка света и палитры, проверка деталей и отбор итогового изображения.',
          constraints:
            'Показана как иллюстрация-пример AI-генерации для портфолио.',
          verifiableOutcome:
            'Чистое изображение 4:3 без артефактов, встроенное прямо в карточку и окно проекта.',
          tools: ['Claude / ChatGPT'],
          imageSrc: '/src/assets/images/ai_image_showcase_1798023080827.jpg',
          imageAlt:
            'AI-иллюстрация: прозрачная сфера с горным озером Кыргызстана и северным сиянием над ночной водой',
          workBreakdown: [
            {
              step: '01',
              title: 'Идея и композиция',
              detail: 'Прозрачная сфера над зеркальной водой с горным пейзажем внутри.',
            },
            {
              step: '02',
              title: 'Описание и свет',
              detail: 'Точный запрос в Claude / ChatGPT: сумерки, фиолетово-голубое сияние и отражение.',
            },
            {
              step: '03',
              title: 'Генерация и сравнение',
              detail: 'Создание визуальных вариантов с помощью ИИ.',
            },
            {
              step: '04',
              title: 'Контроль качества',
              detail: 'Отбор кадра 4:3 без искажений, водяных знаков и лишнего текста.',
            },
          ],
        },
      ],
    },
    training: {
      title: 'Чему научилась',
      subtitle: 'Cheksiz AI 2026',
      outcomeHint: 'Открыть проект',
      topics: [
        { index: '01', title: 'Промпты' },
        { index: '02', title: 'Анализ документов' },
        { index: '03', title: 'AI Skills', linkedProjectId: 'custom-ai-skill' },
        { index: '04', title: 'Картинки, видео и сценарии', linkedProjectId: 'custom-ai-video' },
        { index: '05', title: 'Вайбкодинг', linkedProjectId: 'custom-website' },
      ],
    },
    about: {
      title: 'Обо мне',
      photoAlt: 'Айдана Ниязалиева — AI Specialist и Front-end Developer',
      statement:
        'AI-специалист, Front-end разработчик и лингвист-переводчик. Учусь применять ИИ в реальных задачах.',
    },
    directions: {
      title: 'Услуги',
      items: [
        {
          id: 'ai-tools',
          title: 'ИИ-помощник',
          description: 'ИИ-помощник под ваши задачи.',
        },
        {
          id: 'frontend',
          title: 'Сайт',
          description: 'Сайт для телефона и компьютера.',
        },
        {
          id: 'digital-content',
          title: 'Видео',
          description: 'Короткий ролик с озвучкой.',
        },
        {
          id: 'images-scripts',
          title: 'Картинки и сценарии',
          description: 'Создаю изображения и сценарии с помощью ИИ.',
        },
      ],
    },
    process: {
      title: 'Как работаю',
      steps: [
        { step: '01', title: 'Обсуждаем' },
        { step: '02', title: 'Вариант' },
        { step: '03', title: 'Правки' },
        { step: '04', title: 'Результат' },
      ],
    },
    moreAbout: {
      toggleLabel: 'Опыт, навыки и образование',
      collapseLabel: 'Скрыть опыт, навыки и образование',
      resumeTitle: 'Резюме',
      resumeDownloadLabel: 'Скачать PDF',
      resumeOpenLabel: 'Открыть PDF',
    },
    skills: {
      title: 'Навыки и инструменты',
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
          title: 'AI-инструменты',
          items: [
            'Claude / ChatGPT',
            'Arena.ai',
            'Google Flow (flow.google)',
            'Kling AI',
            'Nano Banana',
            'ElevenLabs',
            'CapCut · Instagram Edits',
            'Runway · Pika · DALL·E · Stable Diffusion · Fusion Brain · Rytr',
          ],
        },
        {
          id: 'competencies',
          title: 'Компетенции',
          items: [
            'Постановка задач ИИ',
            'AI Skills',
            'Создание картинок с помощью ИИ',
            'Создание сценариев с помощью ИИ',
            'AI-аудит документов',
            'Deep Research',
            'Подготовка отчётов',
            'Критическое мышление',
            'Внимание к деталям',
            'Коммуникация и самоорганизация',
          ],
        },
      ],
    },
    experience: {
      title: 'Опыт работы',
      items: [
        {
          role: 'AI и Front-end',
          organization: 'Freelancer',
          period: '2022 — настоящее время',
          responsibilities: [
            'Использование Fusion Brain для генерации изображений',
            'Создание медиаконтента и визуализаций в Gen-2, Runway и Pika',
            'Генерация иллюстраций и графики в DALL·E и Stable Diffusion',
            'Подготовка текстов в Rytr',
            'Доработка Front-end кода: HTML, CSS, JavaScript, React',
          ],
        },
        {
          role: 'STA IT Specialist — стажировка',
          organization: 'STA',
          period: '2024–2025',
          responsibilities: [
            'Поддержка и администрирование IT-инфраструктуры',
            'Сопровождение веб-приложений и внутренних систем',
            'Анализ и решение технических задач',
            'Совместная работа с командой по внедрению IT-решений',
          ],
        },
        {
          role: 'Ассистент генерального директора',
          organization: 'NEOSTYLE ARCHITECTURAL GROUP',
          period: '2021–2023',
          responsibilities: [
            'Управление задачами и сроками в Bitrix',
            'Подготовка отчётов',
            'Общение с клиентами в социальных сетях',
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
          program: 'Практическое обучение AI',
          period: '2026',
        },
        {
          institution: 'OrleTECH',
          program: 'Образование AI-специалиста',
          period: '2024',
        },
        {
          institution: 'Кыргызская ассоциация разработчиков программного обеспечения (KSSDA)',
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
          title: '2-е место в программе «Глобальный IT Challenge»',
          detail: 'Южная Корея',
        },
        {
          date: '2021',
          title: 'Программа «Программист Айымдар 2» по Front-end разработке',
          detail: 'Благодарственное письмо за реализацию идей',
        },
        {
          date: '12 и 14 ноября 2021',
          title: '«Digital Skills Kyrgyzstan 2021»',
          detail: 'Эксперт по веб-технологиям',
        },
      ],
    },
    contacts: {
      finaleWord: 'Привет!',
      title: 'Запустим вашу идею?',
      telegramCta: 'Написать в Telegram',
      description: 'Или выберите удобный способ связи.',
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
          ariaLabel: 'Открыть чат в WhatsApp +996 555 270 399',
        },
        {
          id: 'telegram',
          label: 'Telegram',
          value: '+996 555 270 399',
          href: 'https://t.me/+996555270399',
          external: true,
          ariaLabel: 'Написать в Telegram +996 555 270 399',
        },
        {
          id: 'phone',
          label: 'Телефон',
          value: '+996 555 270 399',
          href: 'tel:+996555270399',
          external: false,
          ariaLabel: 'Позвонить +996 555 270 399',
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
      copyright: '© 2026 Айдана Ниязалиева',
    },
    notFound: {
      code: '404',
      title: 'Страница не найдена',
      description: 'Перейдите на главную страницу портфолио.',
      ruLinkLabel: 'Русская версия (/ru)',
      enLinkLabel: 'English (/en)',
    },
  },
  en: {
    meta: {
      title: "Aidana Niyazalieva — Aidana's Universe",
      description:
        "Bringing ideas to life with AI. Portfolio of Aidana Niyazalieva: websites, AI Skills, images, scripts, and AI video.",
    },
    header: {
      brand: 'AIDANA',
      nav: [
        { id: 'projects', label: 'Works' },
        { id: 'training', label: 'Learned' },
        { id: 'about', label: 'About' },
        { id: 'directions', label: 'Services' },
        { id: 'process', label: 'Process' },
      ],
      contactCta: 'Contact',
      menuOpenLabel: 'Open menu',
      menuCloseLabel: 'Close menu',
      langSwitchLabel: 'Switch language',
      backToTopLabel: 'Back to top',
    },
    hero: {
      name: 'Aidana Niyazalieva',
      role: 'AI Specialist · Front-end Developer',
      pillars: ['AI Specialist', 'Front-end Developer'],
      promptText: "Open Aidana's universe",
      skipLabel: 'Skip',
      headline: 'Bringing ideas to life with AI',
      primaryCta: 'My Works',
      contactCta: 'Contact',
      sceneFallbackCaption: 'AI · Front-end',
    },
    portfolio: {
      title: 'Works',
      subtitle: 'Task → Tool → Result.',
      taskLabel: 'Task',
      toolLabel: 'Tool',
      resultLabel: 'Result',
      openCaseLabel: 'Details',
      playVideoLabel: 'Play video',
      closeVideoLabel: 'Close player',
      closePlanetLabel: 'Close project card',
      orbitHintLabel: 'Click any planet to zoom into the project',
      tapHintLabel: 'Tap',
      viewDetailsLabel: 'Open',
      openSiteLabel: 'Open site',
      roleLabel: 'Role',
      problemLabel: 'Task',
      architectureLabel: 'Implementation',
      contributionLabel: 'Contribution',
      constraintsLabel: 'Status & Scope',
      outcomeLabel: 'Result',
      toolsLabel: 'Tools',
      statusLabel: 'Status',
      interactiveLabel: 'Showcase',
      closeModalLabel: 'Close project details',
      projects: [
        {
          id: 'cheksiz-jewelry',
          featured: true,
          title: 'Cheksiz Jewelry',
          category: 'UI/UX · Front-end',
          role: 'UI/UX Design · Front-end (Spec)',
          status: 'Spec + live demo',
          brief: {
            task: 'Bilingual jewelry store with filters.',
            tool: 'UI/UX, spec (Angular, TypeScript, SCSS).',
            result: 'Complete spec and live demo storefront.',
          },
          shortDescription:
            'Bilingual jewelry store with catalog and filters. Created the spec and live demo.',
          processNote:
            'Used UI/UX design and a technical spec targeting Angular, TypeScript, and SCSS. The challenge was fitting multiple filters while keeping the cart intact when switching languages on small screens. Solved it with unified RU/EN logic, clear catalog structure, and a responsive 375px–1920px grid.',
          fullDescription:
            'Concept for a bilingual fine jewelry store in a Light Premium Minimalism style: catalog, filters, product card, cart, and wishlist.',
          problem:
            'Organize a multi-filter catalog with a clean RU/EN shopping flow.',
          architecture:
            'Spec outlines Angular, TypeScript, and SCSS with RU/EN switching and responsive 375px–1920px layouts.',
          contribution:
            'Page architecture, user flow, catalog structure, and responsive UI spec.',
          constraints:
            'Public demo works as a showcase without payment checkout; Angular/TypeScript/SCSS reflects the spec stack.',
          verifiableOutcome: 'Complete technical spec and live demo storefront.',
          tools: ['Angular (Spec)', 'TypeScript (Spec)', 'UI/UX'],
          demoUrl: 'https://aura-alpha-rose.vercel.app/',
          imageSrc: '/assets/aistudio/image_5dcb6269.png',
          imageAlt: 'Live website screenshot of the AURA fine jewelry store',
          specTabs: [
            {
              id: 'catalog',
              label: 'Catalog & Filters',
              summary: 'Clean jewelry browsing without clutter.',
              highlights: [
                'Filter by category, metal, collection, and price.',
                'Sort by popularity, newest, and price.',
                'Search by title and SKU in the active language.',
              ],
            },
            {
              id: 'product',
              label: 'Product & Wishlist',
              summary: 'Focus on materials and easy sizing.',
              highlights: [
                'Large photos, material specs, and ring size guide.',
                'One-click wishlist and cart actions.',
                'Matching pieces from the same collection.',
              ],
            },
            {
              id: 'ux',
              label: 'Bilingual UX',
              summary: 'Consistent RU/EN switch across every page.',
              highlights: [
                'Cart and wishlist preserved when switching language.',
                'Responsive grid from 375px to wide screens.',
              ],
            },
          ],
        },
        {
          id: 'custom-ai-skill',
          featured: true,
          title: 'Custom AI Skill',
          category: 'AI Skills · Prompts',
          role: 'AI Specialist · Prompt Architect',
          status: 'Three scenarios',
          brief: {
            task: 'Policy-grounded team answers.',
            tool: 'Claude and ChatGPT (SKILL.MD).',
            result: 'Three ready-to-use scenarios.',
          },
          shortDescription:
            'Assistant for accurate answers based on team rules. Built in Claude and ChatGPT.',
          processNote:
            'Used Claude and ChatGPT with SKILL.MD instruction templates. The challenge was inconsistent answer formats and guesswork on routine team requests. Solved it with a strict role definition, input-grounded rules, and a fixed step-by-step output format.',
          fullDescription:
            'System instruction templates for predictable AI work: clear role, strict rules, and structured output format.',
          problem:
            'Remove inconsistent formatting and guesswork from routine team prompts.',
          architecture:
            'SKILL.MD blueprints with defined roles, input checks, and step-by-step outputs.',
          contribution:
            'Role design, rules, boundaries, and testing across three scenarios.',
          constraints:
            'Sample scenarios run on test inputs without an external API.',
          verifiableOutcome:
            'Three interactive skill examples with input prompts and structured outputs.',
          tools: ['Claude', 'ChatGPT', 'AI Skills'],
          imageSrc: '/src/assets/images/project_ai_skill_1796447963883.jpg',
          imageAlt: 'Workflow diagram of a custom AI Skill',
          skillExamples: [
            {
              id: 'dept-brain',
              label: '1 · Department AI Brain',
              roleInstruction:
                'Role: internal assistant. Answer strictly from approved rules citing clause numbers; say clearly if a rule is missing.',
              sampleInput:
                '"How do I file an urgent IT ticket and who approves it?"',
              sampleOutput: [
                '1. Open a Bitrix task tagged "IT-Urgent" (Policy, Sec. 2.1).',
                '2. Your Department Lead approves within 4 hours (Sec. 2.4).',
                '3. Without Bitrix access, email the on-duty IT specialist.',
              ],
            },
            {
              id: 'brief-builder',
              label: '2 · Spec Structure',
              roleInstruction:
                'Role: systems analyst. Turn a raw client idea into website sections and clarifying questions.',
              sampleInput:
                '"Need a ceramics studio site with class schedule and WhatsApp booking."',
              sampleOutput: [
                '1. Goal: show workshops and make WhatsApp booking effortless.',
                '2. Sections: hero → schedule & pricing → gallery → reviews → booking.',
                '3. Question: do you need date filters or live seat counts?',
              ],
            },
            {
              id: 'meeting-digest',
              label: '3 · Meeting Digest',
              roleInstruction:
                'Role: project assistant. Extract only decisions, tasks with deadlines, and blockers.',
              sampleInput:
                '"Product card approved, Aidana updates the grid by Friday, waiting on client photos."',
              sampleOutput: [
                'Decision: product card layout approved.',
                'Task: update responsive grid (Aidana, due Friday).',
                'Blocker: waiting on final client photos.',
              ],
            },
          ],
        },
        {
          id: 'custom-ai-video',
          featured: true,
          title: 'Custom AI Video',
          category: 'AI Video · Voiceover',
          role: 'Script · Scenes · Edit',
          status: '22s · RU / EN',
          brief: {
            task: '22-second video intro.',
            tool: 'Google Flow, Instagram Edits, and RU/EN voiceover.',
            result: 'Plays directly inside this card.',
          },
          shortDescription:
            '22-second video intro. Built scenes in Google Flow, stitched in Instagram Edits, and added voiceover.',
          processNote:
            'Used Google Flow, ElevenLabs, CapCut, and Instagram Edits to stitch the scenes together. The challenge was smoothly joining 12 scenes, captions, and bilingual voiceover across phones and desktops. Solved it by editing in Instagram Edits and organizing the reel into 6 chapters tied directly to pre-generated RU/EN WAV audio.',
          fullDescription:
            'Short 12-scene video intro: concept, script, scenes generated in Google Flow, video stitching in Instagram Edits, and synced RU/EN voiceover.',
          problem:
            'Present my profile in a short video with reliable audio on mobile, tablet, and desktop.',
          architecture:
            '12-scene player (6 chapters) synced to pre-generated RU/EN WAV voiceover and captions.',
          contribution:
            'Concept, bilingual script, 12-scene direction, stitching in Instagram Edits, and interactive assembly.',
          constraints:
            'Plays static pre-generated voiceover; live regeneration requires a server API key.',
          verifiableOutcome:
            'Interactive player inside this card and modal with captions and RU/EN audio.',
          tools: ['Google Flow', 'Instagram Edits', 'ElevenLabs', 'CapCut'],
          imageSrc: '/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg',
          imageAlt: 'Aidana Niyazalieva — AI video cover',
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
          title: 'Custom Website · Cheksiz AI',
          category: 'Front-end · Vibe Coding',
          role: 'Front-end Developer · UI/UX',
          status: 'Live site + 3-screen preview',
          brief: {
            task: 'Course catalog learning site.',
            tool: 'Vibe coding, React, Tailwind CSS.',
            result: 'Live responsive site for phone and PC.',
          },
          shortDescription:
            'Learning site with course catalog. Built with vibe coding and React.',
          processNote:
            'Used vibe coding, React, TypeScript, and Tailwind CSS. The challenge was making course discovery intuitive while keeping the layout clean from mobile to desktop. Solved it with topic filters, a module tracker, and responsive checks at 375px, 768px, and 1280px.',
          fullDescription:
            'Educational course platform for coding, analytics, and AI. Includes a live site and Desktop / Tablet / Mobile preview.',
          problem:
            'Make course discovery simple and responsive from 375px to 1280px.',
          architecture:
            'React, TypeScript, and Tailwind CSS with search, filters, module tracker, and viewport switch.',
          contribution:
            'Page structure, visual style, responsive layout, and interactive study plan.',
          constraints:
            'Standalone learning project; embedded preview form validates locally without a backend.',
          verifiableOutcome:
            'Live website at lime-course-compass.lovable.app plus a 3-screen preview.',
          tools: ['Vibe Coding', 'React', 'Tailwind CSS'],
          demoUrl: 'https://lime-course-compass.lovable.app/',
          imageSrc: '/src/assets/images/cheksiz_website_preview_1798020847371.jpg',
          imageAlt: 'Live website screenshot of the Cheksiz AI IT and AI courses platform',
          websitePreview: true,
          workBreakdown: [
            {
              step: '01',
              title: 'Structure & flow',
              detail: 'From choosing a goal and searching courses to a personal plan.',
            },
            {
              step: '02',
              title: 'Visual system',
              detail: 'High-contrast palette, clean cards, and balanced typography.',
            },
            {
              step: '03',
              title: 'Filters & modules',
              detail: 'Goal matching, topic filters, and module progress tracking.',
            },
            {
              step: '04',
              title: 'Responsive 375px–1280px',
              detail: 'Verified layouts on phone, tablet, and desktop.',
            },
          ],
          specTabs: [
            {
              id: 'architecture',
              label: 'Structure',
              summary: 'Clear path from hero to personal study plan.',
              highlights: [
                'Responsive header and mobile drawer.',
                'Goal-based learning track picker.',
                'Course catalog with search and filters.',
              ],
            },
            {
              id: 'responsive',
              label: 'Desktop · Tablet · Mobile',
              summary: 'Checked at 1280px, 768px, and 375px.',
              highlights: [
                'Desktop (1280px): two columns and full navigation.',
                'Tablet (768px): even grid with no button wrapping.',
                'Mobile (375px): single column and slide-out menu.',
              ],
            },
          ],
        },
        {
          id: 'custom-ai-image',
          featured: true,
          title: 'Custom AI Image',
          category: 'AI Art · Prompts',
          role: 'AI Specialist · Prompt Architect',
          status: 'Concept Art · 4:3',
          brief: {
            task: 'Atmospheric artwork with a sphere and mountains.',
            tool: 'Claude / ChatGPT.',
            result: 'Clean 4:3 artwork with no text or artifacts.',
          },
          shortDescription:
            'Atmospheric artwork with a crystal sphere and mountain lake. Concept and visual crafted with AI.',
          processNote:
            'Used Claude / ChatGPT to refine the brief and generative AI to produce the frame. The challenge was achieving a clean 4:3 artwork in a cosmic palette with no frames, watermarks, or stray text. Solved it through tight lighting and composition constraints, comparing variations, and selecting the final image.',
          fullDescription:
            'Showcase AI illustration matching the cosmic portfolio aesthetic: a translucent sphere holding a glowing mountain lake of Kyrgyzstan and northern lights over dark water. Focused on composition, lighting, palette, and clean edges.',
          problem:
            'Generate an expressive illustration in a unified violet-cyan palette with no frames, watermarks, or garbled text.',
          architecture:
            'Clear task framing (subject, lighting, palette, framing, constraints), variation passes, and final 4:3 selection.',
          contribution:
            'Concept, light and palette direction, detail review, and final curation.',
          constraints:
            'Presented as a portfolio showcase of AI image generation.',
          verifiableOutcome:
            'Clean 4:3 artwork with zero text artifacts, displayed directly inside the card and modal.',
          tools: ['Claude / ChatGPT'],
          imageSrc: '/src/assets/images/ai_image_showcase_1798023080827.jpg',
          imageAlt:
            'AI-generated artwork of a crystal sphere holding a mountain lake of Kyrgyzstan beneath violet and cyan aurora lights',
          workBreakdown: [
            {
              step: '01',
              title: 'Concept & framing',
              detail: 'Translucent crystal sphere floating over mirror-like twilight water.',
            },
            {
              step: '02',
              title: 'Direction & lighting',
              detail: 'Refined visual brief in Claude / ChatGPT for aurora glow and reflections.',
            },
            {
              step: '03',
              title: 'Generation passes',
              detail: 'Creating visual variations with generative AI.',
            },
            {
              step: '04',
              title: 'Quality check',
              detail: 'Selected the final 4:3 frame free of distortions, watermarks, or stray text.',
            },
          ],
        },
      ],
    },
    training: {
      title: 'What I Learned',
      subtitle: 'Cheksiz AI 2026',
      outcomeHint: 'Open project',
      topics: [
        { index: '01', title: 'Prompts' },
        { index: '02', title: 'Document Analysis' },
        { index: '03', title: 'AI Skills', linkedProjectId: 'custom-ai-skill' },
        { index: '04', title: 'Images, Video & Scripts', linkedProjectId: 'custom-ai-video' },
        { index: '05', title: 'Vibe Coding', linkedProjectId: 'custom-website' },
      ],
    },
    about: {
      title: 'About Me',
      photoAlt: 'Aidana Niyazalieva — AI Specialist and Front-end Developer',
      statement:
        'AI Specialist, Front-end Developer, and linguist-translator. Learning to apply AI to real-world tasks.',
    },
    directions: {
      title: 'Services',
      items: [
        {
          id: 'ai-tools',
          title: 'AI Assistant',
          description: 'An AI assistant tailored to your tasks.',
        },
        {
          id: 'frontend',
          title: 'Website',
          description: 'A website for phone and desktop.',
        },
        {
          id: 'digital-content',
          title: 'Video',
          description: 'A short reel with voiceover.',
        },
        {
          id: 'images-scripts',
          title: 'Images & Scripts',
          description: 'Creating images and scripts with AI.',
        },
      ],
    },
    process: {
      title: 'How I Work',
      steps: [
        { step: '01', title: 'Discuss' },
        { step: '02', title: 'Draft' },
        { step: '03', title: 'Revisions' },
        { step: '04', title: 'Result' },
      ],
    },
    moreAbout: {
      toggleLabel: 'Experience, Skills & Education',
      collapseLabel: 'Hide Experience, Skills & Education',
      resumeTitle: 'Resume',
      resumeDownloadLabel: 'Download RU PDF',
      resumeOpenLabel: 'Open RU PDF',
      resumeNote: 'Russian version available.',
    },
    skills: {
      title: 'Skills & Tools',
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
          title: 'AI Tools',
          items: [
            'Claude / ChatGPT',
            'Arena.ai',
            'Google Flow (flow.google)',
            'Kling AI',
            'Nano Banana',
            'ElevenLabs',
            'CapCut · Instagram Edits',
            'Runway · Pika · DALL·E · Stable Diffusion · Fusion Brain · Rytr',
          ],
        },
        {
          id: 'competencies',
          title: 'Competencies',
          items: [
            'AI task framing',
            'AI Skills',
            'Creating images with AI',
            'Writing scripts with AI',
            'AI document audit',
            'Deep Research',
            'Report preparation',
            'Critical thinking',
            'Attention to detail',
            'Communication & self-organization',
          ],
        },
      ],
    },
    experience: {
      title: 'Work Experience',
      items: [
        {
          role: 'AI & Front-end',
          organization: 'Freelancer',
          period: '2022 — Present',
          responsibilities: [
            'Using Fusion Brain for image generation',
            'Creating media content and visuals with Gen-2, Runway, and Pika',
            'Generating illustrations and graphics with DALL·E and Stable Diffusion',
            'Drafting copy with Rytr',
            'Improving Front-end code: HTML, CSS, JavaScript, React',
          ],
        },
        {
          role: 'STA IT Specialist — Internship',
          organization: 'STA',
          period: '2024–2025',
          responsibilities: [
            'Supporting IT infrastructure',
            'Maintaining web apps and internal systems',
            'Resolving technical issues',
            'Collaborating on IT solution rollouts',
          ],
        },
        {
          role: 'Executive Assistant to CEO',
          organization: 'NEOSTYLE ARCHITECTURAL GROUP',
          period: '2021–2023',
          responsibilities: [
            'Managing tasks and deadlines in Bitrix',
            'Preparing reports',
            'Handling client messages on social media',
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
          program: 'Practical AI training',
          period: '2026',
        },
        {
          institution: 'OrleTECH',
          program: 'AI Specialist program',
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
          title: '2nd Place — "Global IT Challenge"',
          detail: 'South Korea',
        },
        {
          date: '2021',
          title: '"Programmer Ayymdar 2" Front-end Program',
          detail: 'Letter of Appreciation for project delivery',
        },
        {
          date: 'Nov 12 & 14, 2021',
          title: '"Digital Skills Kyrgyzstan 2021"',
          detail: 'Web technologies expert',
        },
      ],
    },
    contacts: {
      finaleWord: 'Hello!',
      title: 'Shall we launch your idea?',
      telegramCta: 'Message on Telegram',
      description: 'Or pick another way to connect.',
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
          ariaLabel: 'Open WhatsApp chat +996 555 270 399',
        },
        {
          id: 'telegram',
          label: 'Telegram',
          value: '+996 555 270 399',
          href: 'https://t.me/+996555270399',
          external: true,
          ariaLabel: 'Message on Telegram +996 555 270 399',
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
      copyright: '© 2026 Aidana Niyazalieva',
    },
    notFound: {
      code: '404',
      title: 'Page Not Found',
      description: 'Open the portfolio home page below.',
      ruLinkLabel: 'Русская версия (/ru)',
      enLinkLabel: 'English (/en)',
    },
  },
};
