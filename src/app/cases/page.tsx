import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { caseStudies } from "@/data/site";

export const metadata: Metadata = {
  title: "Кейсы",
  description:
    "Кейсы Rareline Studio: как дорогой сайт, AI-ready сценарии и правильная структура помогают бизнесу продавать сильнее.",
  alternates: { canonical: "/cases" },
};

export default function CasesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Кейсы"
        title="Кейс здесь — это доказательство мышления, а не просто картинка экрана"
        description="Даже если кейс концептуальный, он должен отвечать на вопрос: как сайт помогает цене, доверию, фильтрации лидов и дальнейшему росту."
      />

      <section>
        <SectionHeading
          eyebrow="Разбор"
          title="Примеры того, как должен мыслить revenue-сайт"
          description="Клиенту важно видеть, что вы понимаете не только визуал, но и то, как через сайт зарабатываются деньги."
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
                {item.stack.map((value) => (
                  <span key={value}>{value}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
