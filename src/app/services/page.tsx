import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { nicheFocus, serviceCards } from "@/data/site";

export const metadata: Metadata = {
  title: "Услуги по разработке сайтов",
  description:
    "Разработка сайтов в Бресте и по Беларуси: многостраничные сайты под ключ, AI-функции, vibe concept и growth support от Rareline Studio.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Услуги"
        title="Разработка сайтов под ключ, которые можно продавать дорого и без хаоса"
        description="Вместо десятков размытых услуг студия продаёт несколько понятных направлений. Так проще удерживать чек, фильтровать клиентов и расти без выгорания."
        aside={
          <>
            <h3>Логика сайта студии</h3>
            <p>Один продукт даёт основной чек. Остальные работают как вход, апселл и повторный доход после релиза.</p>
          </>
        }
      />

      <section>
        <SectionHeading
          eyebrow="Матрица"
          title="Как устроена продуктовая модель"
          description="Основной доход не из количества задач, а из пакетов, у которых есть понятная роль в воронке."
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
                Читать подробнее
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Ниши"
          title="Где такой сайт будет работать сильнее всего"
          description="Брест-first и Беларусь-first стратегия лучше работает, когда вы входите в понятные сегменты и говорите на языке их боли."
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
    </main>
  );
}
