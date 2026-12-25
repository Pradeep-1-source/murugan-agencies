import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EditorialTextReveal } from "@/components/animations/EditorialTextReveal";
import { MIGRATED_BLOG_POSTS } from "@/lib/insights";

export function InsightsSection() {
  return (
    <section
      id="insights"
      className="border-b border-[#343A40] bg-[#151719] py-24 text-[#FFFFFF] sm:py-28"
    >
      <Container>
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#343A40] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FF6B26] uppercase">
              Latest Insights
            </p>
            <EditorialTextReveal>
              <h2 className="font-display text-3xl leading-[1.04] font-semibold tracking-[-0.02em] text-[#FFFFFF] uppercase sm:text-5xl">
                MATERIAL GUIDES &amp; INDUSTRY NOTES.
              </h2>
            </EditorialTextReveal>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#FF6B26] uppercase transition-colors hover:text-[#FFFFFF]"
            >
              <span>Read All Articles</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {MIGRATED_BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-md border border-[#343A40] bg-[#1C2023] p-6 shadow-[0_18px_42px_-22px_rgba(0,0,0,0.8)] transition-all hover:border-[#FF6B26]/65"
            >
              <div className="space-y-4">
                <Link
                  href={`/insights/${post.slug}`}
                  className="relative block aspect-[16/9] overflow-hidden rounded-sm border border-[#343A40] bg-[#111315]"
                >
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="flex items-center gap-3 font-mono text-[11px] text-[#9AA2AA]">
                  <span>{post.publishedLabel}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="font-display text-xl leading-snug font-semibold text-[#FFFFFF]">
                  <Link
                    href={`/insights/${post.slug}`}
                    className="transition-colors hover:text-[#FF6B26]"
                  >
                    {post.title}
                  </Link>
                </h3>

                <p className="text-sm leading-relaxed text-[#B8BEC4]">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 border-t border-[#343A40] pt-4">
                <Link
                  href={`/insights/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#FFFFFF] uppercase transition-colors hover:text-[#FF6B26]"
                >
                  <span>Read Article</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FF6B26]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
