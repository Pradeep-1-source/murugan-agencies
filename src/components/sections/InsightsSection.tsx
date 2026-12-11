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
      className="border-b border-steel-border bg-graphite-950 py-24 sm:py-32"
    >
      <Container>
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-steel-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
              Latest Insights
            </p>
            <EditorialTextReveal>
              <h2 className="font-display text-3xl leading-[1.04] font-semibold tracking-[-0.02em] text-silver-100 uppercase sm:text-5xl">
                MATERIAL GUIDES &amp; INDUSTRY NOTES.
              </h2>
            </EditorialTextReveal>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-accent uppercase transition-colors hover:text-accent-hover"
            >
              <span>Read All Articles</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {MIGRATED_BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between border-t border-steel-border pt-6"
            >
              <div className="space-y-4">
                <Link
                  href={`/insights/${post.slug}`}
                  className="relative block aspect-[16/9] overflow-hidden bg-graphite-900"
                >
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="flex items-center gap-3 font-mono text-[11px] text-silver-500">
                  <span>{post.publishedLabel}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="font-display text-xl leading-snug font-semibold text-silver-100">
                  <Link
                    href={`/insights/${post.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {post.title}
                  </Link>
                </h3>

                <p className="text-sm leading-relaxed text-silver-400">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  href={`/insights/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-silver-200 uppercase transition-colors hover:text-accent"
                >
                  <span>Read Article</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
