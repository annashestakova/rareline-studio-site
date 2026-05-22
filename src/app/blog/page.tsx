import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { blogPosts } from "@/data/site";

export const metadata: Metadata = {
  title: "Блог",
  description:
    "Коммерческий блог Lunera про сайты для бизнеса в Беларуси: цена, заявки, SEO, AI-функции, UX и рост через сайт.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <main>
      <PageHero
        eyebrow="Блог"
        title="Контент, который приводит не просто трафик, а более тёплые обращения"
        description="Каждая статья отвечает на коммерческий вопрос клиента: сколько стоит сайт, как он приводит заявки, нужен ли AI и какие страницы реально работают."
      />

      <section>
        <SectionHeading
          eyebrow="Темы"
          title="Что уже можно читать и индексировать"
          description="Это стартовая SEO-база под запросы бизнеса по Беларуси: стоимость, позиционирование, заявки, AI и структура сайта."
        />
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <Link className="blog-card" href={`/blog/${post.slug}`} key={post.slug}>
              <p className="eyebrow">{post.tag}</p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
