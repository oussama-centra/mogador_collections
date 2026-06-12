import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Tag } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/lib/navigation";
import { getMagazineArticle, magazineArticles } from "@/lib/magazine";
import { absoluteUrl, siteConfig, type Locale } from "@/lib/site";

export function generateStaticParams() {
  return ["fr", "en", "ar"].flatMap((lang) => magazineArticles.map((article) => ({ lang, slug: article.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const article = getMagazineArticle(slug);
  if (!article) return {};
  const locale = (lang in article.title ? lang : "fr") as Locale;
  const title = article.title[locale];
  const description = article.excerpt[locale];
  const path = `/${locale}/magazine/${article.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: absoluteUrl(path),
      languages: {
        fr: absoluteUrl(`/fr/magazine/${article.slug}`),
        en: absoluteUrl(`/en/magazine/${article.slug}`),
        ar: absoluteUrl(`/ar/magazine/${article.slug}`),
      },
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: absoluteUrl(path),
      images: [{ url: article.image, alt: title }],
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [article.image],
    },
  };
}

export default async function MagazineArticlePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const article = getMagazineArticle(slug);
  if (!article) notFound();
  const locale = (lang in article.title ? lang : "fr") as Locale;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[locale],
    description: article.excerpt[locale],
    image: article.image,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: absoluteUrl(`/${locale}/magazine/${article.slug}`),
    inLanguage: locale,
  };

  return (
    <main className="relative bg-background pt-32 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
        <Link href="/magazine" className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft size={16} />
          {locale === "fr" ? "Retour au magazine" : locale === "en" ? "Back to magazine" : "العودة إلى المجلة"}
        </Link>
        <article>
          <div className="mb-8 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-accent-gold-dark">
            <span className="inline-flex items-center gap-2"><Tag size={14} />{article.category}</span>
            <span className="inline-flex items-center gap-2"><Clock size={14} />{article.readTime} min</span>
          </div>
          <h1 className="max-w-4xl text-[clamp(3rem,7vw,6.8rem)] font-display leading-[.9] tracking-tight text-foreground">
            {article.title[locale]}
          </h1>
          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-muted-foreground">
            {article.excerpt[locale]}
          </p>
          <div className="relative my-12 h-[420px] overflow-hidden rounded-[2rem] border border-accent/15 shadow-2xl shadow-primary/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={article.image} alt={article.title[locale]} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
          <div className="prose prose-lg max-w-3xl prose-p:text-muted-foreground prose-p:leading-relaxed">
            {article.body[locale].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
