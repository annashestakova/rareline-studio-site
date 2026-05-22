import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { nicheFocus, serviceCards } from "@/data/site";

export const metadata: Metadata = {
  title: "Услуги по разработке сайтов",
  description:
    "Разработка сайтов по Беларуси: коммерческие сайты, AI-функции, demo-форматы, invite pages и решения для новых digital-направлений.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Услуги"
        title="Сайты и digital-направления, которые помогают бизнесу привлекать клиентов"
        description="Вместо десятков размытых услуг здесь собраны понятные направления: коммерческие сайты, AI-интерактив, demo-продукты, invite pages и решения для e-commerce."
        aside={
          <>
            <h3>Логика сайта студии</h3>
            <p>Один продукт даёт основной чек. Остальные работают как входной оффер, demo, апселл или рост под новые сегменты бизнеса.</p>
          </>
        }
      />

      <section>
        <SectionHeading
          eyebrow="Матрица"
          title="Как устроена продуктовая логика"
          description="Основной доход строится не на хаотичных задачах, а на форматах, у которых есть понятная роль в воронке и в росте бизнеса клиента."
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
          title="Где такой сайт работает особенно хорошо"
          description="Беларусь-first подача лучше работает, когда сайт говорит на языке боли бизнеса: заявки, доверие, запись, SEO и понятная услуга."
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
