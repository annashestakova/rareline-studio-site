import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "О студии",
  description:
    "Lunera — личная digital-практика для Беларуси: современные сайты, AI-ready сценарии, продуманная структура и аккуратный remote-first процесс.",
  alternates: { canonical: "/about" },
};

const principles = [
  "не поток из дешёвых задач, а ограниченное число проектов с вниманием к качеству",
  "сначала логика денег и продукта, потом визуал",
  "минимум лишних созвонов и ручной рутины благодаря структуре и AI-инструментам",
  "личная практика вместо образа большой команды на показ",
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="О проекте"
        title="Это не история про большую студию, а про сильный современный подход к разработке"
        description="Здесь важен не образ большой команды, а то, как сайт собирается: на современном стеке, с продуманной структурой, AI-сценариями и понятной логикой для бизнеса."
      />

      <section>
        <SectionHeading
          eyebrow="Принципы"
          title="На чём держится модель"
          description="Такая подача помогает держать сильную позицию без лишнего пафоса и без образа «нас много, значит мы лучше»."
        />
        <div className="metrics-grid">
          {principles.map((item) => (
            <article className="story-card" key={item}>
              <h3>{item}</h3>
              <p>Такой формат лучше удерживает цену, уважение к вашему времени и качество коммуникации.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
