import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { EditorialTextReveal } from "@/components/animations/EditorialTextReveal";
import { COMPANY_INFO, WHY_MURUGAN_STRENGTHS } from "@/lib/company";

export function WhyChooseUsSection() {
  return (
    <section
      id="why-murugan"
      className="border-b border-steel-border bg-graphite-950 py-24 sm:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Editorial Statement + Solo Nail Visual Continuity */}
          <div className="min-w-0 space-y-8 lg:col-span-5">
            <div className="space-y-3">
              <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
                Why Murugan Agencies
              </p>
              <EditorialTextReveal>
                <h2 className="font-display text-3xl leading-[1.05] font-semibold tracking-[-0.02em] text-silver-100 uppercase sm:text-4xl lg:text-[2.6rem]">
                  Focused Supply. Clear Quotations.
                </h2>
              </EditorialTextReveal>
            </div>

            <p className="text-base leading-relaxed text-silver-400">
              {COMPANY_INFO.name} centers its supply around steel nails
              supported by complementary hardware categories, giving trade and
              project buyers direct availability confirmation and bulk
              quotation support.
            </p>

            <div className="space-y-3">
              <div className="relative aspect-video overflow-hidden bg-[#040507]">
                <Image
                  src="/frames/steel-nail/ezgif-frame-215.jpg"
                  alt="Polished silver steel nail precision finish by Murugan Agencies"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between border-t border-steel-border pt-3 font-mono text-[11px] text-silver-400">
                <span>Primary Focus: Steel Nails</span>
                <span className="text-silver-200">GST: {COMPANY_INFO.gstNumber}</span>
              </div>
            </div>
          </div>

          {/* Right Hairline-Ruled Verified Strengths */}
          <div className="min-w-0 divide-y divide-steel-border border-y border-steel-border lg:col-span-7">
            {WHY_MURUGAN_STRENGTHS.map((item) => (
              <div
                key={item.code}
                className="group grid grid-cols-1 gap-3 py-7 transition-colors hover:bg-graphite-900/35 sm:grid-cols-12 sm:items-start sm:gap-6 sm:px-3"
              >
                <span className="font-mono text-xs tracking-[0.16em] text-accent sm:col-span-2 sm:pt-1">
                  {item.code}
                </span>
                <div className="space-y-1.5 sm:col-span-10">
                  <h3 className="font-display text-lg font-semibold text-silver-100 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-silver-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
