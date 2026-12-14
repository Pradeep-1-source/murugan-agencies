"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Building2, Clock, MapPin, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";
import { EditorialTextReveal } from "@/components/animations/EditorialTextReveal";
import { COMPANY_INFO } from "@/lib/company";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(mediaRef.current, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(contentRef.current, {
        y: 24,
        opacity: 0,
        duration: 0.7,
        delay: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="company-profile"
      ref={sectionRef}
      className="relative border-b border-[#D8DCDE] bg-[#F5F5F2] py-24 text-[#202326] sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Industrial Imagery Frame on Steel Grey */}
          <div ref={mediaRef} className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-md border border-[#D8DCDE] bg-[#E5E7E8] shadow-[0_18px_48px_-24px_rgba(32,35,38,0.22)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#17191B]">
                <Image
                  src="/images/company/murugan-workshop.webp"
                  alt="Murugan Agencies industrial wire and steel manufacturing workshop"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17191B]/70 via-transparent to-transparent"
                />
              </div>

              {/* Continuity Strip with Solo Polished Steel Nail */}
              <div className="grid grid-cols-1 items-center gap-4 border-t border-[#D8DCDE] bg-white p-4 sm:grid-cols-12 sm:p-5">
                <div className="relative aspect-video overflow-hidden rounded-sm border border-[#D8DCDE] bg-[#17191B] sm:col-span-4">
                  <Image
                    src="/frames/steel-nail/ezgif-frame-205.jpg"
                    alt="Polished silver MS wire steel nail profile"
                    fill
                    sizes="(min-width: 640px) 18vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1 sm:col-span-8">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#E66A2C] uppercase">
                    Material Focus • Madurai
                  </p>
                  <p className="font-display text-sm font-semibold text-[#202326]">
                    MS Wire Nails &amp; Industrial Steel Supply
                  </p>
                  <p className="font-mono text-[11px] text-[#70777D]">
                    Melur, Madurai • Tamil Nadu
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Company Introduction on Warm White */}
          <div ref={contentRef} className="min-w-0 space-y-7 lg:col-span-6">
            <div className="space-y-3">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#E66A2C] uppercase">
                Murugan Agencies • Company Profile
              </p>
              <EditorialTextReveal>
                <h2 className="font-display text-3xl leading-[1.04] font-semibold tracking-[-0.02em] text-[#202326] uppercase sm:text-4xl lg:text-[2.75rem]">
                  STRENGTH BUILT ON RELIABILITY.
                </h2>
              </EditorialTextReveal>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#202326]">
              <p>
                Murugan Agencies is an industrial manufacturing and sales
                business offering steel nails and hardware products for
                construction and industrial requirements.
              </p>
              <p className="text-[#70777D]">
                With a focus on MS Wire Nails (Steel Nails), we also supply
                Steel Rods and MS Wire to builders, hardware retail counters, and
                wholesale distributors across Madurai and Tamil Nadu.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 border-t border-[#D8DCDE] pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-md border border-[#D8DCDE] bg-white p-4">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E66A2C]" />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#70777D] uppercase">
                    GST Registration
                  </p>
                  <p className="mt-1 font-mono text-xs font-medium text-[#202326]">
                    {COMPANY_INFO.gstNumber}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-md border border-[#D8DCDE] bg-white p-4">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E66A2C]" />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#70777D] uppercase">
                    Primary Focus
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#202326]">
                    MS Wire Nails (Steel Nails)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-md border border-[#D8DCDE] bg-white p-4 sm:col-span-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E66A2C]" />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#70777D] uppercase">
                    Headquarters
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#202326]">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-md border border-[#D8DCDE] bg-white p-4 sm:col-span-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E66A2C]" />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#70777D] uppercase">
                    Business Hours
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#202326]">
                    {COMPANY_INFO.businessHours}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-1">
              <ShinyButton href="/products" size="md" tone="charcoal">
                <span>Explore Products</span>
                <ArrowUpRight className="h-4 w-4" />
              </ShinyButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
