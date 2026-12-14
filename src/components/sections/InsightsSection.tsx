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
      className="border-b border-[#D8DCDE] bg-[#F5F5F2] py-24 text-[#202326] sm:py-28"
    >
      <Container>
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#D8DCDE] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#E66A2C] uppercase">
              Latest Insights
            </p>
            <EditorialTextReveal>
              <h2 className="font-display text-3xl leading-[1.04] font-semibold tracking-[-0.02em] text-[#202326] uppercase sm:text-5xl">
                MATERIAL GUIDES &amp; INDUSTRY NOTES.
              </h2>
            </EditorialTextReveal>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#E66A2C] uppercase transition-colors hover:text-[#202326]"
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
              className="group flex flex-col justify-between overflow-hidden rounded-md border border-[#D8DCDE] bg-white p-6 transition-shadow hover:border-[#AEB4B8] hover:shadow-[0_14px_34px_-18px_rgba(32,35,38,0.18)]"
            >
              <div className="space-y-4">
                <Link
                  href={`/insights/${post.slug}`}
                  className="relative block aspect-[16/9] overflow-hidden rounded-sm border border-[#D8DCDE] bg-[#E5E7E8]"
                >
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="flex items-center gap-3 font-mono text-[11px] text-[#70777D]">
                  <span>{post.publishedLabel}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="font-display text-xl leading-snug font-semibold text-[#202326]">
                  <Link
                    href={`/insights/${post.slug}`}
                    className="transition-colors hover:text-[#E66A2C]"
                  >
                    {post.title}
                  </Link>
                </h3>

                <p className="text-sm leading-relaxed text-[#70777D]">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 border-t border-[#D8DCDE] pt-4">
                <Link
                  href={`/insights/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#202326] uppercase transition-colors hover:text-[#E66A2C]"
                >
                  <span>Read Article</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E66A2C]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
