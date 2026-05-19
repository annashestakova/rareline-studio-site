import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { labs } from "@/data/site";

export const metadata: Metadata = {
  title: "Labs",
  description:
    "Лаборатория Rareline Studio: smart-сценарии, product-style motion и механики, которые усиливают дорогие сайты и автоматизируют часть общения.",
  alternates: { canonical: "/labs" },
};

export default function LabsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Labs"
        title="Здесь живут фишки, которые отличают студию от обычной разработки"
        description="Labs показывает, что вы умеете не только собирать страницы, но и проектировать более умные, интерактивные и коммерчески полезные сценарии."
      />

      <section>
        <SectionHeading
          eyebrow="Эксперименты"
          title="Что можно наращивать как конкурентное преимущество"
          description="На старте достаточно нескольких сильных демо-механик, которые демонстрируют уровень мышления и будущих апселлов."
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
