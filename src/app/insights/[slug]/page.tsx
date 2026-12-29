import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react";
import { getInsightBySlug, INSIGHTS } from "@/data/insights";
import { buildBreadcrumbJsonLd, buildMetadata, getCanonicalBase } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return INSIGHTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return buildMetadata({ title: "Article Not Found", noIndex: true });

  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
  });
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const base = getCanonicalBase();
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Insights", path: "/insights" },
        { name: article.title, path: `/insights/${article.slug}` },
      ]),
      {
        "@type": "BlogPosting",
        headline: article.title,
        description: article.excerpt,
        url: `${base}/insights/${article.slug}`,
        mainEntityOfPage: `${base}/insights/${article.slug}`,
        inLanguage: "en",
        author: { "@type": "Organization", name: SITE_CONFIG.name, url: base },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: base,
          logo: {
            "@type": "ImageObject",
            url: `${base}/assets/brand/logo-dark.png`,
          },
        },
      },
    ],
  };

  return (
    <article className="bg-[#F5F0E8] pt-32 pb-24 sm:pt-40 sm:pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="pt-container max-w-3xl">
        <nav
          aria-label="Breadcrumb"
          className="mb-7 flex flex-wrap items-center gap-1.5 text-xs font-display uppercase tracking-[0.12em] text-[#524E5D]"
        >
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
          <Link href="/insights" className="hover:underline">
            Insights
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
          <span className="text-[#17151D]">{article.category}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className="rounded-full px-3.5 py-1 font-display text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#17151D]"
            style={{ backgroundColor: article.accentHex }}
          >
            {article.category}
          </span>
          <span className="font-mono text-xs text-[#524E5D]">
            {article.readTime}
          </span>
        </div>

        <h1 className="mt-6 text-display-lg text-[#17151D]">{article.title}</h1>

        <p className="mt-6 text-lg sm:text-xl leading-relaxed text-[#524E5D]">
          {article.intro}
        </p>

        <div className="mt-10 space-y-10 border-t border-[#17151D]/12 pt-10">
          {article.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#17151D]">
                {sec.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#17151D]/85">
                {sec.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-[2rem] bg-[#17151D] p-7 text-[#F5F0E8] sm:p-9">
          <p className="eyebrow text-[#C7F36B]">Key Takeaways</p>
          <ul className="mt-5 space-y-3">
            {article.keyTakeaways.map((t) => (
              <li key={t} className="flex items-start gap-3 text-sm sm:text-base text-[#F5F0E8]/86">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0"
                  style={{ color: article.accentHex }}
                  aria-hidden="true"
                />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#17151D]/12 pt-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#17151D] hover:text-[#FF7357]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Insights
          </Link>
          <div className="flex flex-wrap gap-3">
            <Button href={article.relatedServiceHref} variant="outline" size="sm" showArrow>
              {article.relatedServiceLabel}
            </Button>
            <Button href="/contact" variant="coral" size="sm">
              Discuss Your Brand
              <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
