"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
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
  const mediaScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  const handleEnquire = (productName: string) => {
    onEnquireProduct?.(productName);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="products"
      className="relative border-b border-steel-border bg-graphite-950 py-24 sm:py-32"
    >
      <Container>
        {/* Asymmetric Editorial Section Header */}
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-steel-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
              Product Categories • Primary Focus
            </p>
            <EditorialTextReveal>
              <h2 className="font-display text-3xl leading-[1.02] font-semibold tracking-[-0.02em] text-silver-100 uppercase sm:text-5xl lg:text-[3.25rem]">
                ENGINEERED FOR EVERYDAY STRENGTH.
              </h2>
            </EditorialTextReveal>
          </div>
          <div className="space-y-3 lg:col-span-4">
            <p className="text-sm leading-relaxed text-silver-400">
              Leading with MS Wire Nails (Steel Nails), alongside Steel Rods,
              MS Wire, and J-Bolts.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-accent uppercase transition-colors hover:text-accent-hover"
            >
              <span>View Full Catalog</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Dominant STEEL NAILS Showcase */}
        <div className="mb-20 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div ref={mediaContainerRef} className="min-w-0 space-y-5 lg:col-span-7">
            <motion.div
              style={prefersReducedMotion ? undefined : { scale: mediaScale }}
              className="relative aspect-video overflow-hidden bg-[#040507]"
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
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite-950/75 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
                    {activeImage.label}
                  </p>
                  <p className="mt-0.5 text-xs text-silver-200">
                    {activeImage.caption}
                  </p>
                </div>
              </div>
            </motion.div>

            <div
              role="tablist"
              aria-label="Steel Nails gallery"
              className="grid grid-cols-2 gap-4 border-t border-steel-border pt-4 sm:grid-cols-4"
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
                    className="group relative pb-2 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-graphite-900">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 640px) 15vw, 45vw"
                        className={cn(
                          "object-cover transition-all duration-300 group-hover:scale-105",
                          isActive ? "opacity-100" : "opacity-55 group-hover:opacity-90"
                        )}
                      />
                    </div>
                    <p
                      className={cn(
                        "mt-2 truncate font-mono text-[10px] tracking-[0.12em] uppercase transition-colors",
                        isActive ? "text-silver-100" : "text-silver-500 group-hover:text-silver-300"
                      )}
                    >
                      {item.label}
                    </p>
                    {isActive && (
                      <motion.span
                        layoutId="gallery-active-line"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 space-y-8 lg:col-span-5 lg:pt-2">
            <div className="space-y-4">
              <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                Primary Product Line
              </p>
              <h3 className="font-display text-3xl font-bold tracking-tight text-silver-100 uppercase sm:text-4xl">
                STEEL NAILS ({primaryProduct.name})
              </h3>
              <p className="text-base leading-relaxed text-silver-300">
                {primaryProduct.description}
              </p>
            </div>

            <div className="border-t border-steel-border pt-6">
              <p className="font-mono text-[10px] tracking-[0.18em] text-silver-500 uppercase">
                Applications
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-y-3 gap-x-6 text-sm text-silver-200">
                {NAIL_USE_CASES.map((app) => (
                  <li key={app} className="flex items-center gap-2.5">
                    <span className="h-1 w-1 rounded-full bg-accent" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-steel-border pt-6">
              <MagneticButton
                type="button"
                variant="primary"
                size="lg"
                onClick={() => handleEnquire("Steel Nails (MS Wire Nails)")}
              >
                Request Bulk Quote
              </MagneticButton>
              <Link
                href={`/products/${primaryProduct.slug}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-silver-200 uppercase transition-colors hover:text-accent"
              >
                <span>Product Details</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
              </Link>
            </div>
          </div>
        </div>

        {/* Official Wire Nails Packaging Showcase */}
        <div className="mb-20 grid grid-cols-1 items-center gap-12 border-t border-steel-border pt-16 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-6">
            <div className="mx-auto w-full max-w-md overflow-hidden border border-steel-border bg-[#0b0d10] lg:mx-0">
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

          <div className="min-w-0 space-y-7 lg:col-span-6">
            <div className="space-y-4">
              <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                {STEEL_NAIL_PACKAGING.eyebrow}
              </p>
              <EditorialTextReveal>
                <h3 className="font-display text-3xl leading-[1.04] font-bold tracking-tight text-silver-100 uppercase sm:text-4xl">
                  {STEEL_NAIL_PACKAGING.title}
                </h3>
              </EditorialTextReveal>
              <p className="text-base leading-relaxed text-silver-300">
                {STEEL_NAIL_PACKAGING.description}
              </p>
            </div>

            <ul className="divide-y divide-steel-border border-y border-steel-border text-sm text-silver-200">
              {STEEL_NAIL_PACKAGING.highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 py-3.5">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <MagneticButton
                type="button"
                variant="primary"
                size="lg"
                onClick={() => handleEnquire("Steel Nails (MS Wire Nails)")}
              >
                Request Bulk Pack Quote
              </MagneticButton>
              <Link
                href={`/products/${primaryProduct.slug}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-silver-200 uppercase transition-colors hover:text-accent"
              >
                <span>View Wire Nails Details</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
              </Link>
            </div>
          </div>
        </div>

        {/* Secondary Categories with Original Migrated Wix Product Images */}
        <div className="space-y-8 border-t border-steel-border pt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-silver-400 uppercase">
                Supporting Steel &amp; Hardware
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-silver-100 sm:text-3xl">
                Secondary Product Categories
              </h3>
            </div>
            <Link
              href="/products"
              className="font-mono text-[11px] tracking-[0.14em] text-silver-400 uppercase transition-colors hover:text-accent"
            >
              All {secondaryProducts.length + 1} Categories →
            </Link>
          </div>

          <div className="divide-y divide-steel-border border-y border-steel-border">
            {secondaryProducts.map((product) => (
              <motion.div
                key={product.id}
                whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="group grid grid-cols-1 items-center gap-6 py-7 transition-colors hover:bg-graphite-900/35 sm:px-3 md:grid-cols-12"
              >
                <div className="relative aspect-square w-full max-w-[140px] overflow-hidden bg-graphite-900 md:col-span-2 md:max-w-none">
                  <Image
                    src={product.image_url}
                    alt={product.image_alt || product.name}
                    fill
                    sizes="(min-width: 768px) 16vw, 140px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="space-y-1 md:col-span-3">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                    {`0${product.display_order} / ${product.category}`}
                  </span>
                  <h4 className="font-display text-xl font-semibold text-silver-100">
                    <Link
                      href={`/products/${product.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {product.name}
                    </Link>
                  </h4>
                </div>

                <p className="text-sm leading-relaxed text-silver-400 md:col-span-4">
                  {product.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 md:col-span-3 md:justify-end">
                  <Link
                    href={`/products/${product.seo_slug || product.slug}`}
                    className="font-mono text-[11px] tracking-[0.12em] text-silver-400 uppercase transition-colors hover:text-silver-100"
                  >
                    Details
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleEnquire(product.name)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-silver-200 uppercase transition-colors hover:text-accent"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
