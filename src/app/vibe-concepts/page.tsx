import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Vibe concepts",
  description:
    "Vibe Concept от Lunera: быстрый платный концепт-спринт для проверки направления, invite page или будущего сайта до большого запуска.",
  alternates: { canonical: "/vibe-concepts" },
};

const deliverables = [
  "один сильный hero-screen или ключевой экран",
  "demo-механика или интерактивный сценарий",
  "направление по стилю и подаче",
  "дорожная карта для большого сайта",
];

export default function VibeConceptsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Быстрый вход"
        title="Vibe Concept — быстрый способ проверить идею, направление или invite page до большого бюджета"
        description="Если клиент ещё не готов сразу заходить в полноценный сайт, ему нужен не бесплатный хаос, а быстрый, оплачиваемый и понятный concept sprint."
        aside={
          <>
            <p className="eyebrow">Формат</p>
            <h3>3–5 дней на понятный результат</h3>
            <p>Такой формат полезен и как входной оффер, и как proof, что у проекта может быть более высокий уровень визуала, UX и логики.</p>
          </>
        }
      />

      <section>
        <SectionHeading
          eyebrow="Что входит"
          title="Не просто картинка, а управляемый первый шаг"
          description="Vibe Concept должен создавать ощущение дорогого digital-продукта и помогать быстрее решиться на полный запуск."
        />
        <div className="metrics-grid">
          {deliverables.map((item) => (
            <article className="story-card" key={item}>
              <h3>{item}</h3>
              <p>Формат спринта сохраняет ваш чек и не превращает концептуальную работу в бесплатную предпродажу.</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="page-cta">
          <p className="eyebrow">Подходит, если</p>
          <h2>Нужно быстро увидеть будущее сайта, но пока рано входить в полноценный проект.</h2>
          <div className="hero-actions">
            <Link className="button button-signal" href="/brief">
              Пройти отбор
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
