import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { packages, pricingMatrix } from "@/data/site";

export const metadata: Metadata = {
  title: "Пакеты и цены",
  description:
    "Структура пакетов Rareline Studio: Start, Growth, Flagship и Vibe Concept. Диапазоны бюджета, логика выбора и рамка для сильных проектов.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <main>
      <PageHero
        eyebrow="Пакеты"
        title="Цена здесь работает как фильтр и как рамка для сильных клиентов"
        description="Пакеты нужны не только чтобы назвать стоимость. Они помогают отсеять дешёвые запросы, объяснить разницу в уровне продукта и удерживать средний чек."
      />

      <section>
        <SectionHeading
          eyebrow="Уровни"
          title="Четыре сценария входа"
          description="Сайт сразу показывает, какой формат подойдёт под задачу, и не заставляет клиента гадать, откуда вообще начинается нормальный бюджет."
        />
        <div className="pricing-grid">
          {packages.map((item) => (
            <article className={`package-card package-card-${item.accent}`} key={item.name}>
              <div>
                <p className="eyebrow">{item.duration}</p>
                <h3>{item.name}</h3>
              </div>
              <p className="price-signal">{item.price}</p>
              <p>{item.summary}</p>
              <ul className="checklist">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Сравнение"
          title="Что меняется от уровня к уровню"
          description="Разница должна быть понятной: не абстрактное ‘подороже’, а более сильная структура, визуал, логика роста и smart-слой."
        />
        <div className="table-card">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Параметр</th>
                <th>Start</th>
                <th>Growth</th>
                <th>Flagship</th>
                <th>Vibe</th>
              </tr>
            </thead>
            <tbody>
              {pricingMatrix.map((row) => (
                <tr key={row.feature}>
                  <td>{row.feature}</td>
                  {row.values.map((value) => (
                    <td key={value}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <div className="page-cta">
          <p className="eyebrow">Нормальный следующий шаг</p>
          <h2>Если не уверены, какой пакет нужен, сначала пройдите Strategy Assistant.</h2>
          <div className="hero-actions">
            <Link className="button button-signal" href="/brief">
              Открыть ассистент
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
