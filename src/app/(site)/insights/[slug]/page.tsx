import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";
import { getPublicCompanySettings, getPublicSeoSettings } from "@/lib/data-store";
import { MIGRATED_BLOG_POSTS, getBlogPostBySlug } from "@/lib/insights";
import {
  buildBlogPostingJsonLd,
  getSiteOrigin,
  resolveAbsoluteUrl,
} from "@/lib/seo";

interface InsightArticleProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MIGRATED_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: InsightArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  const [seo, company] = await Promise.all([
    getPublicSeoSettings(),
    getPublicCompanySettings(),
  ]);

  if (!post) {
    return {
      title: `Article Not Found`,
      robots: { index: false, follow: false },
    };
  }

  const origin = getSiteOrigin(seo);
  const canonical = `${origin}/insights/${post.slug}`;
  const ogImg = resolveAbsoluteUrl(post.coverImage, origin);

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: `${post.title} | ${company.name}`,
      description: post.excerpt,
      url: canonical,
      images: [{ url: ogImg, alt: post.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogImg],
    },
  };
}

async function InsightArticleContent({
  params,
}: InsightArticleProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const [seo, company] = await Promise.all([
    getPublicSeoSettings(),
    getPublicCompanySettings(),
  ]);
  const origin = getSiteOrigin(seo);
  const articleLd = buildBlogPostingJsonLd(post, company, seo, origin);

  return (
    <article className="bg-[#F5F5F2] pt-28 pb-24 text-[#202326] sm:pt-36 sm:pb-32">
      <JsonLdScript id={`insight-jsonld-${post.slug}`} data={articleLd} />
      <Container>
        <div className="mx-auto max-w-3xl rounded-lg border border-[#D8DCDE] bg-white p-6 shadow-sm sm:p-10">
          <Breadcrumbs
            id={`insight-breadcrumb-${post.slug}`}
            origin={origin}
            items={[
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights" },
              { name: post.title, path: `/insights/${post.slug}` },
            ]}
          />

          <Link
            href="/insights"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#70777D] uppercase transition-colors hover:text-[#E66A2C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Insights</span>
          </Link>

          <header className="mt-8 space-y-4 border-b border-[#D8DCDE] pb-8">
            <p className="font-mono text-xs font-semibold text-[#E66A2C] uppercase">
              {post.author} • {post.publishedLabel} • {post.readTime}
            </p>
            <h1 className="font-display text-3xl leading-[1.08] font-bold tracking-tight text-[#202326] sm:text-5xl">
              {post.title}
            </h1>
            <p className="text-base leading-relaxed text-[#70777D]">
              {post.excerpt}
            </p>
          </header>

          <div className="relative my-8 aspect-[16/9] overflow-hidden rounded-sm border border-[#D8DCDE] bg-[#E5E7E8]">
            <Image
              src={post.coverImage}
              alt={post.coverAlt}
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#202326]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p.slice(0, 32)}
                    className="text-base leading-relaxed text-[#70777D]"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-3 border-l-2 border-[#E66A2C]/45 pl-5">
                    {section.bullets.map((b) => (
                      <li
                        key={b.label}
                        className="text-sm leading-relaxed text-[#70777D]"
                      >
                        <strong className="font-semibold text-[#202326]">
                          {b.label}:{" "}
                        </strong>
                        {b.detail}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#D8DCDE] pt-8 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-sm text-[#70777D]">
                Need bulk specifications or pricing from {company.name}?
              </p>
              <Link
                href="/products"
                className="inline-block font-mono text-xs font-semibold tracking-[0.12em] text-[#E66A2C] uppercase transition-colors hover:text-[#202326]"
              >
                Explore Products Catalog →
              </Link>
            </div>
            <ShinyButton href="/#contact" size="md" tone="orange">
              <span>Request a Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </ShinyButton>
          </div>
        </div>
      </Container>
    </article>
  );
}

export default function InsightArticlePage(props: InsightArticleProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5F5F2]" />}>
      <InsightArticleContent params={props.params} />
    </Suspense>
  );
}
