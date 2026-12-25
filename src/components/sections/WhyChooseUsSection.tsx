import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { EditorialTextReveal } from "@/components/animations/EditorialTextReveal";
import { COMPANY_INFO, WHY_MURUGAN_STRENGTHS } from "@/lib/company";

export function WhyChooseUsSection() {
  return (
    <section
      id="why-murugan"
      className="border-b border-[#343A40] bg-[#111315] py-24 text-[#FFFFFF] sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Dark Charcoal Highlight + Polished Nail Visual */}
          <div className="min-w-0 space-y-8 lg:col-span-5">
            <div className="space-y-3">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FF6B26] uppercase">
                Why Murugan Agencies
              </p>
              <EditorialTextReveal>
                <h2 className="font-display text-3xl leading-[1.05] font-semibold tracking-[-0.02em] text-[#FFFFFF] uppercase sm:text-4xl lg:text-[2.6rem]">
                  Focused Supply. Clear Quotations.
                </h2>
              </EditorialTextReveal>
            </div>

            <p className="text-base leading-relaxed text-[#B8BEC4]">
              {COMPANY_INFO.name} centers its supply around MS Wire Nails
              supported by Steel Rods and MS Wire, giving trade and project
              buyers direct availability confirmation and bulk quotation
              support.
            </p>

            <div className="space-y-3">
              <div className="relative aspect-video overflow-hidden rounded-md border border-[#343A40] bg-[#1C2023]">
                <Image
                  src="/frames/steel-nail/ezgif-frame-215.jpg"
                  alt="Polished silver steel nail precision finish by Murugan Agencies"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#343A40] pt-3 font-mono text-[11px] text-[#B8BEC4]">
                <span>Industrial Line: MS Wire Nails</span>
                <span className="text-[#FFFFFF]">GST: {COMPANY_INFO.gstNumber}</span>
              </div>
            </div>
          </div>

          {/* Hairline-Ruled Verified Strengths */}
          <div className="min-w-0 divide-y divide-[#343A40] border-y border-[#343A40] lg:col-span-7">
            {WHY_MURUGAN_STRENGTHS.map((item) => (
              <div
                key={item.code}
                className="group grid grid-cols-1 gap-3 py-7 transition-colors hover:bg-[#1C2023] sm:grid-cols-12 sm:items-start sm:gap-6 sm:px-3"
              >
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#FF6B26] sm:col-span-2 sm:pt-1">
                  {item.code}
                </span>
                <div className="space-y-1.5 sm:col-span-10">
                  <h3 className="font-display text-lg font-semibold text-[#FFFFFF] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B8BEC4]">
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
