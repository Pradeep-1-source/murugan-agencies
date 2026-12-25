import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";
import { MANUFACTURING_SERVICES } from "@/lib/company";
import { getPublicCompanySettings, getPublicSeoSettings } from "@/lib/data-store";
import { getSiteOrigin, resolveAbsoluteUrl } from "@/lib/seo";

const SERVICE_PRODUCT_LINKS: Record<string, { label: string; href: string }> = {
  "wire-nail-supply": {
    label: "View MS Wire Nails",
    href: "/products/ms-wire-nails",
  },
  "steel-rod-supply": {
    label: "View Steel Rods",
    href: "/products/steel-rods",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const [seo, company] = await Promise.all([
    getPublicSeoSettings(),
    getPublicCompanySettings(),
  ]);
  const origin = getSiteOrigin(seo);
  const canonical = `${origin}/services`;
  const title = "Steel Nails & Steel Rods Supply Services Madurai";
  const description = `Bulk MS wire nails supply and steel rod supply fulfillment by ${company.name} in Madurai, Tamil Nadu.`;
  const ogImg = resolveAbsoluteUrl("/images/products/wire-nail-supply.webp", origin);

  return {
    title,
    description,
    keywords: [
      "Steel Nails Supplier",
      "Steel Rods Supplier",
      "MS Wire Nails",
      "Murugan Agencies Madurai",
    ],
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      url: canonical,
      images: [{ url: ogImg, alt: "Wire Nail Supply bulk inventory" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${company.name}`,
      description,
      images: [ogImg],
    },
  };
}

export default async function ServicesPage() {
  const seo = await getPublicSeoSettings();
  const origin = getSiteOrigin(seo);

  return (
    <div className="bg-[#111315] pt-28 pb-24 text-[#FFFFFF] sm:pt-36 sm:pb-32">
      <Container>
        <Breadcrumbs
          id="services-breadcrumb-jsonld"
          origin={origin}
          items={[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]}
        />

        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#343A40] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FF6B26] uppercase">
              Inquiry Services
            </p>
            <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-6xl">
              INDUSTRIAL SUPPLY SOLUTIONS.
            </h1>
          </div>
          <p className="text-sm leading-relaxed text-[#B8BEC4] lg:col-span-4">
            Explore our core supply lines and request tailored bulk quotations
            for construction, carpentry, packaging, and industrial sites.
          </p>
        </div>

        <div className="space-y-8">
          {MANUFACTURING_SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className="grid grid-cols-1 items-center gap-8 rounded-lg border border-[#343A40] bg-[#1C2023] p-6 shadow-[0_18px_44px_-22px_rgba(0,0,0,0.8)] sm:p-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-[#343A40] bg-[#151719] lg:col-span-5">
                <Image
                  src={service.imageUrl}
                  alt={service.imageAlt}
                  fill
                  priority={idx === 0}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4 lg:col-span-7">
                <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#FF6B26] uppercase">
                  {`${service.code} / Supply Service`}
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#FFFFFF]">
                  {service.name}
                </h2>
                <p className="text-base leading-relaxed text-[#B8BEC4]">
                  {service.description}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <ShinyButton href="/#contact" size="md" tone="orange">
                    <span>Request a Quote</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </ShinyButton>
                  {SERVICE_PRODUCT_LINKS[service.id] && (
                    <Link
                      href={SERVICE_PRODUCT_LINKS[service.id].href}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#FFFFFF] uppercase transition-colors hover:text-[#FF6B26]"
                    >
                      <span>{SERVICE_PRODUCT_LINKS[service.id].label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#FF6B26]" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
