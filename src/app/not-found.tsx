import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <section className="hero">
        <div className="page-cta">
          <p className="eyebrow">404</p>
          <h1>Эта страница не найдена.</h1>
          <p className="hero-description">
            Возвращайтесь на главную или сразу откройте Strategy Assistant.
          </p>
          <div className="hero-actions">
            <Link className="button button-signal" href="/">
              На главную
            </Link>
            <Link className="button button-ghost" href="/brief">
              Открыть ассистент
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
