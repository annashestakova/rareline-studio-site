export type PackageKey = "start" | "growth" | "flagship" | "vibe";

export const brand = {
  name: "Rareline Studio",
  shortName: "Rareline",
  siteUrl: "https://rareline.studio",
  tagline: "Сайты, которые выглядят как startup-продукт и продают без хаоса.",
  description:
    "Rareline Studio проектирует и собирает дорогие сайты под ключ для бизнеса в Беларуси: сильная структура, редкий визуал, AI-функции, скорость и SEO-ready фундамент.",
  region: "Беларусь",
};

export const navigation = [
  { href: "/services", label: "Услуги" },
  { href: "/pricing", label: "Пакеты" },
  { href: "/cases", label: "Кейсы" },
  { href: "/labs", label: "Labs" },
  { href: "/brief", label: "Strategy Assistant" },
  { href: "/blog", label: "Блог" },
  { href: "/contact", label: "Контакт" },
] as const;

export const heroStats = [
  { value: "1–2", label: "сильных проекта в месяц" },
  { value: "4", label: "продукта вместо россыпи услуг" },
  { value: "BYN 3.5k+", label: "разумный входной порог" },
  { value: "remote-first", label: "минимум лишних созвонов" },
] as const;

export const proofStrip = [
  "premium многостраничники",
  "AI-ready архитектура",
  "скорость и SEO на старте",
  "редкий визуал без шаблона",
  "структура под продажи",
  "brief без хаоса",
] as const;

export const serviceCards = [
  {
    href: "/premium-websites",
    eyebrow: "Флагман",
    title: "Premium websites",
    text: "Многостраничные сайты под ключ для бизнеса, которому нужен дорогой digital-вид и сильная структура продаж.",
    points: ["позиционирование", "дизайн", "анимации", "SEO-ready"],
  },
  {
    href: "/website-with-ai",
    eyebrow: "Апселл",
    title: "Website + AI",
    text: "AI-консультанты, smart brief, калькуляторы и интерактивные помощники, которые снимают часть нагрузки с менеджера.",
    points: ["AI-ассистент", "квиз", "автоматизация", "higher чек"],
  },
  {
    href: "/vibe-concepts",
    eyebrow: "Быстрый вход",
    title: "Vibe concept",
    text: "Платный концепт-спринт: один сильный экран, demo-механика или интерактивный прототип до большого запуска.",
    points: ["быстрый старт", "proof of taste", "low-risk"],
  },
  {
    href: "/pricing",
    eyebrow: "Повторный доход",
    title: "Growth support",
    text: "Поддержка, новые посадочные, SEO-рост, улучшение конверсии и новые AI-фишки после релиза.",
    points: ["retainer", "контент", "growth", "итерации"],
  },
] as const;

export const packages = [
  {
    key: "start" as const,
    name: "Start",
    price: "от 3 500 BYN",
    duration: "2–3 недели",
    bestFor: "малый бизнес, услуги, персональные бренды",
    summary: "Сильный стартовый сайт без мусора: базовая стратегия, редкий визуал, понятная структура и готовность к дальнейшему росту.",
    bullets: [
      "лендинг или компактный многостраничник",
      "ядро смысла и оффера",
      "дизайн-система v1",
      "адаптив и базовое SEO",
    ],
    cta: "/brief",
    accent: "soft",
  },
  {
    key: "growth" as const,
    name: "Growth",
    price: "от 7 500 BYN",
    duration: "4–6 недель",
    bestFor: "основной коммерческий пакет",
    summary: "Главный рабочий пакет для бизнеса, который хочет сайт как продукт: продажи, доверие, контентные входы и масштабируемая архитектура.",
    bullets: [
      "многостраничная структура",
      "контент под услуги и SEO",
      "кейсы, CTA, фильтры лидов",
      "интеграция одного smart-сценария",
    ],
    cta: "/pricing",
    accent: "glow",
  },
  {
    key: "flagship" as const,
    name: "Flagship",
    price: "от 14 000 BYN",
    duration: "6–10 недель",
    bestFor: "бренды, которым нужен сильный digital-образ",
    summary: "Премиум-уровень: сложная структура, motion, продуктовый визуал, AI-ready слои и запас по росту под Беларусь и РФ.",
    bullets: [
      "уникальная creative direction",
      "motion и narrative-секции",
      "несколько воронок под услуги",
      "подготовка под growth и апселлы",
    ],
    cta: "/contact",
    accent: "signal",
  },
  {
    key: "vibe" as const,
    name: "Vibe Concept",
    price: "от 1 200 BYN",
    duration: "3–5 дней",
    bestFor: "быстрый вход без большого риска",
    summary: "Точечный концепт: 1 экран, 1 demo-механика или 1 сценарий, который показывает, как ваш сайт может выглядеть и работать дороже.",
    bullets: [
      "hero-концепт",
      "smart demo",
      "интерактивный прототип",
      "дорожная карта большого запуска",
    ],
    cta: "/vibe-concepts",
    accent: "outline",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Фильтр до разговора",
    text: "Клиент проходит Strategy Assistant и приходит уже с понятной задачей, бюджетом и ожиданиями.",
  },
  {
    step: "02",
    title: "Стратегия и структура",
    text: "Сначала собирается логика продаж, смысл и продуктовая архитектура, а не случайные блоки.",
  },
  {
    step: "03",
    title: "Визуал и поведение",
    text: "Дизайн, motion и интерактив поддерживают цену продукта, а не отвлекают от неё.",
  },
  {
    step: "04",
    title: "Релиз и рост",
    text: "После запуска сайт получает growth-слой: новые страницы, AI-функции и улучшение конверсии.",
  },
] as const;

export const nicheFocus = [
  {
    title: "Сервисный бизнес",
    text: "Студии, салоны, частные клиники, интерьер, консалтинг, юридические и B2B-услуги.",
  },
  {
    title: "Эксперты и образование",
    text: "Школы, наставники, курсы, методологи и продукты, которым нужен дорогой digital-вид и ясная упаковка.",
  },
  {
    title: "Digital-first бренды",
    text: "Стартапы, SaaS, AI-продукты и новые бренды, где сайт должен выглядеть как современный продукт, а не визитка.",
  },
] as const;

export const aiFeatures = [
  "AI-консультант по услуге или продукту",
  "smart brief, который квалифицирует клиента",
  "калькулятор диапазона бюджета",
  "подбор решения под тип бизнеса",
  "умная FAQ-зона вместо бесконечных переписок",
  "персонализированные CTA и маршруты",
] as const;

export const labs = [
  {
    title: "Strategy Assistant",
    label: "lead qualification",
    text: "Интерактивный сценарий, который определяет пакет, бюджетный диапазон и следующий шаг без созвона.",
  },
  {
    title: "Pricing Signal",
    label: "budget framing",
    text: "Механика, которая показывает клиенту не только цену, но и стоимость неоптимального решения.",
  },
  {
    title: "Story Motion Layer",
    label: "visual authority",
    text: "Набор motion-паттернов, которые добавляют продуктовый вайб без перегруза скорости.",
  },
  {
    title: "Intent Routing",
    label: "conversion system",
    text: "Маршрутизация посетителя по разным CTA в зависимости от зрелости, бюджета и задачи.",
  },
] as const;

export const caseStudies = [
  {
    slug: "atelier-growth",
    title: "Сайт для сервисного бренда с упором на доверие и заявки",
    niche: "сервисный бизнес",
    challenge: "Старый сайт выглядел дёшево и не объяснял, почему услуга стоит дороже среднего.",
    solution: "Пересобрана структура, добавлены proof-блоки, visual narrative и этапы работы без хаоса.",
    result: "Более тёплые заявки, меньше лишних сообщений, ясное позиционирование и рост среднего чека.",
    stack: ["Next.js 16", "React 19", "Tailwind 4", "Vercel"],
  },
  {
    slug: "ai-consultant",
    title: "Коммерческий сайт с AI-консультантом вместо лишних созвонов",
    niche: "digital-first бренд",
    challenge: "Клиенты задавали одни и те же вопросы и не могли быстро выбрать нужный пакет.",
    solution: "Интегрирован smart-сценарий выбора решения с рекомендацией пакета и подготовкой brief summary.",
    result: "Часть общения снята до первого контакта, а лид приходит уже структурированным.",
    stack: ["Next.js 16", "Server-first UI", "AI-ready logic"],
  },
  {
    slug: "education-launch",
    title: "Запуск образовательного продукта с редким визуалом и SEO-базой",
    niche: "образование",
    challenge: "Нужен был сайт, который выглядит как современный продукт, а не как курс на шаблоне.",
    solution: "Сделан editorial startup-вид, отдельные страницы под офферы, FAQ, тарифы и контентные входы.",
    result: "Продукт воспринимается дороже, а сайт готов к росту через статьи, кейсы и новые посадочные.",
    stack: ["App Router", "Metadata", "Performance-first"],
  },
] as const;

export const pricingMatrix = [
  {
    feature: "Стратегия и упаковка",
    values: ["база", "углублённо", "полный уровень", "точечно"],
  },
  {
    feature: "Структура страниц",
    values: ["1–4 экрана / страницы", "многостранично", "сложная система", "1 экран"],
  },
  {
    feature: "AI / smart-механика",
    values: ["опция", "1 сценарий", "несколько сценариев", "demo"],
  },
  {
    feature: "Motion и narrative",
    values: ["минимум", "умеренно", "премиум-слой", "точечно"],
  },
  {
    feature: "Growth-ready архитектура",
    values: ["частично", "да", "максимально", "нет"],
  },
] as const;

export const blogPosts = [
  {
    slug: "website-cost-belarus",
    tag: "Цена",
    title: "Сколько стоит сайт для бизнеса в Беларуси в 2026 году",
    excerpt: "Как смотреть на бюджет трезво и почему дешёвый сайт часто дороже в итоге.",
  },
  {
    slug: "expensive-vs-cheap-site",
    tag: "Позиционирование",
    title: "Чем дорогой сайт отличается от дешёвого на самом деле",
    excerpt: "Не про пиксели, а про доверие, структуру, воронку и ощущение уровня продукта.",
  },
  {
    slug: "when-business-needs-ai",
    tag: "AI",
    title: "Когда бизнесу действительно нужен AI на сайте",
    excerpt: "Где AI снимает нагрузку, а где это просто бесполезная игрушка.",
  },
  {
    slug: "site-without-calls",
    tag: "Процесс",
    title: "Как продавать через сайт с минимумом созвонов",
    excerpt: "Фильтры, пакеты, квизы и smart brief вместо бесконечных переписок.",
  },
  {
    slug: "seo-pages-that-sell",
    tag: "SEO",
    title: "Какие страницы нужны сайту, чтобы и индексироваться, и продавать",
    excerpt: "Service pages, case pages, blog pages и правильные CTA без распыления.",
  },
  {
    slug: "vibe-concept",
    tag: "Продукт",
    title: "Что такое vibe concept и зачем платить за него до большого запуска",
    excerpt: "Почему быстрый концепт-спринт экономит деньги и помогает быстрее принять решение.",
  },
] as const;

export const faqs = [
  {
    q: "Можно ли работать совсем без встреч?",
    a: "Да. Базовый процесс remote-first: Strategy Assistant, brief, асинхронные комментарии, редкий созвон только с тёплым лидом или для дорогих проектов.",
  },
  {
    q: "Почему на сайте есть порог по бюджету?",
    a: "Порог нужен, чтобы проект был прибыльным и управляемым. Иначе сайт станет потоком дешёвых задач, а не студией с сильным продуктом.",
  },
  {
    q: "Если нужен только один экран или идея?",
    a: "Для этого есть Vibe Concept. Он помогает быстро проверить направление и не входить в большой запуск вслепую.",
  },
  {
    q: "Вы делаете SEO и поддержку после релиза?",
    a: "Да. После запуска можно продолжать через growth support: новые посадочные, контент, AI-фишки и улучшение конверсии.",
  },
] as const;

export const contactChannels = {
  email: "hello@rareline.studio",
  telegram: "@rareline_studio",
  telegramUrl: "https://t.me/rareline_studio",
  city: "Работа по всей Беларуси",
};

export const assistantStorageKey = "rareline-strategy-assistant";

export const assistantQuestions = [
  {
    id: "goal",
    title: "Какая задача у сайта сейчас главная?",
    options: [
      {
        label: "Нужен сильный сайт для продаж и доверия",
        description: "Хотим основной коммерческий сайт под услуги или продукт.",
        weights: { start: 2, growth: 4, flagship: 4, vibe: 0 },
      },
      {
        label: "Нужен дорогой digital-образ и рост чека",
        description: "Сайт должен ощущаться как продукт и усиливать бренд.",
        weights: { start: 0, growth: 3, flagship: 5, vibe: 1 },
      },
      {
        label: "Хочу быстро проверить идею или визуал",
        description: "Пока нужен не весь сайт, а сильный стартовый концепт.",
        weights: { start: 1, growth: 1, flagship: 0, vibe: 5 },
      },
    ],
  },
  {
    id: "scope",
    title: "Какой объём нужен?",
    options: [
      {
        label: "Компактный запуск",
        description: "Лендинг или небольшой сайт без перегруза.",
        weights: { start: 5, growth: 2, flagship: 0, vibe: 2 },
      },
      {
        label: "Многостраничная система",
        description: "Несколько услуг, кейсы, контентные входы и SEO-структура.",
        weights: { start: 1, growth: 5, flagship: 4, vibe: 0 },
      },
      {
        label: "Нужен премиум-уровень и сложное поведение",
        description: "Не только структура, но и motion, narrative и product-feel.",
        weights: { start: 0, growth: 2, flagship: 6, vibe: 1 },
      },
    ],
  },
  {
    id: "budget",
    title: "Какой диапазон бюджета выглядит реалистично?",
    options: [
      {
        label: "До 4 000 BYN",
        description: "Нужен сдержанный запуск без большого объёма.",
        weights: { start: 5, growth: 1, flagship: 0, vibe: 3 },
      },
      {
        label: "4 000–10 000 BYN",
        description: "Готовы инвестировать в воронку, структуру и хороший визуал.",
        weights: { start: 2, growth: 5, flagship: 2, vibe: 1 },
      },
      {
        label: "10 000+ BYN",
        description: "Нужен продуктовый уровень и запас по масштабированию.",
        weights: { start: 0, growth: 2, flagship: 6, vibe: 0 },
      },
    ],
  },
  {
    id: "speed",
    title: "Насколько быстро нужен первый результат?",
    options: [
      {
        label: "Нужен быстрый вход за несколько дней",
        description: "Сначала хочется увидеть направление и demo.",
        weights: { start: 1, growth: 0, flagship: 0, vibe: 6 },
      },
      {
        label: "Нормальный темп, главное качество",
        description: "Лучше сделать сильнее, чем торопиться без системы.",
        weights: { start: 2, growth: 4, flagship: 4, vibe: 1 },
      },
      {
        label: "Можно идти в премиум-ритме",
        description: "Готовы проходить стратегию, дизайн и ростовую архитектуру.",
        weights: { start: 0, growth: 2, flagship: 5, vibe: 0 },
      },
    ],
  },
  {
    id: "automation",
    title: "Нужна ли smart-функция на сайте?",
    options: [
      {
        label: "Да, хочу снять часть общения",
        description: "Нужен AI-консультант, smart brief, калькулятор или подбор.",
        weights: { start: 0, growth: 4, flagship: 5, vibe: 2 },
      },
      {
        label: "Пока не знаю, но интересно",
        description: "Открыты к AI-фишке, если она помогает продажам.",
        weights: { start: 1, growth: 3, flagship: 3, vibe: 2 },
      },
      {
        label: "Нет, сейчас важна база",
        description: "Нужен сильный сайт без дополнительной логики.",
        weights: { start: 4, growth: 2, flagship: 1, vibe: 1 },
      },
    ],
  },
] as const;
