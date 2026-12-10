import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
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
  "chain-link-fencing": {
    label: "View Chain Links",
    href: "/products/chain-links",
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
  const description = `Bulk MS wire nails supply, steel rod supply, and chain link fencing fulfillment by ${company.name} in Madurai, Tamil Nadu.`;
  const ogImg = resolveAbsoluteUrl("/images/products/wire-nail-supply.webp", origin);

  return {
    title,
    description,
    keywords: [
      "Steel Nails Supplier",
      "Steel Rods Supplier",
      "MS Wire Nails",
      "Chain Link Fencing",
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
    <div className="bg-graphite-950 pt-28 pb-24 sm:pt-36 sm:pb-32">
      <Container>
        <Breadcrumbs
          id="services-breadcrumb-jsonld"
          origin={origin}
          items={[
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]}
        />

        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-steel-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
              Inquiry Services
            </p>
            <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-tight text-silver-100 uppercase sm:text-6xl">
              INDUSTRIAL MANUFACTURING SOLUTIONS.
            </h1>
          </div>
          <p className="text-sm leading-relaxed text-silver-400 lg:col-span-4">
            Explore our core supply lines and request tailored bulk quotations
            for construction, carpentry, packaging, and industrial sites.
          </p>
        </div>

        <div className="divide-y divide-steel-border border-b border-steel-border">
          {MANUFACTURING_SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-graphite-900 lg:col-span-5">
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
                <p className="font-mono text-xs tracking-[0.16em] text-accent uppercase">
                  {`${service.code} / Service`}
                </p>
                <h2 className="font-display text-3xl font-semibold text-silver-100">
                  {service.name}
                </h2>
                <p className="text-base leading-relaxed text-silver-300">
                  {service.description}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticButton href="/#contact" variant="primary" size="md">
                    Request a Quote
                  </MagneticButton>
                  {SERVICE_PRODUCT_LINKS[service.id] && (
                    <Link
                      href={SERVICE_PRODUCT_LINKS[service.id].href}
                      className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-silver-200 uppercase transition-colors hover:text-accent"
                    >
                      <span>{SERVICE_PRODUCT_LINKS[service.id].label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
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
