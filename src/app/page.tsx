import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import {
  heroStats,
  homePriceNote,
  homeReasons,
  marketPriceGuides,
  processSteps,
  proofStrip,
  releaseDirections,
  serviceCards,
} from "@/data/site";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">разработка сайтов · беларусь · web + ai</p>
            <h1>
              Современный сайт для бизнеса должен объяснять услугу, вызывать
              доверие и приводить заявки.
            </h1>
            <p className="hero-description">
              Lunera делает сайты под ключ для Беларуси: лендинги,
              корпоративные страницы, интерактивные решения и AI-функции там,
              где они реально помогают продажам, а не просто выглядят модно.
            </p>
            <div className="hero-actions">
              <Link className="button button-signal button-glow" href="/brief">
                Подобрать формат проекта
              </Link>
              <Link className="button button-ghost button-glass" href="/contact">
                Обсудить задачу
              </Link>
            </div>
            <div className="hero-promise-row">
              <div className="hero-promise-card glass-panel">
                <strong>Коммерческая логика</strong>
                <span>
                  Главная, страницы услуг, офферы и CTA строятся вокруг того,
                  чтобы человек быстрее понял ценность и оставил заявку.
                </span>
              </div>
              <div className="hero-promise-card glass-panel">
                <strong>Нормальная техническая база</strong>
                <span>
                  Next.js, React, TypeScript, адаптив, формы, privacy и
                  SEO-структура без перегруза и случайных решений.
                </span>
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
                  alt="Визуальная концепция современного сайта с AI и интерактивом"
                  fill
                  priority
                  sizes="(max-width: 980px) 100vw, 42vw"
                  className="hero-image"
                />
              </div>
              <div className="hero-floating-note hero-floating-note-top glass-panel">
                <span className="note-kicker">релиз</span>
                <strong>Главная должна продавать с первого экрана</strong>
                <p>
                  Человек сразу видит услугу, уровень подачи и понятный
                  следующий шаг без лишнего шума.
                </p>
              </div>
              <div className="hero-floating-note hero-floating-note-bottom glass-panel">
                <span className="note-kicker">рост</span>
                <strong>Сайт можно расширять дальше</strong>
                <p>
                  Новые услуги, кейсы, статьи и AI-блоки добавляются на чистую
                  структуру, а не поверх шаблонного хаоса.
                </p>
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
          eyebrow="Услуги"
          title="На главной должны быть только те направления, которые можно быстро понять и заказать"
          description="Без длинного каталога и перегруза. Сначала самые понятные форматы: сайты, AI-функции, интерактивные решения и поддержка брендов."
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
          eyebrow="Почему это работает"
          title="Новый сайт должен выглядеть современно, но решать прежде всего бизнес-задачу"
          description="Поэтому упор не только на картинку, а на структуру, SEO, техническую базу и доверие к форме заявки."
        />
        <div className="feature-grid-four">
          {homeReasons.map((item) => (
            <article className="story-card glass-panel equal-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Направления"
          title="Главная может продавать и готовые кейсы, и новые сильные форматы"
          description="Это даёт ощущение живого бизнеса: у вас есть и реальные проекты, и понятные направления, которые уже готовы к запуску."
        />
        <div className="feature-grid-four">
          {releaseDirections.map((item) => (
            <article className="story-card glass-panel equal-card" key={item.title}>
              <p className="eyebrow">{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Ориентир по бюджету"
          title="По рынку Беларуси лучше сразу давать честный ценовой ориентир"
          description="Не все проекты укладываются в шаблонный пакет, но у посетителя должен быть стартовый диапазон, чтобы не гадать по цене."
        />
        <div className="pricing-grid pricing-grid-three">
          {marketPriceGuides.map((item) => (
            <article className="package-card glass-panel equal-card market-card" key={item.title}>
              <p className="eyebrow">рынок беларуси</p>
              <h3>{item.title}</h3>
              <p className="price-signal">{item.price}</p>
              <p>{item.timeline}</p>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="market-note glass-panel">
          <p>{homePriceNote}</p>
          <div className="hero-actions market-note-actions">
            <Link className="button button-ghost button-glass" href="/pricing">
              Посмотреть услуги подробнее
            </Link>
            <Link className="button button-signal button-glow" href="/brief">
              Заполнить короткий бриф
            </Link>
          </div>
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Процесс"
          title="Чем проще путь клиента, тем легче перейти от интереса к заявке"
          description="На главной достаточно коротко показать, как начинается работа: без лишних шагов, длинных регламентов и сложных схем."
        />
        <div className="feature-grid-four process-grid-three">
          {processSteps.map((item) => (
            <article className="timeline-card glass-panel equal-card" key={item.step}>
              <p className="eyebrow">{item.step}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
          <article className="timeline-card glass-panel equal-card process-anchor">
            <p className="eyebrow">04</p>
            <h3>Понятный следующий шаг</h3>
            <p>
              После просмотра главной у человека уже должен быть очевидный
              выбор: оставить заявку, открыть бриф или обсудить проект.
            </p>
            <Link className="button button-glass" href="/contact">
              Перейти к контакту
            </Link>
          </article>
        </div>
      </section>

      <section>
        <div className="page-cta glass-hero-stage">
          <p className="eyebrow">Следующий шаг</p>
          <h2>
            Если проекту нужен не просто красивый экран, а рабочий сайт под
            заявки, это можно собрать без перегруза и хаоса.
          </h2>
          <p className="hero-description">
            Начните с короткого брифа или напишите по проекту. Дальше уже можно
            быстро определить формат сайта, сроки и диапазон бюджета.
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
