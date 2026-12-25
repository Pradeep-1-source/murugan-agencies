import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";
import { EditorialTextReveal } from "@/components/animations/EditorialTextReveal";
import { MANUFACTURING_SERVICES } from "@/lib/company";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-[#343A40] bg-[#111315] py-24 text-[#FFFFFF] sm:py-28"
    >
      <Container>
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#343A40] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FF6B26] uppercase">
              Manufacturing &amp; Wholesale Supply
            </p>
            <EditorialTextReveal>
              <h2 className="font-display text-3xl leading-[1.04] font-semibold tracking-[-0.02em] text-[#FFFFFF] uppercase sm:text-5xl">
                INDUSTRIAL SUPPLY SOLUTIONS.
              </h2>
            </EditorialTextReveal>
          </div>
          <div className="space-y-3 lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#B8BEC4]">
              Bulk quotation and wholesale fulfillment across MS wire nails and
              steel rods from our Madurai facility.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#FF6B26] uppercase transition-colors hover:text-[#FFFFFF]"
            >
              <span>Explore Inquiry Services</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {MANUFACTURING_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between overflow-hidden rounded-md border border-[#343A40] bg-[#1C2023] p-6 shadow-[0_18px_42px_-22px_rgba(0,0,0,0.8)] transition-all hover:border-[#FF6B26]/65 sm:p-8"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-[#FF6B26]">
                    {service.code}
                  </span>
                  <span className="text-[#B8BEC4] uppercase">Bulk Supply</span>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-[#343A40] bg-[#151719]">
                  <Image
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                    {service.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#B8BEC4]">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#343A40] pt-5">
                <ShinyButton href="/#contact" size="sm" tone="orange">
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FFFFFF]" />
                </ShinyButton>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
