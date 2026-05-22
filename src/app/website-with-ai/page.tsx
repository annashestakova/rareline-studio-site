import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { aiFeatures } from "@/data/site";

export const metadata: Metadata = {
  title: "Website with AI",
  description:
    "AI-ready слой для коммерческого сайта: smart brief, AI-консультант, калькулятор, интерактив и автоматизация части общения.",
  alternates: { canonical: "/website-with-ai" },
};

export default function WebsiteWithAiPage() {
  return (
    <main>
      <PageHero
        eyebrow="Апселл"
        title="Website + AI — когда интерактив помогает заявке, а не просто выглядит модно"
        description="AI и smart-механики здесь нужны не ради шума, а чтобы снизить нагрузку на коммуникацию, квалифицировать лид и сделать сайт полезнее для бизнеса."
        aside={
          <>
            <p className="eyebrow">Смысл</p>
            <h3>Меньше рутины для команды клиента</h3>
            <p>Такая функция должна отвечать на вопросы, направлять посетителя и помогать выбрать формат сотрудничества.</p>
          </>
        }
      />

      <section>
        <SectionHeading
          eyebrow="Сценарии"
          title="Что реально можно встроить"
          description="На старте достаточно одного сильного smart-сценария. Этого хватает, чтобы поднять ценность сайта и показать современный уровень разработки."
        />
        <div className="metrics-grid">
          {aiFeatures.map((item) => (
            <article className="story-card" key={item}>
              <h3>{item}</h3>
              <p>Встраивается только если помогает воронке, а не делает сайт тяжелее и бессмысленнее.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
