import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { blogPosts, brand, getBlogPostBySlug } from "@/data/site";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Статья не найдена",
    };
  }

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} · ${brand.name}`,
      description: post.description,
      url: `${brand.siteUrl}/blog/${post.slug}`,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main>
      <PageHero
        eyebrow={post.tag}
        title={post.title}
        description={post.description}
        aside={
          <>
            <p className="eyebrow">Зачем читать</p>
            <h3>Статья отвечает на реальный вопрос бизнеса</h3>
            <p>Материал помогает понять, как сайт влияет на заявки, доверие и рост, а не только на внешний вид.</p>
          </>
        }
      />

      <section>
        <div className="card-grid">
          {post.sections.map((section) => (
            <article className="story-card glass-panel" key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="page-cta">
          <p className="eyebrow">Следующий шаг</p>
          <h2>Если нужен сайт под заявки, можно сразу перейти к брифу.</h2>
          <p className="hero-description">
            Бриф помогает быстро понять формат проекта, бюджетный диапазон и
            логику следующего шага без длинной переписки.
          </p>
          <div className="hero-actions">
            <Link className="button button-signal button-glow" href="/brief">
              Открыть бриф
            </Link>
            <Link className="button button-ghost button-glass" href="/blog">
              Вернуться в блог
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
