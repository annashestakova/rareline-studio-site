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
            <p className="eyebrow">разработка сайтов · брест · беларусь</p>
            <h1>Сайты для бизнеса с дорогим вайбом, стеклянным дизайном и понятной воронкой продаж.</h1>
            <p className="hero-description">
              Rareline Studio делает сайты под ключ в Бресте и по всей Беларуси:
              многостраничные сайты, landing page, AI-функции, smart brief,
              SEO-ready структуру и дизайн, который выглядит как продукт, а не как шаблон.
            </p>
            <div className="hero-actions">
              <Link className="button button-signal button-glow" href="/brief">
                Подобрать формат сайта
              </Link>
              <Link className="button button-ghost button-glass" href="/pricing">
                Посмотреть пакеты
              </Link>
            </div>
            <div className="hero-promise-row">
              <div className="hero-promise-card glass-panel">
                <strong>Сильный первый экран</strong>
                <span>Сайт сразу объясняет, чем вы лучше рынка и почему ваш продукт стоит дороже.</span>
              </div>
              <div className="hero-promise-card glass-panel">
                <strong>Меньше рутины</strong>
                <span>Квиз, brief и smart-маршруты забирают на себя часть общения с клиентом.</span>
              </div>
            </div>
            <div className="stat-grid">
              {heroStats.map((item) => (
                <div className="stat-card glass-panel" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-side">
            <div className="hero-visual glass-hero-stage">
              <div className="hero-orb hero-orb-left" aria-hidden="true" />
              <div className="hero-orb hero-orb-right" aria-hidden="true" />
              <div className="hero-image-shell">
                <Image
                  src="/hero/hero-main-purple.png"
                  alt="Фиолетовый концепт баннера студии по разработке сайтов"
                  fill
                  priority
                  sizes="(max-width: 980px) 100vw, 42vw"
                  className="hero-image"
                />
              </div>
              <div className="hero-floating-note hero-floating-note-top glass-panel">
                <span className="note-kicker">visual direction</span>
                <strong>Фиолетовый banner-first подход</strong>
                <p>Главный экран задаёт характер, а остальной сайт поддерживает его мягкими стеклянными слоями и светлой пастелью.</p>
              </div>
              <div className="hero-floating-note hero-floating-note-bottom glass-panel">
                <span className="note-kicker">sales logic</span>
                <strong>Сайт фильтрует клиента до разговора</strong>
                <p>Strategy Assistant, пакетная логика и service pages переводят лид в понятный следующий шаг.</p>
              </div>
            </div>
            <div className="hero-display hero-display-pastel glass-panel">
              <div className="hero-signal-line">
                <span>design fragments</span>
                <span className="hero-signal-pill">glass + glow</span>
              </div>
              <div className="hero-fragments-grid">
                <article className="hero-fragment-card glass-panel">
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
                  <span>CTA может быть частью стиля и ощущения дорогого интерфейса, а не просто прямоугольником с текстом.</span>
                </article>
                <article className="hero-fragment-card glass-panel">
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
                  <span>Glassmorphism, мягкое свечение и пастельные фоны усиливают премиальное ощущение сайта.</span>
                </article>
              </div>
            </div>
            <div className="signal-band signal-band-pastel glass-panel">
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
          title="Четыре направления, которые можно продавать дорого и без распыления"
          description="Главная должна сразу объяснять, что вы не продаёте всё подряд. У каждого направления есть роль: основной чек, апселл, быстрый вход и рост после релиза."
        />
        <div className="feature-grid-four">
          {serviceCards.map((item) => (
            <article className="story-card glass-panel equal-card" key={item.href}>
              <p className="eyebrow">{item.eyebrow}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="tag-row">
                {item.points.map((point) => (
                  <span key={point}>{point}</span>
                ))}
              </div>
              <Link className="button button-soft button-glass" href={item.href}>
                Открыть направление
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Пакеты"
          title="Пакеты сразу задают рамку бюджета и убирают хаос из переговоров"
          description="Вместо размытого “напишите и узнаете стоимость” сайт заранее показывает диапазон, формат и следующий шаг."
        />
        <div className="pricing-grid pricing-grid-four">
          {packages.map((item) => (
            <article className={`package-card package-card-${item.accent} equal-card`} key={item.name}>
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
              <Link className="button button-ghost button-glass" href={item.cta}>
                Подробнее
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Assistant"
          title="Умный бриф, который квалифицирует клиента до первого разговора"
          description="Это центральная фишка сайта: клиент отвечает на вопросы, получает рекомендацию по пакету и приходит уже с понятной задачей."
        />
        <StrategyAssistant compact />
      </section>

      <section>
        <SectionHeading
          eyebrow="Фокус по рынку"
          title="На старте лучше усиливать Брест и Беларусь, чем сразу распыляться на всё"
          description="Так у сайта появляются локальные SEO-сигналы, доверие и более понятная коммерческая подача."
        />
        <div className="niche-grid">
          {nicheFocus.map((item) => (
            <article className="story-card glass-panel equal-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Кейсы"
          title="Пример наполнения под сайт студии разработки, а не абстрактное портфолио"
          description="Здесь кейс показывает не только картинку, но и коммерческую задачу: доверие, SEO, рост чека, меньше лишних сообщений и лучший путь к заявке."
        />
        <div className="case-grid">
          {caseStudies.map((item) => (
            <article className="case-card glass-panel equal-card" key={item.slug}>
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
          title="Вайбкодинг продаётся не словом, а пользой для бизнеса"
          description="На сайте это подаётся как premium-функция, которая усиливает чек, снижает нагрузку на общение и делает продукт современнее."
        />
        <div className="feature-grid-four">
          {aiFeatures.map((feature) => (
            <article className="story-card glass-panel equal-card" key={feature}>
              <h3>{feature}</h3>
              <p>Используется только там, где помогает воронке, доверию и экономии времени.</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Процесс"
          title="Меньше суеты. Больше структуры, фильтров и контроля над чеком."
          description="Процесс выстроен так, чтобы не превращать проект в бесконечную переписку и хаос без рамок."
        />
        <div className="feature-grid-four process-grid-four">
          {processSteps.map((item) => (
            <article className="timeline-card glass-panel equal-card" key={item.step}>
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
          title="Ответы на вопросы, которые обычно съедают время у разработчика"
          description="Сайт заранее снимает часть типичных возражений, чтобы вы не объясняли одно и то же в каждом диалоге."
        />
        <div className="card-grid">
          {faqs.map((item) => (
            <article className="story-card glass-panel equal-card" key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Блог"
          title="SEO-контент под разработку сайтов в Бресте и по Беларуси"
          description="Темы для блога привязаны к деньгам: цене, структуре, AI, SEO и продажам через сайт."
        />
        <div className="feature-grid-four blog-grid-four">
          {blogPosts.slice(0, 4).map((post) => (
            <article className="blog-card glass-panel equal-card" key={post.slug}>
              <p className="eyebrow">{post.tag}</p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="page-cta glass-hero-stage">
          <p className="eyebrow">Следующий шаг</p>
          <h2>Если хотите вытягивать из сайта больше денег, он должен сам фильтровать, объяснять и продавать.</h2>
          <p className="hero-description">
            Начните с Strategy Assistant: он соберёт задачу, определит пакет и
            сэкономит десятки лишних сообщений ещё до первого контакта.
          </p>
          <div className="hero-actions">
            <Link className="button button-signal button-glow" href="/brief">
              Открыть бриф
            </Link>
            <Link className="button button-ghost button-glass" href="/contact">
              Обсудить проект
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
