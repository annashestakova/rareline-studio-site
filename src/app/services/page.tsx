import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { nicheFocus, serviceCards } from "@/data/site";

export const metadata: Metadata = {
  title: "Услуги",
  description:
    "Четыре продуктовые линии Rareline Studio: premium websites, AI-ready сайты, vibe concept и growth support.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Услуги"
        title="Продукты, которые можно продавать дорого и без лишнего хаоса"
        description="Вместо десятков размытых услуг студия продаёт несколько понятных направлений. Так проще удерживать чек, фильтровать клиентов и расти без выгорания."
        aside={
          <>
            <h3>Логика сайта</h3>
            <p>Один продукт даёт основной чек. Остальные работают как вход, апселл и повторный доход.</p>
          </>
        }
      />

      <section>
        <SectionHeading
          eyebrow="Матрица"
          title="Как устроена продуктовая модель"
          description="Основной доход не из количества задач, а из пакетов, у которых есть понятная роль в воронке."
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
          description="Беларусь-first стратегия лучше работает, когда вы входите в понятные сегменты и говорите на языке их боли."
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
    </main>
  );
}
