import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "О студии",
  description:
    "Rareline Studio — compact studio-model для Беларуси: редкий визуал, продуманная структура, AI-ready сценарии и remote-first процесс без лишнего шума.",
  alternates: { canonical: "/about" },
};

const principles = [
  "не поток из дешёвых задач, а 1–2 сильных проекта в месяц",
  "сначала логика денег и продукта, потом визуал",
  "минимум лишних созвонов и ручной рутины",
  "маленькая студия-модель вместо ‘я умею всё для всех’",
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="О студии"
        title="Маленькая студия-модель, которая берёт мало проектов и делает их сильнее рынка"
        description="Сайт специально не строится вокруг постоянного личного мелькания. Доверие здесь создаётся не количеством фото, а качеством мышления, процесса и продукта."
      />

      <section>
        <SectionHeading
          eyebrow="Принципы"
          title="На чём держится модель"
          description="Эта подача помогает не продавать себя как ‘начинающего исполнителя’, а держать позицию аккуратной, сильной и умной студии."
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
