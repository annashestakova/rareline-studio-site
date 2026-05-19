import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { blogPosts } from "@/data/site";

export const metadata: Metadata = {
  title: "Блог",
  description:
    "Коммерческий блог Rareline Studio про сайты для бизнеса в Беларуси: цена, структура, SEO, AI-функции и способы продавать через сайт с меньшим количеством созвонов.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <main>
      <PageHero
        eyebrow="Блог"
        title="Контент, который притягивает не просто трафик, а более тёплые заявки"
        description="В блоге нет общих рассуждений ради объёма. Каждая тема должна помогать будущему клиенту понять цену, формат и смысл сильного сайта."
      />

      <section>
        <SectionHeading
          eyebrow="Темы"
          title="Что публиковать в первую очередь"
          description="Эти статьи полезны и для SEO по Беларуси, и для подогрева клиента перед брифом."
        />
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article className="blog-card" key={post.slug}>
              <p className="eyebrow">{post.tag}</p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
