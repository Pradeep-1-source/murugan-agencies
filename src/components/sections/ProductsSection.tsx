"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";
import { EditorialTextReveal } from "@/components/animations/EditorialTextReveal";
import { STEEL_NAIL_PACKAGING } from "@/lib/company";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { SupabaseProduct } from "@/types";

interface ProductsSectionProps {
  products: readonly SupabaseProduct[];
  onEnquireProduct?: (productName: string) => void;
}

export function ProductsSection({
  products,
  onEnquireProduct,
}: ProductsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const handleEnquire = (productName: string) => {
    onEnquireProduct?.(productName);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="products" className="relative bg-[#151719] text-[#FFFFFF]">
      {/* Dynamic Published Product Catalog Grid */}
      <div className="border-b border-[#343A40] py-24 sm:py-28">
        <Container>
          <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#343A40] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3 lg:col-span-8">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FF6B26] uppercase">
                Product Catalogue • Live Inventory
              </p>
              <EditorialTextReveal>
                <h2 className="font-display text-3xl leading-[1.02] font-semibold tracking-[-0.02em] text-[#FFFFFF] uppercase sm:text-5xl lg:text-[3.25rem]">
                  ENGINEERED FOR EVERYDAY STRENGTH.
                </h2>
              </EditorialTextReveal>
            </div>
            <div className="space-y-3 lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#B8BEC4]">
                Industrial wire nails, steel rods, wire, and hardware products
                supplied for builders, contractors, and wholesale hardware
                stores.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#FF6B26] uppercase transition-colors hover:text-[#FFFFFF]"
              >
                <span>View Full Catalog ({products.length})</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {products.length === 0 ? (
            <div className="rounded-md border border-[#343A40] bg-[#1C2023] p-12 text-center">
              <p className="text-base text-[#B8BEC4]">
                No published products are currently listed. Publish products from
                the Admin Dashboard to display them here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product, index) => {
                const detailHref = `/products/${product.seo_slug || product.slug}`;
                const coverSrc = product.image_url || product.gallery[0] || "";
                const coverAlt = product.image_alt || product.name;

                return (
                  <motion.article
                    key={product.id}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="group flex flex-col justify-between overflow-hidden rounded-md border border-[#343A40] bg-[#1C2023] p-6 shadow-[0_18px_42px_-22px_rgba(0,0,0,0.8)] transition-all hover:border-[#FF6B26]/65"
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="font-semibold tracking-[0.14em] text-[#FF6B26] uppercase">
                          {`${String(index + 1).padStart(2, "0")} / ${product.category}`}
                        </span>
                        <span className="text-[#B8BEC4] uppercase">
                          {product.price !== null
                            ? `₹${product.price}`
                            : "Bulk Quote"}
                        </span>
                      </div>

                      <Link
                        href={detailHref}
                        className="relative block aspect-[4/3] overflow-hidden rounded-sm border border-[#343A40] bg-[#111315]"
                      >
                        {coverSrc ? (
                          <Image
                            src={coverSrc}
                            alt={coverAlt}
                            fill
                            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[#B8BEC4]">
                            <ImageOff className="h-7 w-7" />
                          </div>
                        )}
                      </Link>

                      <div className="space-y-2">
                        <h3 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                          <Link
                            href={detailHref}
                            className="transition-colors hover:text-[#FF6B26]"
                          >
                            {product.name}
                          </Link>
                        </h3>
                        <p className="line-clamp-3 text-sm leading-relaxed text-[#B8BEC4]">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#343A40] pt-5">
                      <Link
                        href={detailHref}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#FFFFFF] uppercase transition-colors hover:text-[#FF6B26]"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#FF6B26]" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleEnquire(product.name)}
                        className="inline-flex items-center gap-1.5 rounded-sm bg-[#FF6B26] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#e85a17]"
                      >
                        <span>Enquire Now</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#FFFFFF]" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </Container>
      </div>

      {/* Official Nail Packaging Showcase on Deep Charcoal Surface */}
      <div className="border-b border-[#343A40] bg-[#111315] py-24 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-6">
              <div className="mx-auto w-full max-w-md rounded-lg border border-[#343A40] bg-[#1C2023] p-3 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.85)] sm:p-4 lg:mx-0">
                <div className="overflow-hidden rounded-sm border border-[#343A40] bg-[#111315]">
                  <Image
                    src={STEEL_NAIL_PACKAGING.imageSrc}
                    alt={STEEL_NAIL_PACKAGING.imageAlt}
                    width={STEEL_NAIL_PACKAGING.width}
                    height={STEEL_NAIL_PACKAGING.height}
                    sizes="(min-width: 1024px) 448px, 100vw"
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="min-w-0 space-y-7 lg:col-span-6">
              <div className="space-y-4">
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FF6B26] uppercase">
                  {STEEL_NAIL_PACKAGING.eyebrow}
                </p>
                <EditorialTextReveal>
                  <h3 className="font-display text-3xl leading-[1.04] font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-4xl lg:text-[2.75rem]">
                    {STEEL_NAIL_PACKAGING.title}
                  </h3>
                </EditorialTextReveal>
                <p className="text-base leading-relaxed text-[#B8BEC4]">
                  {STEEL_NAIL_PACKAGING.description}
                </p>
              </div>

              <ul className="divide-y divide-[#343A40] rounded-md border border-[#343A40] bg-[#1C2023] px-5 text-sm text-[#FFFFFF]">
                {STEEL_NAIL_PACKAGING.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 py-3.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B26]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <ShinyButton
                  type="button"
                  size="lg"
                  tone="orange"
                  onClick={() => handleEnquire("MS Wire Nails")}
                >
                  <span>Request Bulk Pack Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </ShinyButton>
                <ShinyButton href="/products" size="lg" tone="charcoal">
                  <span>Explore Products</span>
                  <ArrowUpRight className="h-4 w-4" />
                </ShinyButton>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
