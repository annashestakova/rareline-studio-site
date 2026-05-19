import Link from "next/link";
import { brand, contactChannels, navigation } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="eyebrow">{brand.shortName}</p>
          <h3>Сайт как revenue-машина, а не просто портфолио.</h3>
          <p>
            Remote-first студия для Беларуси: дорогие сайты, smart-функции,
            vibe concept и growth-поддержка после релиза.
          </p>
        </div>
        <div>
          <p className="eyebrow">Разделы</p>
          <div className="footer-links">
            {navigation.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow">Контакт</p>
          <div className="footer-links">
            <a href={`mailto:${contactChannels.email}`}>{contactChannels.email}</a>
            <a href={contactChannels.telegramUrl} target="_blank" rel="noreferrer">
              {contactChannels.telegram}
            </a>
            <p>{contactChannels.city}</p>
          </div>
        </div>
      </div>
      <div className="footer-meta">
        <span>© 2026 {brand.name}</span>
        <span>1–2 проекта в месяц · remote-first</span>
      </div>
    </footer>
  );
}
