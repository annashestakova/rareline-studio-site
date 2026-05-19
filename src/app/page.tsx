import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { StrategyAssistant } from "@/components/StrategyAssistant";
import {
  aiFeatures,
  blogPosts,
  caseStudies,
  faqs,
  heroStats,
  nicheFocus,
  packages,
  processSteps,
  proofStrip,
  serviceCards,
} from "@/data/site";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">startup-style studio for belarus</p>
            <h1>Фиолетовый вайб. Дорогой вид. Сайт, который продаёт без суеты.</h1>
            <p className="hero-description">
              Rareline Studio собирает сайты под ключ для бизнеса в Беларуси:
              с сильным визуалом, понятной воронкой, product-feel, SEO-ready
              архитектурой и smart-функциями, которые снимают часть общения.
            </p>
            <div className="hero-actions">
              <Link className="button button-signal" href="/brief">
                Подобрать решение
              </Link>
              <Link className="button button-ghost" href="/pricing">
                Посмотреть пакеты
              </Link>
            </div>
            <div className="hero-promise-row">
              <div className="hero-promise-card">
                <strong>Редкий визуал</strong>
                <span>Не шаблонный SaaS, а живой и дорогой startup-style.</span>
              </div>
              <div className="hero-promise-card">
                <strong>Меньше общения</strong>
                <span>Квиз, brief и smart-маршруты берут на себя часть рутины.</span>
              </div>
            </div>
            <div className="stat-grid">
              {heroStats.map((item) => (
                <div className="stat-card" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-side">
            <div className="hero-visual">
              <div className="hero-orb hero-orb-left" aria-hidden="true" />
              <div className="hero-orb hero-orb-right" aria-hidden="true" />
              <div className="hero-image-shell">
                <Image
                  src="/hero/hero-main-purple.png"
                  alt="Фиолетовый концепт баннера студии по созданию сайтов"
                  fill
                  priority
                  sizes="(max-width: 980px) 100vw, 42vw"
                  className="hero-image"
                />
              </div>
              <div className="hero-floating-note hero-floating-note-top">
                <span className="note-kicker">visual direction</span>
                <strong>Фиолетовый banner-first подход</strong>
                <p>Герой экрана задаёт характер, а остальной сайт поддерживает его пастельными слоями.</p>
              </div>
              <div className="hero-floating-note hero-floating-note-bottom">
                <span className="note-kicker">sales logic</span>
                <strong>Сайт фильтрует клиента до разговора</strong>
                <p>Strategy Assistant, пакетная логика и страницы услуг переводят лид в понятный следующий шаг.</p>
              </div>
            </div>
            <div className="hero-display hero-display-pastel">
              <div className="hero-signal-line">
                <span>design fragments</span>
                <span className="hero-signal-pill">pastel + glow</span>
              </div>
              <div className="hero-fragments-grid">
                <article className="hero-fragment-card">
                  <div className="hero-fragment-media">
                    <Image
                      src="/hero/hero-button-glow.png"
                      alt="Объёмная неоновая кнопка"
                      fill
                      sizes="(max-width: 980px) 100vw, 18vw"
                      className="hero-fragment-image"
                    />
                  </div>
                  <strong>Кнопка как объект</strong>
                  <span>Используем объёмные CTA как дизайнерский мотив, а не просто прямоугольник с текстом.</span>
                </article>
                <article className="hero-fragment-card">
                  <div className="hero-fragment-media hero-fragment-media-outline">
                    <Image
                      src="/hero/hero-button-outline.png"
                      alt="Светящаяся стеклянная кнопка"
                      fill
                      sizes="(max-width: 980px) 100vw, 18vw"
                      className="hero-fragment-image"
                    />
                  </div>
                  <strong>Стеклянные акценты</strong>
                  <span>Лёгкие стеклянные слои, свечения и пастельные фоны поддерживают дорогой digital-вайб.</span>
                </article>
              </div>
            </div>
            <div className="signal-band signal-band-pastel">
              {proofStrip.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Продукты"
          title="Не россыпь услуг, а четыре понятные денежные линии"
          description="Так сайт сразу объясняет, за что вы платите, почему это не дёшево и какой следующий шаг нужен именно вашему проекту."
        />
        <div className="card-grid">
          {serviceCards.map((item) => (
            <article className="story-card" key={item.href}>
              <p className="eyebrow">{item.eyebrow}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="tag-row">
                {item.points.map((point) => (
                  <span key={point}>{point}</span>
                ))}
              </div>
              <Link className="button button-soft" href={item.href}>
                Открыть направление
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Пакеты"
          title="Цены не прячутся. Они задают рамку и фильтруют клиента."
          description="Вместо бесконечного ‘напишите и узнаете стоимость’ сайт сразу даёт диапазон, формат и логику роста."
        />
        <div className="pricing-grid">
          {packages.map((item) => (
            <article
              className={`package-card package-card-${item.accent}`}
              key={item.name}
            >
              <div>
                <p className="eyebrow">{item.bestFor}</p>
                <h3>{item.name}</h3>
              </div>
              <p className="price-signal">{item.price}</p>
              <p>{item.summary}</p>
              <ul className="checklist">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <Link className="button button-ghost" href={item.cta}>
                Подробнее
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Assistant"
          title="Умный brief, который квалифицирует клиента до первого разговора"
          description="Это центральная фишка сайта: клиент отвечает на несколько вопросов, получает рекомендацию по пакету и приходит уже с понятной задачей."
        />
        <StrategyAssistant compact />
      </section>

      <section>
        <SectionHeading
          eyebrow="Фокус по нишам"
          title="На старте лучше бить точечно, а не пытаться продать сайт всем подряд"
          description="Для Беларуси приоритет в нишах, где хороший сайт сразу поднимает доверие, цену и качество заявок."
        />
        <div className="niche-grid">
          {nicheFocus.map((item) => (
            <article className="story-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Кейсы"
          title="Даже концепт-кейсы здесь работают как proof of thinking"
          description="Сайт должен показывать не просто красивые экраны, а понимание денег, процессов, доверия и продукта."
        />
        <div className="case-grid">
          {caseStudies.map((item) => (
            <article className="case-card" key={item.slug}>
              <p className="eyebrow">{item.niche}</p>
              <h3>{item.title}</h3>
              <p><span className="caption-strong">Проблема:</span> {item.challenge}</p>
              <p><span className="caption-strong">Решение:</span> {item.solution}</p>
              <p><span className="caption-strong">Эффект:</span> {item.result}</p>
              <div className="case-stack">
                {item.stack.map((stackItem) => (
                  <span key={stackItem}>{stackItem}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="AI и smart-layer"
          title="Вайбкодинг продаётся не сленгом, а выгодой для бизнеса"
          description="На сайте это подаётся как дорогая premium-функция, которая усиливает чек и снижает нагрузку на команду клиента."
        />
        <div className="metrics-grid">
          {aiFeatures.map((feature) => (
            <article className="story-card" key={feature}>
              <h3>{feature}</h3>
              <p>Используем только там, где это помогает воронке, продажам и экономии времени.</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Процесс"
          title="Меньше суеты. Больше структуры и контроля над чеком."
          description="Процесс специально выстроен так, чтобы не превращать сайт в переписку без конца и воронку без фильтров."
        />
        <div className="process-grid">
          {processSteps.map((item) => (
            <article className="timeline-card" key={item.step}>
              <p className="eyebrow">{item.step}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="FAQ"
          title="Ответы на вопросы, которые обычно съедают время"
          description="Сайт должен заранее отвечать на часть типичных возражений, чтобы вы не тратили часы на одно и то же."
        />
        <div className="card-grid">
          {faqs.map((item) => (
            <article className="story-card" key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Блог"
          title="Коммерческий контент, а не статьи ради галочки"
          description="Темы для блога здесь привязаны к деньгам: цене, структуре, AI, SEO и продажам через сайт."
        />
        <div className="blog-grid">
          {blogPosts.slice(0, 4).map((post) => (
            <article className="blog-card" key={post.slug}>
              <p className="eyebrow">{post.tag}</p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="page-cta">
          <p className="eyebrow">Следующий шаг</p>
          <h2>Если хотите вытягивать из сайта больше денег, он должен сам фильтровать и продавать.</h2>
          <p className="hero-description">
            Начните с Strategy Assistant: он соберёт задачу, определит пакет и
            сэкономит десятки лишних сообщений ещё до первого контакта.
          </p>
          <div className="hero-actions">
            <Link className="button button-signal" href="/brief">
              Открыть Strategy Assistant
            </Link>
            <Link className="button button-ghost" href="/contact">
              Обсудить проект
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
