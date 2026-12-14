import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";
import {
  getPublicCategories,
  getPublicCompanySettings,
  getPublicProducts,
  getPublicSeoSettings,
} from "@/lib/data-store";
import { STEEL_NAIL_PACKAGING } from "@/lib/company";
import {
  buildProductCatalogItemListJsonLd,
  getSiteOrigin,
  resolveAbsoluteUrl,
} from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [seo, company] = await Promise.all([
    getPublicSeoSettings(),
    getPublicCompanySettings(),
  ]);
  const origin = getSiteOrigin(seo);
  const canonical = `${origin}/products`;
  const title = `Industrial Steel & Wire Products Catalog`;
  const description = `Browse all published products from ${company.name} in Madurai — MS wire nails, steel rods, MS wire, and industrial hardware supplies.`;
  const ogImg = resolveAbsoluteUrl("/images/products/ms-wire-nails.webp", origin);

  return {
    title,
    description,
    keywords: [
      "Murugan Agencies",
      "MS Wire Nails",
      "Steel Nails Supplier",
      "Wire Nails Wholesale",
      "Steel Rods Supplier",
      "MS Wire Supplier",
      "Hardware Products Supplier",
      "Madurai",
      "Tamil Nadu",
    ],
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      url: canonical,
      images: [{ url: ogImg, alt: "Murugan Agencies Product Catalog" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${company.name}`,
      description,
      images: [ogImg],
    },
  };
}

export default async function ProductsPage() {
  const [seo, company, products, categories] = await Promise.all([
    getPublicSeoSettings(),
    getPublicCompanySettings(),
    getPublicProducts(),
    getPublicCategories(),
  ]);

  const origin = getSiteOrigin(seo);
  const catalogLd = buildProductCatalogItemListJsonLd(
    products,
    company,
    origin
  );

  return (
    <div className="bg-[#F5F5F2] pt-28 pb-24 text-[#202326] sm:pt-36 sm:pb-32">
      <JsonLdScript id="products-catalog-jsonld" data={catalogLd} />
      <Container>
        <Breadcrumbs
          id="products-breadcrumb-jsonld"
          origin={origin}
          items={[
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]}
        />

        {/* Page Header */}
        <div className="mb-10 grid grid-cols-1 gap-6 border-b border-[#D8DCDE] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#E66A2C] uppercase">
              Product Catalog • {products.length} Published
            </p>
            <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-tight text-[#202326] uppercase sm:text-6xl">
              INDUSTRIAL STEEL &amp; HARDWARE.
            </h1>
          </div>
          <p className="text-sm leading-relaxed text-[#70777D] lg:col-span-4">
            {company.tagline}
          </p>
        </div>

        {/* Dynamic Category Filter Navigation */}
        <nav
          aria-label="Product categories"
          className="mb-14 flex flex-wrap items-center gap-2 border-b border-[#D8DCDE] pb-6"
        >
          <span className="mr-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#70777D] uppercase">
            Categories:
          </span>
          <Link
            href="/products"
            className="rounded-sm border border-[#E66A2C] bg-[#E66A2C] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-white uppercase"
          >
            All Products ({products.length})
          </Link>
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products/category/${category.slug}`}
              className="rounded-sm border border-[#D8DCDE] bg-white px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-[#202326] uppercase transition-colors hover:border-[#E66A2C] hover:text-[#E66A2C]"
            >
              {category.name}
            </Link>
          ))}
        </nav>

        {/* All Published Products Equal Grid */}
        {products.length === 0 ? (
          <div className="mb-16 rounded-lg border border-[#D8DCDE] bg-white p-12 text-center">
            <p className="text-base text-[#70777D]">
              No products are currently published in the catalog. Check back
              soon or contact our Madurai desk directly.
            </p>
            <div className="mt-6 flex justify-center">
              <ShinyButton href="/#contact" size="md" tone="orange">
                <span>Contact Us</span>
                <ArrowUpRight className="h-4 w-4" />
              </ShinyButton>
            </div>
          </div>
        ) : (
          <div className="mb-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => {
              const productHref = `/products/${product.seo_slug || product.slug}`;
              const coverSrc = product.image_url || product.gallery[0] || "";
              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-md border border-[#D8DCDE] bg-white p-6 transition-shadow hover:border-[#AEB4B8] hover:shadow-[0_14px_34px_-18px_rgba(32,35,38,0.18)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-semibold text-[#E66A2C] uppercase">
                        {`${String(index + 1).padStart(2, "0")} / ${product.category}`}
                      </span>
                      <span className="text-[#70777D] uppercase">
                        {product.price !== null
                          ? `₹${product.price}`
                          : "Quote on Enquiry"}
                      </span>
                    </div>

                    <Link
                      href={productHref}
                      className="relative block aspect-[4/3] overflow-hidden rounded-sm border border-[#D8DCDE] bg-[#E5E7E8]"
                    >
                      {coverSrc ? (
                        <Image
                          src={coverSrc}
                          alt={product.image_alt || product.name}
                          fill
                          priority={index < 3}
                          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[#70777D]">
                          <ImageOff className="h-7 w-7" />
                        </div>
                      )}
                    </Link>

                    <h2 className="font-display text-2xl font-semibold text-[#202326]">
                      <Link
                        href={productHref}
                        className="transition-colors hover:text-[#E66A2C]"
                      >
                        {product.name}
                      </Link>
                    </h2>

                    <p className="line-clamp-3 text-sm leading-relaxed text-[#70777D]">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#D8DCDE] pt-4">
                    <Link
                      href={productHref}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#202326] uppercase transition-colors hover:text-[#E66A2C]"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#E66A2C]" />
                    </Link>
                    <Link
                      href={`/?product=${encodeURIComponent(product.name)}#contact`}
                      className="rounded-sm border border-[#D8DCDE] bg-[#F5F5F2] px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#202326] uppercase transition-colors hover:border-[#E66A2C] hover:text-[#E66A2C]"
                    >
                      Enquire Now
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Official Nail Packaging Showcase */}
        <div className="rounded-lg border border-[#D8DCDE] bg-[#E5E7E8] p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mx-auto w-full max-w-xs overflow-hidden rounded-md border border-[#24272A] bg-[#17191B] p-2.5 lg:mx-0">
                <Image
                  src={STEEL_NAIL_PACKAGING.imageSrc}
                  alt={STEEL_NAIL_PACKAGING.imageAlt}
                  width={STEEL_NAIL_PACKAGING.width}
                  height={STEEL_NAIL_PACKAGING.height}
                  sizes="(min-width: 1024px) 320px, 100vw"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
            <div className="space-y-5 lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#E66A2C] uppercase">
                {STEEL_NAIL_PACKAGING.eyebrow}
              </p>
              <h2 className="font-display text-3xl font-bold text-[#202326] uppercase sm:text-4xl">
                {STEEL_NAIL_PACKAGING.title}
              </h2>
              <p className="text-base leading-relaxed text-[#202326]">
                {STEEL_NAIL_PACKAGING.description}
              </p>
              <div className="pt-1">
                <ShinyButton href="/#contact" size="md" tone="orange">
                  <span>Request Bulk Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </ShinyButton>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
