"use client";

import { Container } from "@/components/ui/Container";
import { EditorialTextReveal } from "@/components/animations/EditorialTextReveal";
import { IndustriesMarquee } from "@/components/ui/industries-marquee";
import { APPLICATIONS_LIST } from "@/lib/company";

export function ApplicationsSection() {
  return (
    <section
      id="applications"
      className="border-b border-[#343A40] bg-[#151719] py-24 text-[#FFFFFF] sm:py-28"
    >
      <Container>
        <div className="mb-12 grid grid-cols-1 gap-6 border-b border-[#343A40] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FF6B26] uppercase">
              Industries &amp; Applications
            </p>
            <EditorialTextReveal>
              <h2 className="font-display text-3xl leading-[1.04] font-semibold tracking-[-0.02em] text-[#FFFFFF] uppercase sm:text-5xl">
                BUILT FOR REAL-WORLD APPLICATIONS.
              </h2>
            </EditorialTextReveal>
          </div>
          <p className="text-sm leading-relaxed text-[#B8BEC4] lg:col-span-4">
            Supporting construction, carpentry, packaging, hardware retail, and
            wholesale buyers anchored by our flagship MS Wire Nails.
          </p>
        </div>

        <IndustriesMarquee items={APPLICATIONS_LIST} />
      </Container>
    </section>
  );
}
