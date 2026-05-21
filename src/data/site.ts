export type PackageKey = "start" | "growth" | "flagship" | "vibe";

export const brand = {
  name: "Lunera Studio",
  shortName: "Lunera",
  siteUrl: "https://lunera.studio",
  tagline: "Разработка сайтов в Бресте и по Беларуси: сильный дизайн, структура продаж и AI-ready решения.",
  description:
    "Lunera Studio — разработка сайтов в Бресте и по всей Беларуси: многостраничные сайты под ключ, landing page, AI-функции, SEO-ready структура, скорость и редкий визуал для бизнеса.",
  region: "Брест и Беларусь",
};

export const navigation = [
  { href: "/services", label: "Услуги" },
  { href: "/pricing", label: "Пакеты" },
  { href: "/cases", label: "Кейсы" },
  { href: "/labs", label: "Labs" },
  { href: "/brief", label: "Бриф" },
  { href: "/blog", label: "Блог" },
  { href: "/contact", label: "Контакт" },
] as const;

export const heroStats = [
  { value: "1–2", label: "сильных проекта в месяц" },
  { value: "4", label: "продукта с понятной логикой" },
  { value: "от 3 500 BYN", label: "старт адекватного проекта" },
  { value: "Брест + РБ", label: "рынок первой версии" },
] as const;

export const proofStrip = [
  "разработка сайтов в Бресте",
  "многостраничные сайты по Беларуси",
  "AI-ready архитектура",
  "скорость и SEO на старте",
  "glassmorphism и product-feel",
  "brief без хаоса",
] as const;

export const serviceCards = [
  {
    href: "/premium-websites",
    eyebrow: "Флагман",
    title: "Многостраничные сайты под ключ",
    text: "Сайты для бизнеса в Бресте и по Беларуси: структура услуг, кейсы, воронка, SEO и дорогой визуальный образ.",
    points: ["позиционирование", "дизайн", "анимации", "SEO-ready"],
  },
  {
    href: "/website-with-ai",
    eyebrow: "Апселл",
    title: "Сайт + AI-функция",
    text: "AI-консультант, smart brief, калькулятор или подбор, который помогает снижать нагрузку на общение и повышать чек.",
    points: ["AI-ассистент", "квиз", "автоматизация", "конверсия"],
  },
  {
    href: "/vibe-concepts",
    eyebrow: "Быстрый вход",
    title: "Vibe concept",
    text: "Платный быстрый концепт для тех, кому нужен сильный первый экран, стиль и интерактив до запуска большого сайта.",
    points: ["быстрый старт", "concept", "prototype", "low-risk"],
  },
  {
    href: "/pricing",
    eyebrow: "Повторный доход",
    title: "Support & growth",
    text: "Поддержка сайта, новые посадочные страницы, контент, SEO-рост и доработка AI-функций после запуска.",
    points: ["retainer", "контент", "growth", "итерации"],
  },
] as const;

export const packages = [
  {
    key: "start" as const,
    name: "Start",
    price: "от 3 500 BYN",
    duration: "2–3 недели",
    bestFor: "малый бизнес, эксперты, услуги",
    summary: "Стартовый сайт с сильной упаковкой, аккуратным визуалом и базовой SEO-структурой для Бреста и Беларуси.",
    bullets: [
      "лендинг или компактный сайт",
      "ядро оффера и смысла",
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
    summary: "Главный пакет для бизнеса, которому нужен продающий сайт с несколькими страницами, стеклянным дизайном, контентом и growth-логикой.",
    bullets: [
      "многостраничная структура",
      "контент под услуги и SEO",
      "кейсы, CTA и фильтры лидов",
      "одна smart-функция внутри сайта",
    ],
    cta: "/pricing",
    accent: "glow",
  },
  {
    key: "flagship" as const,
    name: "Flagship",
    price: "от 14 000 BYN",
    duration: "6–10 недель",
    bestFor: "бренды, которым нужен дорогой digital-образ",
    summary: "Премиум-уровень: product-feel, motion, narrative-секции, AI-ready слои и запас по росту на рынок Беларуси и дальше.",
    bullets: [
      "уникальная creative direction",
      "motion и narrative-секции",
      "несколько воронок под услуги",
      "ростовая архитектура и масштабирование",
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
    summary: "Один экран, один сильный сценарий или demo-механика, чтобы быстро показать, как сайт может выглядеть и работать дороже.",
    bullets: [
      "hero-концепт",
      "smart demo",
      "интерактивный прототип",
      "дорожная карта большого сайта",
    ],
    cta: "/vibe-concepts",
    accent: "outline",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Бриф до созвона",
    text: "Клиент проходит Strategy Assistant и сразу даёт контекст: нишу, бюджет, сроки и ожидания.",
  },
  {
    step: "02",
    title: "Структура продаж",
    text: "Сначала собирается логика сайта: оффер, доверие, сегменты услуг, SEO-страницы и точки заявки.",
  },
  {
    step: "03",
    title: "Дизайн и стекло",
    text: "Визуал, glassmorphism, motion и кнопки усиливают ощущение дорогого digital-продукта.",
  },
  {
    step: "04",
    title: "Релиз и рост",
    text: "После запуска можно наращивать посадочные страницы, блог, AI-функции и конверсионные улучшения.",
  },
] as const;

export const nicheFocus = [
  {
    title: "Сервисный бизнес в Бресте",
    text: "Салоны, студии, частные клиники, интерьер, консалтинг, юридические услуги и локальный бизнес, которому нужен доверительный сайт.",
  },
  {
    title: "Эксперты и обучение по РБ",
    text: "Курсы, школы, наставники и образовательные продукты, которым нужен сильный digital-вид и понятная структура продаж.",
  },
  {
    title: "Digital-first бренды",
    text: "Стартапы, SaaS, AI-продукты и новые сервисы, где сайт должен ощущаться как современный продукт, а не визитка на шаблоне.",
  },
] as const;

export const aiFeatures = [
  "AI-консультант по услуге или продукту",
  "smart brief для отбора клиентов",
  "калькулятор диапазона бюджета",
  "подбор формата сайта под бизнес",
  "умная FAQ-зона вместо лишних переписок",
  "персонализированные CTA и маршруты",
] as const;

export const labs = [
  {
    title: "Strategy Assistant",
    label: "lead qualification",
    text: "Интерактивный сценарий, который помогает понять пакет, бюджетный диапазон и следующий шаг без созвона.",
  },
  {
    title: "Pricing Signal",
    label: "budget framing",
    text: "Механика, которая показывает не только цену, но и логику, почему хороший сайт не может стоить как шаблон.",
  },
  {
    title: "Story Motion Layer",
    label: "visual authority",
    text: "Набор motion-паттернов и стеклянных элементов, которые делают сайт более дорогим на уровне восприятия.",
  },
  {
    title: "Intent Routing",
    label: "conversion system",
    text: "Маршрутизация посетителя по CTA в зависимости от задачи, бюджета и зрелости проекта.",
  },
] as const;

export const caseStudies = [
  {
    slug: "brest-service-business",
    title: "Сайт услуг в Бресте с упором на доверие, локальное SEO и заявки",
    niche: "локальный сервисный бизнес",
    challenge: "Старый сайт не объяснял, почему услуга стоит дороже среднего, и терял заявки из поиска.",
    solution: "Пересобрана структура, добавлены proof-блоки, локальные сигналы доверия, CTA и страницы под коммерческий интент.",
    result: "Более тёплые заявки, меньше случайных обращений и более сильное восприятие бренда на локальном рынке.",
    stack: ["Next.js 16", "React 19", "Tailwind 4", "Vercel"],
  },
  {
    slug: "website-with-assistant",
    title: "Коммерческий сайт с AI-консультантом вместо лишних созвонов",
    niche: "digital-first бренд",
    challenge: "Клиенты задавали одни и те же вопросы и не могли быстро понять, какой пакет им нужен.",
    solution: "Интегрирован smart-сценарий выбора решения с рекомендацией пакета и подготовкой summary для заявки.",
    result: "Часть общения снята до первого контакта, а лид приходит уже структурированным.",
    stack: ["Next.js 16", "Server-first UI", "AI-ready logic"],
  },
  {
    slug: "education-product-launch",
    title: "Запуск образовательного сайта с редким визуалом и SEO-базой",
    niche: "образование",
    challenge: "Нужен был сайт, который выглядит как продукт, а не как очередной курс на шаблоне.",
    solution: "Сделан editorial startup-вид, отдельные страницы под офферы, FAQ, тарифы, кейсы и будущий блог.",
    result: "Продукт воспринимается дороже, а сайт готов к росту через статьи, посадочные и новые функции.",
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
    slug: "website-cost-brest-belarus",
    tag: "Цена",
    title: "Сколько стоит сайт для бизнеса в Бресте и по Беларуси в 2026 году",
    excerpt: "Как смотреть на бюджет трезво и почему дешёвый сайт часто обходится дороже в итоге.",
  },
  {
    slug: "expensive-vs-cheap-site",
    tag: "Позиционирование",
    title: "Чем дорогой сайт отличается от дешёвого на самом деле",
    excerpt: "Не про пиксели, а про доверие, структуру, воронку, SEO и ощущение уровня продукта.",
  },
  {
    slug: "when-business-needs-ai",
    tag: "AI",
    title: "Когда бизнесу действительно нужен AI на сайте",
    excerpt: "Где AI снимает нагрузку, а где это просто модная, но бесполезная функция.",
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
    excerpt: "Service pages, case pages, blog pages и CTA, которые работают и для Бреста, и для всей Беларуси.",
  },
  {
    slug: "vibe-concept",
    tag: "Продукт",
    title: "Что такое vibe concept и зачем платить за него до большого запуска",
    excerpt: "Почему быстрый концепт-спринт экономит деньги и помогает принять решение быстрее.",
  },
] as const;

export const faqs = [
  {
    q: "Можно ли работать полностью удалённо?",
    a: "Да. Базовый процесс remote-first: Strategy Assistant, brief, асинхронные комментарии и редкий созвон только для тёплого лида или дорогого проекта.",
  },
  {
    q: "Почему вы сразу показываете порог по бюджету?",
    a: "Это помогает отсеять случайные запросы. Хороший сайт для бизнеса в Бресте или по Беларуси должен быть окупаемым активом, а не дешёвой заготовкой ради галочки.",
  },
  {
    q: "Если мне нужен только один экран или идея?",
    a: "Для этого есть Vibe Concept. Это аккуратный входной продукт, который даёт сильный экран, demo-механику и направление для большого запуска.",
  },
  {
    q: "Вы делаете SEO и поддержку после релиза?",
    a: "Да. После запуска можно продолжать через growth support: посадочные страницы, контент, блог, AI-фишки и улучшение конверсии.",
  },
] as const;

export const contactChannels = {
  email: "hello@lunera.studio",
  telegram: "@lunera_studio",
  telegramUrl: "https://t.me/lunera_studio",
  city: "Брест · работа по всей Беларуси",
};

export const assistantStorageKey = "lunera-strategy-assistant";

export const assistantQuestions = [
  {
    id: "goal",
    title: "Какая задача у сайта сейчас главная?",
    options: [
      {
        label: "Нужен сильный сайт для продаж и доверия",
        description: "Нужен основной коммерческий сайт под услуги или продукт.",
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
