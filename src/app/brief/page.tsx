import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { StrategyAssistant } from "@/components/StrategyAssistant";

export const metadata: Metadata = {
  title: "Strategy Assistant",
  description:
    "Smart brief Rareline Studio: выбрать формат сайта, определить бюджетный диапазон и получить следующий шаг без лишнего разговора.",
  alternates: { canonical: "/brief" },
};

export default function BriefPage() {
  return (
    <main>
      <PageHero
        eyebrow="Strategy Assistant"
        title="Этот сценарий нужен, чтобы вы не тонули в лишнем общении"
        description="Посетитель отвечает на вопросы, получает рекомендацию по пакету и приходит уже с понятной задачей. Это и есть фильтр тёплых лидов."
      />

      <section>
        <StrategyAssistant />
      </section>
    </main>
  );
}
