"use client";

import { useEffect, useRef } from "react";
import { Building2, MapPin, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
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
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(contentRef.current, {
        y: 28,
        opacity: 0,
        duration: 0.75,
        delay: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-b border-steel-border bg-graphite-950 py-20 sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Cinematic Industrial Imagery from New Sequence */}
          <div ref={mediaRef} className="min-w-0 lg:col-span-6">
            <div className="relative overflow-hidden rounded-sm border border-steel-border-strong bg-graphite-900">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/frames/steel-nail/ezgif-frame-150.jpg"
                  alt="Steel nail precision forming press at industrial facility"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite-950/90 via-graphite-950/20 to-transparent" />
              </div>

              {/* Inset Nail Continuity Visual */}
              <div className="grid grid-cols-1 items-center gap-4 border-t border-steel-border bg-graphite-900/95 p-4 sm:grid-cols-12 sm:p-5">
                <div className="overflow-hidden rounded-sm border border-steel-border bg-graphite-950 sm:col-span-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/frames/steel-nail/ezgif-frame-205.jpg"
                    alt="Polished silver steel nail profile"
                    loading="lazy"
                    className="aspect-video w-full object-cover"
                  />
                </div>
                <div className="space-y-1 sm:col-span-8">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                    Material Continuity
                  </p>
                  <p className="font-display text-sm font-semibold text-silver-100">
                    Steel Nail Manufacturing &amp; Hardware Supply
                  </p>
                  <p className="font-mono text-[11px] text-silver-400">
                    Melur, Madurai • Tamil Nadu
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Verified Company Introduction */}
          <div ref={contentRef} className="min-w-0 space-y-7 lg:col-span-6">
            <div className="space-y-3">
              <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
                02 // About Murugan Agencies
              </p>
              <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-tight text-silver-100 uppercase sm:text-4xl lg:text-[2.75rem]">
                STRENGTH BEGINS WITH THE RIGHT MATERIAL.
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-silver-300">
              <p>
                Murugan Agencies is an industrial manufacturing and sales
                business offering steel nails and hardware products for
                construction and industrial requirements.
              </p>
              <p className="text-silver-400">
                With a focus on steel nail supply, the company also offers
                supporting steel and hardware products for different customer
                requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-steel-border pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-sm border border-steel-border bg-graphite-900/75 p-4">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-silver-500 uppercase">
                    GST Registration
                  </p>
                  <p className="mt-1 font-mono text-xs text-silver-100">
                    {COMPANY_INFO.gstNumber}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-sm border border-steel-border bg-graphite-900/75 p-4">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-silver-500 uppercase">
                    Primary Focus
                  </p>
                  <p className="mt-1 text-xs text-silver-100">
                    Steel Nails (MS Wire Nails)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-sm border border-steel-border bg-graphite-900/75 p-4 sm:col-span-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-silver-500 uppercase">
                    Headquarters
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-silver-300">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
