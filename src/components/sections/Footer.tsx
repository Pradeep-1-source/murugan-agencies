import Image from "next/image";
import Link from "next/link";
import { COMPANY_INFO, PRIMARY_NAV_ITEMS } from "@/lib/company";
import { SUPABASE_READY_PRODUCTS } from "@/lib/catalog";
import { Container } from "@/components/ui/Container";
import { EditorialTextReveal } from "@/components/animations/EditorialTextReveal";
import type { CompanySettingsRecord, SupabaseProduct } from "@/types";

interface FooterProps {
  company?: CompanySettingsRecord;
  products?: readonly SupabaseProduct[];
}

export function Footer({
  company,
  products = SUPABASE_READY_PRODUCTS,
}: FooterProps) {
  const displayCompany = {
    name: company?.name || COMPANY_INFO.name,
    footerTagline: company?.footer_tagline || COMPANY_INFO.footerTagline,
    tagline: company?.tagline || COMPANY_INFO.tagline,
    gstNumber: company?.gst_number || COMPANY_INFO.gstNumber,
    address: company?.address || COMPANY_INFO.address,
    phone: company?.phone || COMPANY_INFO.phone,
    email: company?.email || COMPANY_INFO.email,
    businessHours: company?.business_hours || COMPANY_INFO.businessHours,
    instagramHandle: company?.instagram_handle || COMPANY_INFO.instagramHandle,
  };

  return (
    <footer className="overflow-hidden bg-[#17191B] pt-20 pb-10 text-[#F5F5F2]">
      <Container>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <Link href="/#home" className="inline-block">
              <Image
                src="/images/company/murugan-logo.png"
                alt={`${displayCompany.name} — Steel Nails & Hardware Supply Madurai`}
                width={993}
                height={216}
                className="h-10 w-auto object-contain sm:h-12"
              />
            </Link>
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
              &ldquo;{displayCompany.footerTagline}&rdquo;
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-silver-400">
              {displayCompany.tagline}
            </p>
            <p className="pt-2 font-mono text-xs text-silver-300">
              GST: {displayCompany.gstNumber}
            </p>
          </div>

          <div className="space-y-4 md:col-span-2">
            <h2 className="font-mono text-[11px] tracking-[0.16em] text-silver-500 uppercase">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#AEB4B8] transition-colors hover:text-[#E66A2C]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:col-span-3">
            <h2 className="font-mono text-[11px] tracking-[0.16em] text-silver-500 uppercase">
              Products
            </h2>
            <ul className="space-y-2.5 text-sm">
              {products.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products/${product.seo_slug || product.slug}`}
                    className={
                      product.is_featured
                        ? "font-medium text-silver-100 transition-colors hover:text-accent"
                        : "text-silver-400 transition-colors hover:text-accent"
                    }
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/products/category/steel-nails"
                  className="font-mono text-[11px] tracking-wider text-accent uppercase transition-colors hover:text-accent-hover"
                >
                  Steel Nails Category →
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4 md:col-span-3">
            <h2 className="font-mono text-[11px] tracking-[0.16em] text-silver-500 uppercase">
              Contact
            </h2>
            <div className="space-y-2.5 text-sm text-silver-400">
              <address className="not-italic leading-relaxed">
                {displayCompany.address}
              </address>
              <p>
                <a
                  href={`tel:${displayCompany.phone.replace(/\s+/g, "")}`}
                  className="font-mono text-xs text-silver-200 transition-colors hover:text-accent"
                >
                  {displayCompany.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${displayCompany.email}`}
                  className="text-silver-200 transition-colors hover:text-accent"
                >
                  {displayCompany.email}
                </a>
              </p>
              <p className="font-mono text-xs text-silver-400">
                {displayCompany.businessHours}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-steel-border pt-10">
          <EditorialTextReveal>
            <p className="font-display text-3xl font-bold tracking-[-0.03em] text-silver-100/12 uppercase select-none sm:text-6xl lg:text-[6.25rem] lg:leading-none">
              {displayCompany.name}
            </p>
          </EditorialTextReveal>

          <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-silver-500 sm:flex-row sm:items-center">
            <p>&copy; 2026 {displayCompany.name}. All rights reserved.</p>
            <p className="font-mono tracking-wider">
              Instagram: {displayCompany.instagramHandle}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
