"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";
import { EditorialTextReveal } from "@/components/animations/EditorialTextReveal";
import { STEEL_NAIL_GALLERY, STEEL_NAIL_PACKAGING } from "@/lib/company";
import { SUPABASE_READY_PRODUCTS } from "@/lib/catalog";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import type { SupabaseProduct } from "@/types";

interface ProductsSectionProps {
  products?: readonly SupabaseProduct[];
  onEnquireProduct?: (productName: string) => void;
}

const NAIL_USE_CASES = [
  "Carpentry",
  "Construction",
  "Packaging",
  "General Hardware",
] as const;

export function ProductsSection({
  products = SUPABASE_READY_PRODUCTS,
  onEnquireProduct,
}: ProductsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const activeImage = STEEL_NAIL_GALLERY[activeGalleryIdx];

  const primaryProduct =
    products.find((p) => p.is_featured) ?? products[0] ?? SUPABASE_READY_PRODUCTS[0];
  const secondaryProducts = products.filter((p) => p.id !== primaryProduct.id);

  const mediaContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: mediaContainerRef,
    offset: ["start end", "center center"],
  });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  const handleEnquire = (productName: string) => {
    onEnquireProduct?.(productName);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="products" className="relative bg-[#F5F5F2] text-[#202326]">
      {/* Part 1: Flagship MS Wire Nails Header & Charcoal Highlight */}
      <div className="border-b border-[#D8DCDE] py-24 sm:py-28">
        <Container>
          <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#D8DCDE] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3 lg:col-span-8">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#E66A2C] uppercase">
                Product Categories • Primary Flagship
              </p>
              <EditorialTextReveal>
                <h2 className="font-display text-3xl leading-[1.02] font-semibold tracking-[-0.02em] text-[#202326] uppercase sm:text-5xl lg:text-[3.25rem]">
                  ENGINEERED FOR EVERYDAY STRENGTH.
                </h2>
              </EditorialTextReveal>
            </div>
            <div className="space-y-3 lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#70777D]">
                Led by our flagship MS Wire Nails (Steel Nails), alongside
                confirmed supporting lines in Steel Rods and MS Wire.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#E66A2C] uppercase transition-colors hover:text-[#202326]"
              >
                <span>View Full Catalog</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Selective Charcoal Showcase Panel for Flagship MS Wire Nails */}
          <div className="overflow-hidden rounded-lg border border-[#24272A] bg-[#17191B] p-6 text-[#F5F5F2] shadow-[0_24px_60px_-28px_rgba(23,25,27,0.5)] sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div ref={mediaContainerRef} className="min-w-0 space-y-5 lg:col-span-7">
                <motion.div
                  style={prefersReducedMotion ? undefined : { scale: mediaScale }}
                  className="relative aspect-video overflow-hidden rounded-md border border-white/10 bg-[#0d0f11]"
                >
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover transition-opacity duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17191B]/85 via-transparent to-transparent"
                  />
                  <div className="pointer-events-none absolute right-5 bottom-4 left-5 flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#E66A2C] uppercase">
                        {activeImage.label}
                      </p>
                      <p className="mt-0.5 text-xs text-[#E5E7E8]">
                        {activeImage.caption}
                      </p>
                    </div>
                  </div>
                </motion.div>

                <div
                  role="tablist"
                  aria-label="Steel Nails gallery"
                  className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 sm:grid-cols-4"
                >
                  {STEEL_NAIL_GALLERY.map((item, idx) => {
                    const isActive = idx === activeGalleryIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveGalleryIdx(idx)}
                        className="group relative pb-2 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E66A2C]"
                      >
                        <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-white/10 bg-[#24272A]">
                          <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            sizes="(min-width: 640px) 15vw, 45vw"
                            className={cn(
                              "object-cover transition-all duration-300 group-hover:scale-105",
                              isActive
                                ? "opacity-100"
                                : "opacity-60 group-hover:opacity-90"
                            )}
                          />
                        </div>
                        <p
                          className={cn(
                            "mt-2 truncate font-mono text-[10px] tracking-[0.12em] uppercase transition-colors",
                            isActive
                              ? "text-[#F5F5F2]"
                              : "text-[#AEB4B8] group-hover:text-[#F5F5F2]"
                          )}
                        >
                          {item.label}
                        </p>
                        {isActive && (
                          <motion.span
                            layoutId="gallery-active-line"
                            className="absolute inset-x-0 bottom-0 h-[2px] bg-[#E66A2C]"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 32,
                            }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="min-w-0 space-y-8 lg:col-span-5 lg:pt-1">
                <div className="space-y-4">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#E66A2C] uppercase">
                    Primary Flagship Product • #01
                  </p>
                  <h3 className="font-display text-3xl font-bold tracking-tight text-[#F5F5F2] uppercase sm:text-4xl">
                    STEEL NAILS ({primaryProduct.name})
                  </h3>
                  <p className="text-base leading-relaxed text-[#AEB4B8]">
                    {primaryProduct.description}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#AEB4B8] uppercase">
                    Primary Applications
                  </p>
                  <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#E5E7E8]">
                    {NAIL_USE_CASES.map((app) => (
                      <li key={app} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E66A2C]" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                  <ShinyButton
                    type="button"
                    size="lg"
                    tone="orange"
                    onClick={() => handleEnquire("Steel Nails (MS Wire Nails)")}
                  >
                    <span>Request Bulk Quote</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </ShinyButton>
                  <Link
                    href={`/products/${primaryProduct.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-[#E5E7E8] uppercase transition-colors hover:text-[#E66A2C]"
                  >
                    <span>Product Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#E66A2C]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Part 2: Official Nail Packaging Showcase on Steel Grey Surface */}
      <div className="border-b border-[#D8DCDE] bg-[#E5E7E8] py-24 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-6">
              <div className="mx-auto w-full max-w-md rounded-lg border border-[#24272A] bg-[#17191B] p-3 shadow-[0_24px_64px_-24px_rgba(23,25,27,0.45)] sm:p-4 lg:mx-0">
                <div className="overflow-hidden rounded-sm border border-[#AEB4B8]/25 bg-[#17191B]">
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
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#E66A2C] uppercase">
                  {STEEL_NAIL_PACKAGING.eyebrow}
                </p>
                <EditorialTextReveal>
                  <h3 className="font-display text-3xl leading-[1.04] font-bold tracking-tight text-[#202326] uppercase sm:text-4xl lg:text-[2.75rem]">
                    {STEEL_NAIL_PACKAGING.title}
                  </h3>
                </EditorialTextReveal>
                <p className="text-base leading-relaxed text-[#202326]">
                  {STEEL_NAIL_PACKAGING.description}
                </p>
              </div>

              <ul className="divide-y divide-[#D8DCDE] rounded-md border border-[#D8DCDE] bg-white px-5 text-sm text-[#202326]">
                {STEEL_NAIL_PACKAGING.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 py-3.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E66A2C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <ShinyButton
                  type="button"
                  size="lg"
                  tone="orange"
                  onClick={() => handleEnquire("Steel Nails (MS Wire Nails)")}
                >
                  <span>Request Bulk Pack Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </ShinyButton>
                <ShinyButton href={`/products/${primaryProduct.slug}`} size="lg" tone="charcoal">
                  <span>Explore Products</span>
                  <ArrowUpRight className="h-4 w-4" />
                </ShinyButton>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Part 3: Confirmed Supporting Products (Steel Rods & MS Wire) on Warm White */}
      <div className="border-b border-[#D8DCDE] bg-[#F5F5F2] py-20 sm:py-24">
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-3 border-b border-[#D8DCDE] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#70777D] uppercase">
                Supporting Steel &amp; Wire Range
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#202326] sm:text-3xl">
                Confirmed Supporting Products
              </h3>
            </div>
            <Link
              href="/products"
              className="font-mono text-xs font-semibold tracking-[0.14em] text-[#E66A2C] uppercase transition-colors hover:text-[#202326]"
            >
              All {products.length} Products →
            </Link>
          </div>

          <div
            className={cn(
              "grid grid-cols-1 gap-8",
              secondaryProducts.length === 1 ? "md:grid-cols-1" : "md:grid-cols-2"
            )}
          >
            {secondaryProducts.map((product) => (
              <motion.article
                key={product.id}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="group flex flex-col justify-between overflow-hidden rounded-md border border-[#D8DCDE] bg-white p-6 transition-shadow hover:border-[#AEB4B8] hover:shadow-[0_14px_34px_-18px_rgba(32,35,38,0.2)] sm:p-8"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-semibold tracking-[0.16em] text-[#E66A2C] uppercase">
                      {`0${product.display_order} / ${product.category}`}
                    </span>
                    <span className="text-[#70777D] uppercase">Bulk Supply</span>
                  </div>

                  <Link
                    href={`/products/${product.seo_slug || product.slug}`}
                    className="relative block aspect-[16/10] overflow-hidden rounded-sm border border-[#D8DCDE] bg-[#E5E7E8]"
                  >
                    <Image
                      src={product.image_url}
                      alt={product.image_alt || product.name}
                      fill
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="space-y-2">
                    <h4 className="font-display text-2xl font-semibold text-[#202326]">
                      <Link
                        href={`/products/${product.seo_slug || product.slug}`}
                        className="transition-colors hover:text-[#E66A2C]"
                      >
                        {product.name}
                      </Link>
                    </h4>
                    <p className="text-sm leading-relaxed text-[#70777D]">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#D8DCDE] pt-5">
                  <Link
                    href={`/products/${product.seo_slug || product.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#202326] uppercase transition-colors hover:text-[#E66A2C]"
                  >
                    <span>Product Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#E66A2C]" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleEnquire(product.name)}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#D8DCDE] bg-[#F5F5F2] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#202326] uppercase transition-colors hover:border-[#E66A2C] hover:text-[#E66A2C]"
                  >
                    <span>Enquire Now</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#E66A2C]" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
