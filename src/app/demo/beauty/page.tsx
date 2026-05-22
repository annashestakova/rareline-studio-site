import Link from "next/link";

const services = [
  {
    title: "Наращивание волос",
    text: "Подбор длины, объема и техники под ваш образ, ритм жизни и желаемый результат.",
  },
  {
    title: "Коррекция",
    text: "Аккуратное обновление работы, чтобы прическа оставалась естественной и комфортной.",
  },
  {
    title: "Консультация",
    text: "Помогу понять, какой формат подойдет именно вам, сколько это займет и как будет выглядеть.",
  },
] as const;

const benefits = [
  "Натуральный визуальный результат",
  "Понятная запись и консультация до визита",
  "Мягкая женственная подача без перегруза",
  "Удобно смотреть с телефона",
] as const;

const proofs = [
  { value: "1:1", label: "личная работа с клиентом" },
  { value: "до 2 ч", label: "на базовый визит" },
  { value: "онлайн", label: "запись и консультация" },
] as const;

export default function BeautyDemoPage() {
  return (
    <main className="beauty-demo">
      <section className="beauty-hero">
        <div className="beauty-shell beauty-hero-grid">
          <div className="beauty-copy">
            <p className="beauty-kicker">demo concept · beauty site</p>
            <h1>Нежный beauty-сайт для записи, доверия и красивой подачи услуги.</h1>
            <p className="beauty-lead">
              Демо показывает, как может выглядеть современный сайт мастера:
              мягкий визуал, понятная запись, блоки доверия и структура, которая
              помогает клиенту решиться на визит.
            </p>
            <div className="beauty-actions">
              <Link className="button button-signal button-glow" href="/contact">
                Хочу такой сайт
              </Link>
              <Link className="button button-ghost button-glass" href="/brief">
                Обсудить под свою нишу
              </Link>
            </div>
            <div className="beauty-proof-grid">
              {proofs.map((item) => (
                <article className="beauty-proof-card" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="beauty-visual">
            <div className="beauty-portrait-card">
              <div className="beauty-portrait-glow" aria-hidden="true" />
              <div className="beauty-portrait-frame">
                <div className="beauty-portrait-photo" />
              </div>
            </div>
            <div className="beauty-note beauty-note-top">
              <span>feel</span>
              <strong>Спокойный премиальный образ</strong>
            </div>
            <div className="beauty-note beauty-note-bottom">
              <span>goal</span>
              <strong>Сайт должен вести к записи, а не просто нравиться</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="beauty-section">
        <div className="beauty-shell">
          <div className="beauty-heading">
            <p className="beauty-kicker">услуги</p>
            <h2>Первый экран ведет в услугу, а не заставляет искать смысл по странице.</h2>
          </div>
          <div className="beauty-card-grid">
            {services.map((item) => (
              <article className="beauty-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="beauty-section">
        <div className="beauty-shell beauty-story-grid">
          <div className="beauty-story-panel">
            <p className="beauty-kicker">почему такой формат работает</p>
            <h2>Для beauty-ниши важны эмоция, доверие и ощущение аккуратного сервиса.</h2>
            <p>
              Здесь сайт не выглядит как шаблонный салонный лендинг. Он помогает
              показать стиль мастера, снять тревожность клиента и мягко довести
              до записи.
            </p>
          </div>
          <div className="beauty-list-panel">
            <ul className="beauty-list">
              {benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="beauty-section">
        <div className="beauty-shell beauty-cta">
          <p className="beauty-kicker">next</p>
          <h2>Это только первая страница демо. Дальше можно собрать услуги, цены, FAQ и запись.</h2>
          <p>
            Такой формат подойдет мастеру, студии или beauty-услуге, где важно
            красиво показать результат и не потерять клиента на первом касании.
          </p>
          <div className="beauty-actions">
            <Link className="button button-signal button-glow" href="/contact">
              Заказать похожий проект
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
