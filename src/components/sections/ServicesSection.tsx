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
      className="border-b border-[#D8DCDE] bg-[#E5E7E8] py-24 text-[#202326] sm:py-28"
    >
      <Container>
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#D8DCDE] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#E66A2C] uppercase">
              Manufacturing &amp; Wholesale Supply
            </p>
            <EditorialTextReveal>
              <h2 className="font-display text-3xl leading-[1.04] font-semibold tracking-[-0.02em] text-[#202326] uppercase sm:text-5xl">
                INDUSTRIAL SUPPLY SOLUTIONS.
              </h2>
            </EditorialTextReveal>
          </div>
          <div className="space-y-3 lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#70777D]">
              Bulk quotation and wholesale fulfillment across MS wire nails and
              steel rods from our Madurai facility.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#E66A2C] uppercase transition-colors hover:text-[#202326]"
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
              className="group flex flex-col justify-between overflow-hidden rounded-md border border-[#D8DCDE] bg-white p-6 transition-shadow hover:border-[#AEB4B8] hover:shadow-[0_14px_34px_-18px_rgba(32,35,38,0.18)] sm:p-8"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-[#E66A2C]">
                    {service.code}
                  </span>
                  <span className="text-[#70777D] uppercase">Bulk Supply</span>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-[#D8DCDE] bg-[#F5F5F2]">
                  <Image
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl font-semibold text-[#202326]">
                    {service.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#70777D]">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#D8DCDE] pt-5">
                <ShinyButton href="/#contact" size="sm" tone="charcoal">
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E66A2C]" />
                </ShinyButton>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
