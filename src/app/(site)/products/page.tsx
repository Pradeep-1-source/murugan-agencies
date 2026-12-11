import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  getPublicCategories,
  getPublicCompanySettings,
  getPublicProducts,
  getPublicSeoSettings,
} from "@/lib/data-store";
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
  const title = `Steel Nails, MS Wire Nails & Steel Rods Catalog`;
  const description = `Browse MS wire nails, steel rods, MS wire, and J-bolts from ${company.name} — trusted steel nails supplier and steel rods supplier in Madurai.`;
  const ogImg = resolveAbsoluteUrl("/images/products/ms-wire-nails.webp", origin);

  return {
    title,
    description,
    keywords: [
      "Steel Nails Manufacturers",
      "MS Wire Nails",
      "Steel Nails Supplier",
      "Steel Rods Supplier",
      "Murugan Agencies Madurai",
      "Industrial Steel Nails",
      "Wire Nails Supplier",
      "Steel Rods",
      "MS Wire",
      "J-Bolts",
    ],
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${company.name}`,
      description,
      url: canonical,
      images: [{ url: ogImg, alt: "Murugan Agencies MS Wire Nails" }],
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
  const featured = products.find((p) => p.is_featured) ?? products[0];
  const secondary = products.filter((p) => p.id !== featured?.id);

  return (
    <div className="bg-graphite-950 pt-28 pb-24 sm:pt-36 sm:pb-32">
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
        <div className="mb-10 grid grid-cols-1 gap-6 border-b border-steel-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
              Genuine Product Catalog
            </p>
            <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-tight text-silver-100 uppercase sm:text-6xl">
              INDUSTRIAL STEEL &amp; HARDWARE.
            </h1>
          </div>
          <p className="text-sm leading-relaxed text-silver-400 lg:col-span-4">
            {company.tagline}
          </p>
        </div>

        {/* Category Filter Navigation */}
        <nav
          aria-label="Product categories"
          className="mb-14 flex flex-wrap items-center gap-2 border-b border-steel-border pb-6"
        >
          <span className="mr-2 font-mono text-[10px] tracking-[0.16em] text-silver-500 uppercase">
            Categories:
          </span>
          <Link
            href="/products"
            className="border border-accent bg-accent/15 px-3 py-1.5 font-mono text-[11px] tracking-wider text-silver-100 uppercase"
          >
            All Products ({products.length})
          </Link>
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products/category/${category.slug}`}
              className="border border-steel-border bg-graphite-900/50 px-3 py-1.5 font-mono text-[11px] tracking-wider text-silver-300 uppercase transition-colors hover:border-accent hover:text-silver-100"
            >
              {category.name}
            </Link>
          ))}
        </nav>

        {/* Dominant Featured Product: MS Wire Nails */}
        {featured && (
          <article className="mb-20 grid grid-cols-1 items-center gap-10 border-b border-steel-border pb-20 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#040507] sm:col-span-2">
                  <Image
                    src={featured.gallery[0] || featured.image_url}
                    alt={
                      featured.gallery_items[0]?.alt ||
                      featured.image_alt ||
                      `${featured.name} — primary product`
                    }
                    fill
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[16/10] overflow-hidden bg-graphite-900">
                  <Image
                    src={featured.image_url}
                    alt={featured.image_alt || `${featured.name} packaging`}
                    fill
                    sizes="(min-width: 1024px) 28vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[16/10] overflow-hidden bg-graphite-900">
                  <Image
                    src={featured.gallery[2] || featured.gallery[1] || featured.image_url}
                    alt={
                      featured.gallery_items[2]?.alt ||
                      "Bulk MS wire nails supply bins"
                    }
                    fill
                    sizes="(min-width: 1024px) 28vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                Primary Product • {featured.category}
              </p>
              <h2 className="font-display text-3xl font-bold text-silver-100 uppercase sm:text-4xl">
                {featured.name} (Steel Nails)
              </h2>
              <p className="text-base leading-relaxed text-silver-300">
                {featured.description}
              </p>

              <dl className="grid grid-cols-2 gap-4 border-t border-steel-border pt-5 text-xs">
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-silver-500 uppercase">
                    Available Sizes
                  </dt>
                  <dd className="mt-1 text-silver-200">
                    {featured.sizes.length > 0
                      ? featured.sizes.join(", ")
                      : "Available on quote inquiry"}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-silver-500 uppercase">
                    Pricing
                  </dt>
                  <dd className="mt-1 text-silver-200">
                    {featured.price !== null
                      ? `₹${featured.price}`
                      : "Tailored bulk quotation"}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton href="/#contact" variant="primary" size="lg">
                  Request Bulk Quote
                </MagneticButton>
                <Link
                  href={`/products/${featured.seo_slug || featured.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-silver-200 uppercase transition-colors hover:text-accent"
                >
                  <span>Open Product Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Product Categories */}
        <div className="space-y-8">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-silver-400 uppercase">
              Supporting Categories
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-silver-100 sm:text-3xl">
              Structural Steel, Wire &amp; Fasteners
            </h2>
          </div>

          <div
            className={`grid grid-cols-1 gap-10 ${
              secondary.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
            }`}
          >
            {secondary.map((product) => {
              const productHref = `/products/${product.seo_slug || product.slug}`;
              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between border-t border-steel-border pt-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-accent">
                        {`0${product.display_order} / ${product.category}`}
                      </span>
                      <span className="text-silver-500 uppercase">
                        {product.price !== null
                          ? `₹${product.price}`
                          : "Quote on Enquiry"}
                      </span>
                    </div>

                    <Link
                      href={productHref}
                      className="relative block aspect-[4/3] overflow-hidden bg-graphite-900"
                    >
                      <Image
                        src={product.image_url}
                        alt={product.image_alt || product.name}
                        fill
                        sizes="(min-width: 768px) 46vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <h3 className="font-display text-2xl font-semibold text-silver-100">
                      <Link
                        href={productHref}
                        className="transition-colors hover:text-accent"
                      >
                        {product.name}
                      </Link>
                    </h3>

                    <p className="text-sm leading-relaxed text-silver-400">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-steel-border/70 pt-4">
                    <Link
                      href={productHref}
                      className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-silver-200 uppercase transition-colors hover:text-accent"
                    >
                      <span>View Product</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                    </Link>
                    <Link
                      href="/#contact"
                      className="font-mono text-xs tracking-[0.12em] text-silver-400 uppercase transition-colors hover:text-silver-100"
                    >
                      Enquire →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </div>
  );
}
