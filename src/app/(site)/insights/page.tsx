import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { getPublicCompanySettings, getPublicSeoSettings } from "@/lib/data-store";
import { MIGRATED_BLOG_POSTS } from "@/lib/insights";
import { getSiteOrigin, resolveAbsoluteUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [seo, company] = await Promise.all([
    getPublicSeoSettings(),
    getPublicCompanySettings(),
  ]);
  const origin = getSiteOrigin(seo);
  const canonical = `${origin}/insights`;
  const title = "Steel & Wire Insights | Industry Material Guides";
  const description = `Material guides on structural steel rods and mild steel (MS) wire from ${company.name} in Madurai.`;
  const ogImg = resolveAbsoluteUrl(MIGRATED_BLOG_POSTS[0].coverImage, origin);

  return {
    title,
    description,
    keywords: [
      "Steel Rods Supplier",
      "MS Wire",
      "Steel Nails Manufacturers",
      "Murugan Agencies Madurai",
    ],
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      url: canonical,
      images: [{ url: ogImg, alt: MIGRATED_BLOG_POSTS[0].coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${company.name}`,
      description,
      images: [ogImg],
    },
  };
}

export default async function InsightsPage() {
  const seo = await getPublicSeoSettings();
  const origin = getSiteOrigin(seo);

  return (
    <div className="bg-[#111315] pt-28 pb-24 text-[#FFFFFF] sm:pt-36 sm:pb-32">
      <Container>
        <Breadcrumbs
          id="insights-breadcrumb-jsonld"
          origin={origin}
          items={[
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
          ]}
        />

        <div className="mb-14 border-b border-[#343A40] pb-10">
          <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FF6B26] uppercase">
            Blog &amp; Material Guides
          </p>
          <h1 className="mt-3 font-display text-4xl leading-[0.98] font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-6xl">
            LATEST INSIGHTS.
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {MIGRATED_BLOG_POSTS.map((post, idx) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-md border border-[#343A40] bg-[#1C2023] p-6 shadow-[0_18px_42px_-22px_rgba(0,0,0,0.8)] transition-all hover:border-[#FF6B26]/65"
            >
              <div className="space-y-4">
                <Link
                  href={`/insights/${post.slug}`}
                  className="relative block aspect-[16/9] overflow-hidden rounded-sm border border-[#343A40] bg-[#151719]"
                >
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    priority={idx === 0}
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <p className="font-mono text-[11px] text-[#9AA2AA]">
                  {post.author} • {post.publishedLabel} • {post.readTime}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                  <Link
                    href={`/insights/${post.slug}`}
                    className="transition-colors hover:text-[#FF6B26]"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="text-sm leading-relaxed text-[#B8BEC4]">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 border-t border-[#343A40] pt-4">
                <Link
                  href={`/insights/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#FFFFFF] uppercase transition-colors hover:text-[#FF6B26]"
                >
                  <span>Read Full Article</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FF6B26]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
