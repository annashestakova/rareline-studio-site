import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { contactChannels, packages } from "@/data/site";

export const metadata: Metadata = {
  title: "Контакт",
  description:
    "Связаться с Lunera: разработка сайтов по Беларуси, remote-first формат, AI-бриф и понятный путь к заявке без лишних созвонов.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Контакт"
        title="Лучше всего сюда приходить уже с понятной задачей, а не с пустого листа"
        description="Базовый сценарий простой: пройти ассистент, понять формат сайта, собрать вводные и потом написать уже по делу. Так экономится время и вам, и клиенту."
        aside={
          <>
            <p className="eyebrow">Контакты</p>
            <h3>{contactChannels.city}</h3>
            <p>{contactChannels.email}</p>
            <p>{contactChannels.telegram}</p>
          </>
        }
      />

      <section>
        <SectionHeading
          eyebrow="Как зайти в работу"
          title="Сначала структура, потом предметный разговор"
          description="Сайт должен приводить не просто сообщения, а понятные запросы с задачей, ожиданиями и примерным диапазоном бюджета."
        />
        <div className="contact-grid">
          <article className="contact-card glass-panel equal-card">
            <h3>1. Пройдите Strategy Assistant</h3>
            <p>Это лучший первый шаг. Он задаёт рамку бюджета, пакета и объёма ещё до общения.</p>
            <Link className="button button-signal button-glow" href="/brief">
              Открыть ассистент
            </Link>
          </article>
          <article className="contact-card glass-panel equal-card">
            <h3>2. Напишите уже с контекстом</h3>
            <p>После ассистента можно писать в Telegram или на email с коротким summary проекта.</p>
            <div className="contact-stack">
              <a className="button button-ghost button-glass" href={`mailto:${contactChannels.email}`}>
                {contactChannels.email}
              </a>
              <a className="button button-ghost button-glass" href={contactChannels.telegramUrl} target="_blank" rel="noreferrer">
                {contactChannels.telegram}
              </a>
            </div>
          </article>
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Подходит лучше всего"
          title="С какими запросами стоит приходить"
          description="Такой формат особенно полезен там, где бизнесу нужен современный сайт, понятная воронка и заметный рост доверия."
        />
        <div className="pricing-grid pricing-grid-four">
          {packages.map((item) => (
            <article className="story-card glass-panel equal-card" key={item.name}>
              <h3>{item.name}</h3>
              <p className="price-signal">{item.price}</p>
              <p>{item.bestFor}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
