export type Language = 'ru' | 'en';

export type ProjectId =
  | 'custom-ai-video'
  | 'doc-audit-examples'
  | 'custom-ai-skill'
  | 'deep-research-case'
  | 'frontend-ui-showcase'
  | 'cheksyz-jewelry'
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
  title: string;
  category: string;
  status: string;
  shortDescription: string;
  fullDescription: string;
  contribution: string;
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
  };
  hero: {
    name: string;
    role: string;
    headline: string;
    mission: string;
    description: string;
    primaryCta: string;
    resumeCta: string;
    resumeNote: string;
    secondaryCta: string;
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
    viewDetailsLabel: string;
    openSiteLabel: string;
    contributionLabel: string;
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
}

export const PORTFOLIO_CONTENT: Record<Language, PortfolioLocaleContent> = {
  ru: {
    meta: {
      title: 'Айдана Ниязалиева — AI Specialist & Front-end Developer',
      description:
        'Портфолио Айданы Ниязалиевой: искусственный интеллект, Front-end разработка, AI Skills, аудит документов и цифровые проекты.',
    },
    header: {
      brand: 'AIDANA',
      nav: [
        { id: 'about', label: 'Обо мне' },
        { id: 'skills', label: 'Навыки' },
        { id: 'training', label: 'Обучение' },
        { id: 'projects', label: 'Проекты' },
        { id: 'experience', label: 'Опыт' },
      ],
      contactCta: 'Связаться',
      menuOpenLabel: 'Открыть меню навигации',
      menuCloseLabel: 'Закрыть меню навигации',
      langSwitchLabel: 'Переключение языка',
    },
    hero: {
      name: 'Айдана Ниязалиева',
      role: 'AI Specialist · Front-end Developer',
      headline:
        'Создаю цифровые решения на стыке искусственного интеллекта и Front-end разработки',
      mission:
        'Соединяю искусственный интеллект, веб-разработку и креативный подход, чтобы превращать идеи в полезные цифровые решения.',
      description:
        'Работаю с AI-инструментами, анализирую информацию и документы, создаю цифровой контент и разрабатываю удобные веб-интерфейсы. Постоянно изучаю новые технологии и применяю знания на практике.',
      primaryCta: 'Посмотреть проекты',
      resumeCta: 'Скачать резюме (PDF)',
      resumeNote: 'Доступно резюме на русском языке',
      secondaryCta: 'Связаться со мной',
      sceneLabel: 'Интерактивная 3D-композиция: AI, код и креативность',
      sceneFallbackCaption: 'Абстрактная 3D-композиция',
    },
    about: {
      title: 'Обо мне',
      photoAlt: 'Айдана Ниязалиева — AI-специалист и Front-end разработчик',
      paragraphs: [
        'Меня зовут Айдана Ниязалиева. Я AI-специалист и Front-end разработчик. Мне интересно находить практическое применение новым технологиям: анализировать информацию, работать с искусственным интеллектом, создавать визуальный контент и разрабатывать удобные веб-интерфейсы.',
        'У меня есть опыт работы с веб-технологиями, цифровыми инструментами, внутренними IT-системами и организационными задачами. Я постоянно учусь, осваиваю новые инструменты и стараюсь применять знания на практике.',
      ],
      highlightsTitle: 'Ключевой фокус',
      highlights: [
        {
          label: 'Специализация',
          value: 'AI Specialist · Front-end Developer',
        },
        {
          label: 'Языки',
          value: 'Русский · English (лингвист-переводчик)',
        },
        {
          label: 'Подход',
          value: 'Практические задачи, аудит документов и чистые интерфейсы',
        },
        {
          label: 'Актуальное обучение',
          value: 'Cheksiz AI 2026',
        },
      ],
    },
    directions: {
      title: 'Направления работы',
      subtitle:
        'Объединяю технические навыки разработки интерфейсов, структурированную работу с ИИ и создание цифровых материалов.',
      items: [
        {
          id: 'ai-tools',
          title: 'AI-инструменты',
          items: [
            'Постановка задач для ИИ',
            'Установка и применение AI Skills',
            'Использование ИИ для обработки информации',
            'Deep Research',
          ],
        },
        {
          id: 'doc-analysis',
          title: 'Анализ документов',
          items: [
            'Анализ содержания и структуры',
            'Проверка информации',
            'Поиск несоответствий и важных деталей',
            'Подготовка выводов',
          ],
        },
        {
          id: 'frontend',
          title: 'Front-end разработка',
          items: [
            'Создание и улучшение веб-интерфейсов',
            'HTML, CSS/SCSS, JavaScript',
            'React и Angular',
            'Адаптивная вёрстка',
            'Работа с REST API и Git',
          ],
        },
        {
          id: 'digital-content',
          title: 'Digital-контент',
          items: [
            'Создание AI-видео',
            'Генерация изображений',
            'Подготовка сценариев и визуальных материалов',
            'Оформление цифровых проектов',
          ],
        },
      ],
    },
    skills: {
      title: 'Навыки и инструменты',
      subtitle:
        'Технологии и рабочие компетенции, применяемые в проектах и повседневных задачах.',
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
            'Fusion Brain',
            'Gen-2',
            'Runway',
            'Pika',
            'DALL·E',
            'Stable Diffusion',
            'Rytr',
            'Инструменты ИИ для анализа и подготовки материалов',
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
      title: 'Cheksiz AI 2026 — практическое обучение работе с искусственным интеллектом',
      subtitle:
        'Системная программа по применению ИИ в рабочих процессах, исследованиях, аудите документов и создании цифровых продуктов.',
      outcomeHint: 'Открыть пример',
      topics: [
        { index: '01', title: 'Как правильно ставить задачу ИИ' },
        { index: '02', title: 'Установка скилла' },
        { index: '03', title: 'Работа со скиллом' },
        {
          index: '04',
          title: 'Мозг ИИ своего отдела',
          linkedProjectId: 'custom-ai-skill',
        },
        {
          index: '05',
          title: 'AI-аудит документов',
          linkedProjectId: 'doc-audit-examples',
        },
        {
          index: '06',
          title: 'Deep Research',
          linkedProjectId: 'deep-research-case',
        },
        { index: '07', title: 'Создание видео' },
        {
          index: '08',
          title: 'Создание собственного скилла',
          linkedProjectId: 'custom-ai-skill',
        },
        {
          index: '09',
          title: 'Создание собственного ролика',
          linkedProjectId: 'custom-ai-video',
        },
        {
          index: '10',
          title: 'Создание собственного сайта',
          linkedProjectId: 'custom-website',
        },
      ],
    },
    portfolio: {
      title: 'Портфолио',
      subtitle:
        'Семь практических кейсов и демонстраций для работодателей и заказчиков: нажмите на любую карточку, чтобы посмотреть видео с озвучкой, аудит документации, AI Skills, Deep Research и UI-работы.',
      viewDetailsLabel: 'Разбор кейса',
      openSiteLabel: 'Открыть сайт',
      contributionLabel: 'Что сделано',
      toolsLabel: 'Инструменты и стек',
      statusLabel: 'Формат',
      interactiveLabel: 'Наглядная демонстрация',
      closeModalLabel: 'Закрыть окно проекта',
      projects: [
        {
          id: 'custom-ai-video',
          title: 'Видео-визитка с озвучкой: «AI + Front-end в действии»',
          category: 'AI Video · Озвучка · Storytelling',
          status: 'Ролик ~25–30 сек · Google Flow',
          shortDescription:
            'Динамичный 25-секундный видеоролик о моей работе: непрерывное движение камеры, детализированные сцены, анимированная графика и единая живая озвучка.',
          fullDescription:
            'Цельный динамичный мини-ролик длительностью ~25–30 секунд без пауз и склеек: 12 высокодетализированных кадров с кинематографическим параллаксом, плавными наездами камеры, живой векторной графикой и единой выразительной голосовой дорожкой.',
          contribution:
            'Сценарий showreel-ролика на 25–30 секунд, подбор и режиссура 12 детализированных сцен, многослойная анимация титров и синхронизация единой озвучки.',
          tools: ['Google Flow'],
          imageSrc: '/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg',
          imageAlt: 'Айдана Ниязалиева — AI Specialist и Front-end Developer, видео-визитка',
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
          id: 'doc-audit-examples',
          title: 'AI-аудит и проверка документов (4 кейса)',
          category: 'AI Document Audit · Аналитика',
          status: 'Примеры на тестовых данных',
          shortDescription:
            'Реалистичные демонстрационные разборы договоров, технических заданий, регламентов и смет с поиском скрытых рисков и ошибок.',
          fullDescription:
            'Четыре наглядных примера работы с документацией на вымышленных тестовых данных. Показывают, как я применяю ИИ и критическое мышление для проверки логических противоречий, сроков, расчётов и прав доступа до подписания или передачи в разработку.',
          contribution:
            'Проектирование матрицы проверки документов, формулировка правил выявления конфликтов и подготовка кратких выводов для руководителя.',
          tools: ['AI Document Audit', 'Deep Research', 'Чек-листы рисков'],
          imageSrc: '/src/assets/images/photo_doc_audit_real_1796448366034.jpg',
          imageAlt: 'Рабочий стол аналитика с печатными договорами, ручкой и ноутбуком',
          auditCases: [
            {
              id: 'contract',
              label: '1 · Договор поставки',
              documentType: 'Договор № 042-Т (вымышленная компания «Альфа-Тех»)',
              sampleDataBadge: 'Тестовые данные',
              inputExcerpt:
                'П. 3.2: «Оплата производится в течение 15 банковских дней с даты подписания акта». П. 7.1: «Неустойка начисляется с 6-го календарного дня после отгрузки товара».',
              findings: [
                'Конфликт сроков: пеня начинает начисляться с 6-го дня после отгрузки, ещё до наступления срока оплаты (15 банковских дней после акта).',
                'Разнобой в единицах: в одном пункте указаны банковские дни, в другом — календарные.',
              ],
              conclusion:
                'Вывод для руководителя: привести п. 7.1 к дате фактической просрочки по п. 3.2 и унифицировать расчёт в рабочих или календарных днях.',
            },
            {
              id: 'spec',
              label: '2 · Техническое задание',
              documentType: 'Учебное ТЗ портала «Nordic Flow» (тестовый макет)',
              sampleDataBadge: 'Тестовые данные',
              inputExcerpt:
                'Раздел 2: «Роль Гость видит только главную страницу». Раздел 5: «Публичный каталог фильтруется без авторизации». Обработка сбоев API не описана.',
              findings: [
                'Противоречие ролей доступа: гостю одновременно запрещён просмотр разделов и разрешена фильтрация каталога.',
                'Нет требований к состояниям загрузки, пустому списку и поведению интерфейса при ошибке сервера.',
              ],
              conclusion:
                'Вывод для команды: уточнить права роли «Гость» и добавить раздел с fallback-сценариями до старта вёрстки.',
            },
            {
              id: 'budget',
              label: '3 · Смета подрядчика',
              documentType: 'КП № 19-Б на разработку модуля (тестовый пример)',
              sampleDataBadge: 'Тестовые данные',
              inputExcerpt:
                'Пункт 4: Вёрстка 4 экранов × 12 000 = 48 000. Пункт 7: Адаптация мобильной версии = 24 000. Итого в шапке указано 84 000 без расшифровки.',
              findings: [
                'Арифметическое расхождение: сумма позиций составляет 72 000, тогда как в итоговой строке указано 84 000 (неучтённые 12 000).',
                'Не указано, включён ли налог и входят ли правки после тестирования в стоимость пункта 7.',
              ],
              conclusion:
                'Вывод: запросить пересчёт итоговой суммы и явно закрепить количество раундов правок в приложении к КП.',
            },
            {
              id: 'regulation',
              label: '4 · Внутренний регламент',
              documentType: 'Регламент согласования заявок (учебный пример)',
              sampleDataBadge: 'Тестовые данные',
              inputExcerpt:
                'Этап 2: «Руководитель отдела проверяет бюджет в таблице». Этап 4: «Руководитель отдела повторно визирует заявку после юриста без изменения суммы».',
              findings: [
                'Лишний круг согласования у одного и того же руководителя задерживает запуск задач на 1–2 дня.',
                'Отсутствуют регламентные сроки (SLA) на реакцию каждого участника в Bitrix.',
              ],
              conclusion:
                'Вывод: убрать дублирующую визу на этапе 4 и добавить таймер SLA 24 часа для каждого шага в трекере.',
            },
          ],
        },
        {
          id: 'custom-ai-skill',
          title: 'AI Skills и «Мозг ИИ отдела»',
          category: 'AI Skills · Prompt Engineering · Автоматизация',
          status: '3 примера готовых скиллов',
          shortDescription:
            'Настроенные скиллы для команды: от превращения коротких заметок в чёткое ТЗ до базы знаний отдела для быстрых ответов сотрудникам.',
          fullDescription:
            'Три практических примера проектирования AI Skills: я задаю системную роль, строгие ограничения (не додумывать факты), пошаговый алгоритм проверки и единый формат результата.',
          contribution:
            'Архитектура системных промптов, настройка «Мозга ИИ отдела» под регламенты и тестирование воспроизводимости ответов.',
          tools: ['AI Skills', 'Department AI Brain', 'Structured Output'],
          imageSrc: '/src/assets/images/project_ai_skill_1796447963883.jpg',
          imageAlt: 'Схема узлов конвейера AI Skill и маршрутизации данных',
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
          id: 'deep-research-case',
          title: 'Deep Research: сравнительный анализ для бизнеса',
          category: 'Deep Research · Аналитика рынка',
          status: 'Пример исследования (тестовые данные)',
          shortDescription:
            'Структурированный поиск, проверка источников и сводная матрица выбора инструментов для экономии времени руководителя.',
          fullDescription:
            'Демонстрация навыка Deep Research: вместо десятка разрозненных ссылок руководитель получает проверенную сводку с критериями, плюсами, ограничениями и конкретной рекомендацией под бюджет и задачи команды (пример подготовлен на модельных данных).',
          contribution:
            'Формирование критериев оценки, перекрёстная проверка фактов по первоисточникам и оформление итоговой матрицы выбора.',
          tools: ['Deep Research', 'Fact-Checking', 'Аналитические отчёты'],
          imageSrc: '/src/assets/images/course_audit_research_cover_1796449528403.jpg',
          imageAlt: 'Аналитический отчёт и сравнительная матрица конкурентов на планшете',
          specTabs: [
            {
              id: 'scope',
              label: 'Постановка и критерии',
              summary: 'Задача: выбрать лёгкий трекер задач для команды из 12 человек (модельный кейс).',
              highlights: [
                'Критерий 1: наличие канбан-доски, сроков и контроля ответственных.',
                'Критерий 2: удобство мобильной версии и простота освоения за 1 день.',
                'Критерий 3: прозрачная стоимость и экспорт отчётов для руководства.',
              ],
            },
            {
              id: 'matrix',
              label: 'Сводка и проверка фактов',
              summary: 'Сравнение 3 популярных подходов с фильтрацией маркетинговых обещаний.',
              highlights: [
                'Вариант A (лёгкий таск-менеджер): быстрый старт, но слабая отчётность по SLA.',
                'Вариант B (корпоративный портал с Bitrix-логикой): полный контроль сроков, требует вводного обучения команды.',
                'Вариант C (табличный трекер): гибкий, но высокий риск человеческих ошибок при росте числа задач.',
              ],
            },
            {
              id: 'decision',
              label: 'Итог для руководителя',
              summary: 'Готовая рекомендация с планом пилотного запуска на 2 недели.',
              highlights: [
                'Рекомендован Вариант B с упрощённой доской из 4 статусов на старте.',
                'Подготовлена одностраничная памятка для команды на русском и английском языках.',
              ],
            },
          ],
        },
        {
          id: 'frontend-ui-showcase',
          title: 'Front-end разработка и улучшение интерфейсов',
          category: 'Front-end · React · Angular · UI',
          status: 'Практика разработки',
          shortDescription:
            'Улучшение существующего кода, адаптивная вёрстка, модульные компоненты и аккуратная работа с REST API и Git.',
          fullDescription:
            'Кейс отражает мой практический опыт во Front-end: приведение разрозненного интерфейса к единой дизайн-системе, устранение проблем адаптивности на мобильных экранах, оптимизация рендера и интеграция данных по REST API.',
          contribution:
            'Рефакторинг HTML/CSS/JS и React/Angular-компонентов, настройка адаптивных сеток и проверка доступности с клавиатуры.',
          tools: ['React', 'Angular', 'TypeScript', 'Tailwind / SCSS', 'REST API', 'Git'],
          imageSrc: '/src/assets/images/photo_frontend_workspace_1796448367491.jpg',
          imageAlt: 'Рабочее место Front-end разработчика с широкоформатным монитором с кодом',
          specTabs: [
            {
              id: 'components',
              label: 'Код и компоненты',
              summary: 'Чистая модульная архитектура, которую легко поддерживать команде.',
              highlights: [
                'Вынесение повторяющихся карточек, модальных окон и форм в переиспользуемые компоненты.',
                'Разделение текстовых данных и переводов от логики отображения.',
                'Аккуратная работа с ветками и коммитами в Git.',
              ],
            },
            {
              id: 'responsive',
              label: 'Адаптивность и скорость',
              summary: 'Стабильный интерфейс на экранах от 375px до 1920px без скачков макета.',
              highlights: [
                'Устранение горизонтального переполнения и обрезания кнопок на узких смартфонах.',
                'Учёт prefers-reduced-motion и видимых фокусов при навигации с клавиатуры.',
              ],
            },
            {
              id: 'api',
              label: 'REST API и состояния',
              summary: 'Надёжная работа с внешними данными и предсказуемый интерфейс.',
              highlights: [
                'Обработка состояний загрузки, пустого списка и ошибок сети без зависания экрана.',
                'Корректная типизация данных в TypeScript и защита от отсутствующих полей.',
              ],
            },
          ],
        },
        {
          id: 'cheksyz-jewelry',
          title: 'Cheksyz Jewelry',
          category: 'Front-end · UI/UX · Интернет-магазин',
          status: 'Живой сайт · Live',
          shortDescription:
            'Двуязычный интернет-магазин украшений в эстетике Light Premium Minimalism — каталог, поиск, фильтры и карточка товара.',
          fullDescription:
            'Двуязычный интернет-магазин украшений в стиле Light Premium Minimalism, воплощённый в работающем веб-приложении. Охватывает архитектуру страниц, каталог, поиск, фильтры, карточку товара, корзину, избранное и плавный пользовательский путь.',
          contribution:
            'Проектирование UI/UX-структуры, сценариев покупки, информационной иерархии каталога и визуальной реализации магазина.',
          tools: ['Angular', 'TypeScript', 'SCSS'],
          demoUrl: 'https://aura-alpha-rose.vercel.app/',
          imageSrc: '/src/assets/images/project_cheksyz_jewelry_1796447963089.jpg',
          imageAlt: 'Минималистичная презентация ювелирных украшений на светлом камне',
          specTabs: [
            {
              id: 'catalog',
              label: 'Каталог и фильтры',
              summary: 'Удобный подбор украшений без визуального перегруза.',
              highlights: [
                'Фильтрация по категории, металлу, коллекции и ценовому диапазону.',
                'Мгновенная сортировка по популярности, новизне и стоимости.',
                'Живой поиск по названию и артикулу с сохранением выбранного языка.',
              ],
            },
            {
              id: 'product',
              label: 'Карточка и избранное',
              summary: 'Фокус на деталях изделия и комфортном выборе размера.',
              highlights: [
                'Галерея крупных ракурсов, состав материалов и подсказка по размеру.',
                'Добавление в избранное в один клик с сохранением состояния.',
                'Блок сопутствующих изделий из той же коллекции.',
              ],
            },
            {
              id: 'ux',
              label: 'Двуязычный UX',
              summary: 'Единая логика переключения RU/EN на всех экранах.',
              highlights: [
                'Сохранение корзины и избранного при смене языка интерфейса.',
                'Адаптивная сетка от узких смартфонов (375px) до широких мониторов.',
                'Светлая палитра с акцентом на натуральные материалы и воздух.',
              ],
            },
          ],
        },
        {
          id: 'custom-website',
          title: 'Собственный веб-проект: платформа курсов (Cheksiz AI)',
          category: 'Front-end · Курсы · Desktop / Tablet / Mobile',
          status: 'Живой сайт + интерактивный разбор',
          shortDescription:
            'Креативный сайт об образовательных курсах по ИИ, аудиту и Front-end: живой каталог, подбор цели, трекер программы, конструктор учебного плана и адаптив под Desktop, планшет и смартфон.',
          fullDescription:
            'Действующий веб-проект о курсах «Cheksiz Academy» (доступен по внешней ссылке) и встроенная интерактивная демонстрация внутри портфолио. Можно открыть сам опубликованный сайт либо проверить адаптацию между Desktop (1280px), планшетной (768px) и мобильной (375px) версиями прямо здесь.',
          contribution:
            'Проектирование структуры платформы курсов, креативный дизайн, адаптивные сетки (Desktop / Tablet / Mobile), интерактивный поиск, фильтрация, трекер прогресса и конструктор плана обучения.',
          tools: ['React', 'TypeScript', 'Tailwind CSS', 'Tablet & Mobile UX', 'Interactive UI'],
          demoUrl: 'https://lime-course-compass.lovable.app/',
          imageSrc: '/src/assets/images/course_frontend_cover_1796449527875.jpg',
          imageAlt: 'Синхронизированный адаптивный интерфейс сайта курсов на мониторе, планшете и смартфоне',
          websitePreview: true,
          workBreakdown: [
            {
              step: '01',
              title: 'Архитектура и сценарий обучения',
              detail:
                'Продумана структура платформы курсов «Cheksiz Academy»: от выбора личной цели обучения и живого поиска до изучения модулей каждого курса и формирования персонального учебного плана.',
            },
            {
              step: '02',
              title: 'Креативный и эффективный UI-дизайн',
              detail:
                'Использована контрастная тёмная палитра с голубыми и фиолетовыми акцентами, чёткая иерархия карточек без визуального шума, тематические обложки и табличные цифры для сроков и прогресса.',
            },
            {
              step: '03',
              title: 'Интерактивный функционал',
              detail:
                'Реализованы выбор цели (подсвечивает подходящие курсы), поиск по ключевым словам, фильтрация по 4 направлениям, отметка выполненных модулей с живым прогресс-баром, конструктор учебного плана и форма демо-заявки.',
            },
            {
              step: '04',
              title: 'Планшетная и мобильная адаптация',
              detail:
                'Встроено переключение брейкпоинтов прямо в окне: Desktop (2–3 колонки и полная навигация), Планшет 768px (перестройка сетки в 2 колонки и компактное меню) и Mobile 375px (одна колонка и выдвижное бургер-меню).',
            },
            {
              step: '05',
              title: 'Доступность и качество кода',
              detail:
                'Семантическая разметка, видимые состояния фокуса, защита от горизонтального переполнения на узких экранах и строгая типизация данных курсов в TypeScript.',
            },
          ],
          specTabs: [
            {
              id: 'architecture',
              label: 'Реализованные разделы сайта',
              summary: 'Логика от первого экрана до записи на выбранный маршрут обучения.',
              highlights: [
                'Шапка с адаптивной навигацией, счётчиком сохранённых курсов и мобильным меню.',
                'Hero-блок с интерактивным выбором цели («Старт в профессии», «Усилить навыки ИИ», «Для команды»).',
                'Каталог из 4 практических курсов с мгновенной фильтрацией и поиском.',
              ],
            },
            {
              id: 'responsive',
              label: 'Брейкпоинты: Desktop · Tablet · Mobile',
              summary: 'Проверенные макеты для широких экранов, планшетов 768px и смартфонов 375px.',
              highlights: [
                'Desktop (1280px): 2-зонный Hero (7+5 колонок), 2-колоночный план и развёрнутая навигация.',
                'Tablet (768px): адаптивная 2-колоночная сетка курсов и сбалансированные отступы без переноса кнопок.',
                'Mobile (375px): одноколоночная вёрстка, выпадающее меню-drawer и крупные кликабельные зоны ≥40px.',
              ],
            },
          ],
        },
      ],
    },
    experience: {
      title: 'Опыт работы',
      subtitle:
        'Практика в разработке веб-интерфейсов, применении генеративного ИИ и поддержке IT-инфраструктуры.',
      items: [
        {
          role: 'AI и Front-end специалист',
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
          role: 'IT Specialist — стажировка',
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
          program: 'Практическое обучение работе с искусственным интеллектом',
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
          title: '2-е место — Международная программа «Глобальный IT Challenge»',
          detail: 'Южная Корея',
        },
        {
          date: '2021',
          title: 'Участие в программе «Программист Айымдар 2» по Front-end разработке',
          detail: 'Получено благодарственное письмо за успешную реализацию идей',
        },
        {
          date: '12 и 14 ноября 2021',
          title: 'Программа «Digital Skills Kyrgyzstan 2021»',
          detail: 'Участие в качестве эксперта по веб-технологиям',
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
  },
  en: {
    meta: {
      title: 'Aidana Niyazalieva — AI Specialist & Front-end Developer',
      description:
        'Portfolio of Aidana Niyazalieva: Artificial Intelligence, Front-end Development, AI Skills, Document Audit, and Digital Projects.',
    },
    header: {
      brand: 'AIDANA',
      nav: [
        { id: 'about', label: 'About' },
        { id: 'skills', label: 'Skills' },
        { id: 'training', label: 'Training' },
        { id: 'projects', label: 'Projects' },
        { id: 'experience', label: 'Experience' },
      ],
      contactCta: 'Contact',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
      langSwitchLabel: 'Switch language',
    },
    hero: {
      name: 'Aidana Niyazalieva',
      role: 'AI Specialist · Front-end Developer',
      headline:
        'Building digital solutions at the intersection of Artificial Intelligence and Front-end Development',
      mission:
        'Combining artificial intelligence, web development, and creative thinking to turn ideas into practical digital solutions.',
      description:
        'I work with AI tools, analyze information and documents, produce digital content, and build user-friendly web interfaces. Continuously learning new technologies and applying them in practice.',
      primaryCta: 'View Projects',
      resumeCta: 'Download Resume (RU PDF)',
      resumeNote: 'Currently available in Russian (PDF)',
      secondaryCta: 'Contact Me',
      sceneLabel: 'Interactive 3D composition symbolizing AI, code, and creativity',
      sceneFallbackCaption: 'Abstract 3D Composition',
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
          label: 'Specialization',
          value: 'AI Specialist · Front-end Developer',
        },
        {
          label: 'Languages',
          value: 'Russian · English (Linguist & Translator degree)',
        },
        {
          label: 'Approach',
          value: 'Practical problem-solving, document audit, and clean UI',
        },
        {
          label: 'Current Training',
          value: 'Cheksiz AI 2026',
        },
      ],
    },
    directions: {
      title: 'Focus Areas',
      subtitle:
        'Uniting front-end engineering, structured AI workflows, document verification, and digital media production.',
      items: [
        {
          id: 'ai-tools',
          title: 'AI Tools',
          items: [
            'Framing structured tasks for AI',
            'Installing and applying AI Skills',
            'Using AI for information processing',
            'Deep Research',
          ],
        },
        {
          id: 'doc-analysis',
          title: 'Document Analysis',
          items: [
            'Analyzing content and document structure',
            'Fact and consistency verification',
            'Spotting discrepancies and critical details',
            'Preparing structured summaries',
          ],
        },
        {
          id: 'frontend',
          title: 'Front-end Development',
          items: [
            'Building and refining web interfaces',
            'HTML, CSS/SCSS, JavaScript',
            'React and Angular',
            'Responsive layout engineering',
            'Working with REST APIs and Git',
          ],
        },
        {
          id: 'digital-content',
          title: 'Digital Content',
          items: [
            'AI video creation',
            'Image generation',
            'Preparing scripts and visual assets',
            'Visual styling for digital projects',
          ],
        },
      ],
    },
    skills: {
      title: 'Skills & Tools',
      subtitle:
        'Technologies and practical competencies applied across web development and AI-assisted workflows.',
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
            'Fusion Brain',
            'Gen-2',
            'Runway',
            'Pika',
            'DALL·E',
            'Stable Diffusion',
            'Rytr',
            'AI tools for analysis and content preparation',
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
      title: 'Cheksiz AI 2026 — Practical Training in Artificial Intelligence',
      subtitle:
        'Structured hands-on program focused on integrating AI into workflows, research, document auditing, and digital product creation.',
      outcomeHint: 'Open example',
      topics: [
        { index: '01', title: 'How to properly frame a task for AI' },
        { index: '02', title: 'Installing an AI Skill' },
        { index: '03', title: 'Working with an AI Skill' },
        {
          index: '04',
          title: 'AI Brain for Your Department',
          linkedProjectId: 'custom-ai-skill',
        },
        {
          index: '05',
          title: 'AI Document Audit',
          linkedProjectId: 'doc-audit-examples',
        },
        {
          index: '06',
          title: 'Deep Research',
          linkedProjectId: 'deep-research-case',
        },
        { index: '07', title: 'AI Video Creation' },
        {
          index: '08',
          title: 'Creating a Custom AI Skill',
          linkedProjectId: 'custom-ai-skill',
        },
        {
          index: '09',
          title: 'Creating a Custom AI Video',
          linkedProjectId: 'custom-ai-video',
        },
        {
          index: '10',
          title: 'Building a Custom Website',
          linkedProjectId: 'custom-website',
        },
      ],
    },
    portfolio: {
      title: 'Portfolio',
      subtitle:
        'Seven practical showcases for employers and clients: click any card to watch the voiced AI showcase film, explore document audit examples, AI Skills, Deep Research, and Front-end work.',
      viewDetailsLabel: 'Case details',
      openSiteLabel: 'Open site',
      contributionLabel: 'What was done',
      toolsLabel: 'Tools & Stack',
      statusLabel: 'Format',
      interactiveLabel: 'Visual Showcase',
      closeModalLabel: 'Close project details',
      projects: [
        {
          id: 'custom-ai-video',
          title: 'Voiced AI Showcase Film: "AI + Front-end in Action"',
          category: 'AI Video · Voiceover · Storytelling',
          status: '~25–30s Showreel · Google Flow',
          shortDescription:
            'A cohesive 25-second motion showreel: continuous camera push, hyper-detailed cinematic frames, kinetic graphics, and one uninterrupted human voiceover.',
          fullDescription:
            'A seamless ~25–30 second showcase film moving like an edited commercial reel: 12 hyper-detailed keyframes with parallax depth, optical slide-push transitions, kinetic typography overlays, and one continuous expressive voiceover track.',
          contribution:
            '25–30s showreel script pacing, 12 detailed keyframe direction, layered kinetic canvas graphics, and single-track voiceover synchronization.',
          tools: ['Google Flow'],
          imageSrc: '/assets/aistudio/WhatsApp_Image_2025-05-23_at_21.15.05_a42cc7e5.jpeg',
          imageAlt: 'Aidana Niyazalieva — AI Specialist & Front-end Developer showreel',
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
          id: 'doc-audit-examples',
          title: 'AI Document Audit & Verification (4 Cases)',
          category: 'AI Document Audit · Analytics',
          status: 'Sample Data Showcase',
          shortDescription:
            'Realistic sample audits of contracts, technical specs, budgets, and internal regulations spotting hidden risks and errors.',
          fullDescription:
            'Four illustrative cases built on fictional sample data demonstrating how I audit documents: checking logical consistency, timelines, arithmetic totals, and access permissions before signing or entering development.',
          contribution:
            'Audit verification matrix, prompt rules for clause comparison, and concise executive summaries.',
          tools: ['AI Document Audit', 'Deep Research', 'Risk Checklists'],
          imageSrc: '/src/assets/images/photo_doc_audit_real_1796448366034.jpg',
          imageAlt: 'Analyst desk with printed legal contracts, pen, and laptop',
          auditCases: [
            {
              id: 'contract',
              label: '1 · Supply Contract',
              documentType: 'Agreement No. 042-T (fictional company "Alpha-Tech")',
              sampleDataBadge: 'Sample data',
              inputExcerpt:
                'Clause 3.2: "Payment is due within 15 banking days after signing the acceptance act." Clause 7.1: "Penalty accrues from the 6th calendar day after shipment."',
              findings: [
                'Timeline conflict: penalty starts 6 days after shipment, before the payment deadline (15 banking days post-acceptance).',
                'Unit mismatch: one clause counts banking days while the other uses calendar days.',
              ],
              conclusion:
                'Executive takeaway: align Clause 7.1 with actual overdue status under Clause 3.2 and standardize day units.',
            },
            {
              id: 'spec',
              label: '2 · Technical Spec',
              documentType: 'Sample Spec for "Nordic Flow" Web Portal',
              sampleDataBadge: 'Sample data',
              inputExcerpt:
                'Section 2: "Guest role sees only the landing page." Section 5: "Public catalog filtering works without authentication." API failure handling is omitted.',
              findings: [
                'Access permission conflict between Section 2 and Section 5 for unauthenticated visitors.',
                'Missing loading indicators, empty filter views, and network error fallback rules.',
              ],
              conclusion:
                'Team takeaway: finalize Guest permissions and add UI fallback requirements before development starts.',
            },
            {
              id: 'budget',
              label: '3 · Vendor Estimate',
              documentType: 'Proposal No. 19-B for Module Build (sample case)',
              sampleDataBadge: 'Sample data',
              inputExcerpt:
                'Line 4: 4 screens × 12,000 = 48,000. Line 7: Responsive adaptation = 24,000. Header total states 84,000 without breakdown.',
              findings: [
                'Arithmetic discrepancy: line items sum to 72,000, while the quoted total is 84,000 (unexplained 12,000 gap).',
                'Missing tax clarification and post-QA revision limits in Line 7.',
              ],
              conclusion:
                'Takeaway: request an itemized recalculation and explicitly fix included revision rounds in the appendix.',
            },
            {
              id: 'regulation',
              label: '4 · Internal Regulation',
              documentType: 'Request Approval Policy (training sample)',
              sampleDataBadge: 'Sample data',
              inputExcerpt:
                'Step 2: "Department Lead checks budget in spreadsheet." Step 4: "Department Lead re-approves request after Legal with unchanged budget."',
              findings: [
                'Redundant sign-off loop by the same manager delays task launch by 1–2 days.',
                'No response SLA defined per workflow stage inside Bitrix.',
              ],
              conclusion:
                'Takeaway: remove duplicate Step 4 approval and enforce a 24-hour stage SLA inside the tracker.',
            },
          ],
        },
        {
          id: 'custom-ai-skill',
          title: 'Custom AI Skills & Department AI Brain',
          category: 'AI Skills · Prompt Engineering · Automation',
          status: '3 Skill Blueprints',
          shortDescription:
            'Structured AI Skills for teams: turning brief notes into clear specs, summarizing meetings, and answering policy questions.',
          fullDescription:
            'Three practical examples of AI Skill engineering: defining strict role boundaries, factual grounding rules, validation steps, and consistent output formatting.',
          contribution:
            'System instruction architecture, configuring a Department AI Brain around internal policies, and testing output consistency.',
          tools: ['AI Skills', 'Department AI Brain', 'Structured Output'],
          imageSrc: '/src/assets/images/project_ai_skill_1796447963883.jpg',
          imageAlt: 'Isometric diagram of an AI Skill processing pipeline',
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
          id: 'deep-research-case',
          title: 'Deep Research: Market & Tool Comparison',
          category: 'Deep Research · Business Analytics',
          status: 'Research Example (Sample Data)',
          shortDescription:
            'Structured investigation, source verification, and decision matrices that save leadership hours of manual search.',
          fullDescription:
            'Demonstrates my Deep Research workflow: instead of dozens of raw links, decision-makers receive a verified comparison matrix covering trade-offs, constraints, and an actionable pilot recommendation (built on illustrative sample criteria).',
          contribution:
            'Evaluation criteria design, cross-checking primary documentation, and executive decision formatting.',
          tools: ['Deep Research', 'Fact-Checking', 'Executive Briefs'],
          imageSrc: '/src/assets/images/course_audit_research_cover_1796449528403.jpg',
          imageAlt: 'Analytical brief and competitor comparison matrix on tablet',
          specTabs: [
            {
              id: 'scope',
              label: 'Criteria & Scope',
              summary: 'Goal: select a lightweight task tracker for a 12-person team (sample case).',
              highlights: [
                'Criterion 1: Kanban board, deadline tracking, and clear ownership.',
                'Criterion 2: clean mobile experience and 1-day onboarding.',
                'Criterion 3: transparent pricing and exportable leadership reports.',
              ],
            },
            {
              id: 'matrix',
              label: 'Comparison Matrix',
              summary: 'Evaluating 3 tool approaches while filtering out marketing claims.',
              highlights: [
                'Option A (lightweight board): fast setup, limited SLA reporting.',
                'Option B (structured portal with Bitrix-style workflows): strong deadline control, requires brief team onboarding.',
                'Option C (spreadsheet tracker): flexible, high risk of manual errors as tasks scale.',
              ],
            },
            {
              id: 'decision',
              label: 'Executive Recommendation',
              summary: 'Actionable choice paired with a 2-week pilot rollout plan.',
              highlights: [
                'Recommended Option B starting with a streamlined 4-column board.',
                'Prepared a 1-page bilingual quickstart guide for the team.',
              ],
            },
          ],
        },
        {
          id: 'frontend-ui-showcase',
          title: 'Front-end Engineering & UI Refactoring',
          category: 'Front-end · React · Angular · UI',
          status: 'Development Practice',
          shortDescription:
            'Refining existing front-end codebases, responsive layouts, modular components, and clean REST API integration.',
          fullDescription:
            'Highlights my hands-on Front-end engineering practice: unifying scattered UI into consistent component systems, fixing mobile responsiveness, optimizing rendering, and wiring typed REST API states.',
          contribution:
            'HTML/CSS/JS and React/Angular refactoring, responsive grid engineering, and keyboard accessibility.',
          tools: ['React', 'Angular', 'TypeScript', 'Tailwind / SCSS', 'REST API', 'Git'],
          imageSrc: '/src/assets/images/photo_frontend_workspace_1796448367491.jpg',
          imageAlt: 'Minimalist dark developer workstation with ultrawide monitor showing code',
          specTabs: [
            {
              id: 'components',
              label: 'Code & Components',
              summary: 'Clean modular architecture easy for engineering teams to maintain.',
              highlights: [
                'Extracting repeated cards, modals, and controls into reusable components.',
                'Separating localized copy and data models from view templates.',
                'Clean branching and commit discipline in Git.',
              ],
            },
            {
              id: 'responsive',
              label: 'Responsiveness & Speed',
              summary: 'Consistent UI from 375px phones to 1920px monitors without layout shift.',
              highlights: [
                'Eliminating horizontal overflow and clipped buttons on narrow screens.',
                'Honoring prefers-reduced-motion and visible keyboard focus indicators.',
              ],
            },
            {
              id: 'api',
              label: 'REST API & States',
              summary: 'Resilient data fetching with predictable user feedback.',
              highlights: [
                'Handling loading, empty, and network-error states gracefully.',
                'Strict TypeScript models guarding against missing API fields.',
              ],
            },
          ],
        },
        {
          id: 'cheksyz-jewelry',
          title: 'Cheksyz Jewelry',
          category: 'Front-end · UI/UX · E-Commerce',
          status: 'Live Website',
          shortDescription:
            'Bilingual jewelry e-commerce store designed in a Light Premium Minimalism aesthetic — catalog, search, filters, and product view.',
          fullDescription:
            'Live bilingual jewelry online store crafted in a Light Premium Minimalism style, spanning page architecture, catalog filtering, product cards, cart, wishlist, and seamless responsive navigation.',
          contribution:
            'UI/UX architecture, purchase flows, catalog information hierarchy, and front-end store implementation.',
          tools: ['Angular', 'TypeScript', 'SCSS'],
          demoUrl: 'https://aura-alpha-rose.vercel.app/',
          imageSrc: '/src/assets/images/project_cheksyz_jewelry_1796447963089.jpg',
          imageAlt: 'Minimalist luxury jewelry photography on travertine stone',
          specTabs: [
            {
              id: 'catalog',
              label: 'Catalog & Filters',
              summary: 'Effortless jewelry discovery without visual clutter.',
              highlights: [
                'Filtering by category, metal, collection, and price range.',
                'Instant sorting by popularity, newest arrivals, and price.',
                'Live search by item title and SKU preserving active language.',
              ],
            },
            {
              id: 'product',
              label: 'Product Card & Favorites',
              summary: 'Highlighting craftsmanship details and effortless sizing.',
              highlights: [
                'Macro gallery views, material composition, and ring size guide.',
                'One-click favorites toggle with persistent state.',
                'Curated matching pieces from the same collection.',
              ],
            },
            {
              id: 'ux',
              label: 'Bilingual UX',
              summary: 'Consistent RU/EN switching across every customer step.',
              highlights: [
                'Cart and wishlist remain intact when toggling interface language.',
                'Responsive layout from narrow phones (375px) to wide displays.',
                'Warm neutral palette emphasizing natural stone and metal tones.',
              ],
            },
          ],
        },
        {
          id: 'custom-website',
          title: 'Custom Web Project: Courses Platform (Cheksiz AI)',
          category: 'Front-end · Courses · Desktop / Tablet / Mobile',
          status: 'Live Website + Interactive Breakdown',
          shortDescription:
            'A creative courses platform for AI, Document Audit, and Front-end: live search & filters, goal selector, module progress tracker, study-plan builder, and Desktop / Tablet / Mobile views.',
          fullDescription:
            'Live deployed courses web project ("Cheksiz Academy") alongside an interactive embedded preview inside this portfolio. Visit the live deployed site directly or test Desktop (1280px), Tablet (768px), and Mobile (375px) responsive modes right here.',
          contribution:
            'Course platform information architecture, creative dark-editorial UI design, multi-breakpoint responsive layout (Desktop / Tablet / Mobile), interactive search/filters, module tracker, and study plan builder.',
          tools: ['React', 'TypeScript', 'Tailwind CSS', 'Tablet & Mobile UX', 'Interactive UI'],
          demoUrl: 'https://lime-course-compass.lovable.app/',
          imageSrc: '/src/assets/images/course_frontend_cover_1796449527875.jpg',
          imageAlt: 'Synchronized responsive courses website layout across desktop monitor, tablet, and smartphone',
          websitePreview: true,
          workBreakdown: [
            {
              step: '01',
              title: 'Information Architecture & User Flow',
              detail:
                'Structured the Cheksiz Academy platform around real learner flows: picking a career goal, filtering tracks, inspecting module syllabi, and assembling a study plan.',
            },
            {
              step: '02',
              title: 'Creative & Effective Visual Design',
              detail:
                'Applied a high-contrast dark palette with cyan and violet accents, clear visual card hierarchy without clutter, custom editorial course photography, and tabular numerals.',
            },
            {
              step: '03',
              title: 'Interactive Platform Functionality',
              detail:
                'Implemented a learning-goal matcher, keyword search, 4-category filters, interactive module completion checkboxes with a live progress bar, a study-plan builder, and a demo cohort request form.',
            },
            {
              step: '04',
              title: 'Tablet & Mobile Responsive Engineering',
              detail:
                'Added live viewport switching right inside the showcase: Desktop (1280px multi-column split), Tablet (768px 2-column grid & compact bar), and Mobile (375px single column with a working hamburger drawer).',
            },
            {
              step: '05',
              title: 'Accessibility & Code Quality',
              detail:
                'Semantic HTML landmarks, keyboard-focus states, zero horizontal overflow across breakpoints, and strictly typed localized TypeScript course schemas.',
            },
          ],
          specTabs: [
            {
              id: 'architecture',
              label: 'Implemented Site Sections',
              summary: 'Cohesive flow from goal selection to customized course enrollment.',
              highlights: [
                'Adaptive top bar with live saved-course counter and mobile drawer menu.',
                'Hero block with interactive learner goal matching across 3 profiles.',
                '4-track course catalog with instant category filtering and keyword search.',
              ],
            },
            {
              id: 'responsive',
              label: 'Breakpoints: Desktop · Tablet · Mobile',
              summary: 'Verified layouts across wide desktops, 768px tablets, and 375px smartphones.',
              highlights: [
                'Desktop (1280px): 12-column hero split, 2-column study planner, full horizontal navigation.',
                'Tablet (768px): balanced 2-column course grid with zero button wrapping.',
                'Mobile (375px): single-column flow, collapsible drawer navigation, and ≥40px touch targets.',
              ],
            },
          ],
        },
      ],
    },
    experience: {
      title: 'Work Experience',
      subtitle:
        'Hands-on background spanning front-end improvements, generative AI production, and IT infrastructure support.',
      items: [
        {
          role: 'AI & Front-end Specialist',
          organization: 'Freelancer',
          period: '2022 — Present',
          responsibilities: [
            'Developing intelligent data-analysis workflows using Fusion Brain',
            'Creating media content and visualizations with Gen-2, Runway, and Pika',
            'Generating illustrations and graphics using DALL·E and Stable Diffusion',
            'Drafting and preparing copy with Rytr',
            'Improving existing Front-end codebases using HTML, CSS, JavaScript, and React',
          ],
        },
        {
          role: 'IT Specialist — Internship',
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
            'Managing tasks and tracking deadlines in Bitrix',
            'Preparing analytical and operational reports',
            'Communicating with clients via social media channels',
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
          program: 'Practical Artificial Intelligence Training',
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
          title: '2nd Place — International "Global IT Challenge"',
          detail: 'South Korea',
        },
        {
          date: '2021',
          title: '"Programmer Ayymdar 2" Front-end Development Program',
          detail: 'Awarded a Letter of Appreciation for successful idea implementation',
        },
        {
          date: 'Nov 12 & 14, 2021',
          title: '"Digital Skills Kyrgyzstan 2021"',
          detail: 'Participated as a Web Technologies Expert',
        },
      ],
    },
    contacts: {
      title: 'Have a task or an interesting project? Let’s discuss.',
      description:
        'Open to professional conversations, challenging tasks, and collaboration opportunities. Reach out via any channel below.',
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
  },
};
