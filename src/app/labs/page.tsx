import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { labs } from "@/data/site";

export const metadata: Metadata = {
  title: "Демо AI",
  description:
    "Демо AI и интерактив Lunera: smart-сценарии, product-style motion и механики, которые можно тестировать прямо на сайте.",
  alternates: { canonical: "/labs" },
};

export default function LabsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Демо AI"
        title="Здесь живут сценарии, которые можно показывать и тестировать прямо на сайте"
        description="Раздел нужен, чтобы посетитель видел не только страницы, но и реальную работу интерактива, AI-помощников и умных маршрутов."
      />

      <section>
        <SectionHeading
          eyebrow="Эксперименты"
          title="Что можно показывать как сильное отличие"
          description="На старте достаточно нескольких demo-механик, которые сразу показывают уровень мышления, UX и технической реализации."
        />
        <div className="lab-grid">
          {labs.map((item) => (
            <article className="story-card" key={item.title}>
              <p className="eyebrow">{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
