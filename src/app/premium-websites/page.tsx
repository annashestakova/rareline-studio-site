import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Premium websites",
  description:
    "Флагман Lunera: современные многостраничные сайты под ключ для бизнеса, которому нужны заявки, доверие и рост.",
  alternates: { canonical: "/premium-websites" },
};

const outcomes = [
  "дорогой и целостный визуальный язык",
  "архитектура страниц под услуги, кейсы и SEO",
  "сильные CTA и фильтры лидов",
  "запас по росту: AI, блог, новые посадочные",
];

export default function PremiumWebsitesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Флагман"
        title="Premium website — основной продукт для бизнеса, которому нужен сильный сайт под заявки"
        description="Это не просто сайт на заказ. Это современный digital-продукт для бизнеса, которому нужно выглядеть уверенно, объяснять услугу и помогать получать клиентов."
        aside={
          <>
            <p className="eyebrow">Кому подходит</p>
            <h3>Бизнесу, который готов инвестировать в структуру, доверие и рост</h3>
            <p>Подходит, когда сайт должен жить дольше одного запуска и быть базой для SEO, контента, новых функций и digital-упаковки.</p>
          </>
        }
      />

      <section>
        <SectionHeading
          eyebrow="Результат"
          title="Что именно получает клиент"
          description="Сайт должен решать коммерческую задачу: объяснить цену, усилить доверие и не заставлять вас продавать проект вручную в каждом сообщении."
        />
        <div className="metrics-grid">
          {outcomes.map((item) => (
            <article className="story-card" key={item}>
              <h3>{item}</h3>
              <p>Это входит в продуктовую логику флагманского сайта и усиливает средний чек клиента.</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="page-cta">
          <p className="eyebrow">Следующий шаг</p>
          <h2>Если нужен не просто сайт, а актив для роста, начинаем с Strategy Assistant.</h2>
          <div className="hero-actions">
            <Link className="button button-signal" href="/brief">
              Подобрать пакет
            </Link>
            <Link className="button button-ghost" href="/pricing">
              Сравнить уровни
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
