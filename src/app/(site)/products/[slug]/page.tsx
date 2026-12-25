import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";
import { ProductDetailGallery } from "@/components/products/ProductDetailGallery";
import { SUPABASE_READY_PRODUCTS } from "@/lib/catalog";
import {
  getPublicCategories,
  getPublicCompanySettings,
  getPublicProductBySlug,
  getPublicProducts,
  getPublicSeoSettings,
} from "@/lib/data-store";
import {
  buildProductJsonLd,
  getSiteOrigin,
  resolveAbsoluteUrl,
} from "@/lib/seo";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SUPABASE_READY_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [product, seo, company] = await Promise.all([
    getPublicProductBySlug(slug),
    getPublicSeoSettings(),
    getPublicCompanySettings(),
  ]);

  if (!product) {
    return {
      title: `Product Not Found`,
      robots: { index: false, follow: false },
    };
  }

  const origin = getSiteOrigin(seo);
  const canonical =
    product.canonical_url.trim() ||
    `${origin}/products/${product.seo_slug || product.slug}`;
  const rawTitle = product.seo_title || `${product.name} | ${company.name}`;
  const title = rawTitle.toLowerCase().includes(company.name.toLowerCase())
    ? { absolute: rawTitle }
    : rawTitle;
  const description = product.meta_description || product.description;
  const ogImg = resolveAbsoluteUrl(
    product.social_image || product.image_url,
    origin
  );

  return {
    title,
    description,
    keywords: [product.focus_keyword, ...product.secondary_keywords].filter(
      Boolean
    ),
    alternates: { canonical },
    openGraph: {
      type: "website",
      title: product.og_title || rawTitle,
      description: product.og_description || description,
      url: canonical,
      images: [
        {
          url: ogImg,
          alt: product.social_image_alt || product.image_alt || product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: product.og_title || rawTitle,
      description: product.og_description || description,
      images: [ogImg],
    },
    robots: {
      index: product.robots_index,
      follow: product.robots_index,
    },
  };
}

async function ProductDetailContent({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const [product, allProducts, categories, company, seo] = await Promise.all([
    getPublicProductBySlug(slug),
    getPublicProducts(),
    getPublicCategories(),
    getPublicCompanySettings(),
    getPublicSeoSettings(),
  ]);

  if (!product) {
    notFound();
  }

  const origin = getSiteOrigin(seo);
  const productLd = buildProductJsonLd(product, company, origin);
  const matchedCategory = categories.find(
    (c) =>
      c.id === product.category_id ||
      c.name.toLowerCase() === product.category.toLowerCase()
  );

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const applicationSpecs = product.specifications.filter((spec) =>
    /application/i.test(spec.label)
  );
  const technicalSpecs = product.specifications.filter(
    (spec) => !/application/i.test(spec.label)
  );

  return (
    <div className="bg-[#111315] pt-28 pb-24 text-[#FFFFFF] sm:pt-36 sm:pb-32">
      <JsonLdScript
        id={`product-jsonld-${product.slug}`}
        data={productLd}
      />

      <Container>
        <Breadcrumbs
          id={`product-breadcrumb-${product.slug}`}
          origin={origin}
          items={[
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            ...(matchedCategory
              ? [
                  {
                    name: matchedCategory.name,
                    path: `/products/category/${matchedCategory.slug}`,
                  },
                ]
              : []),
            {
              name: product.name,
              path: `/products/${product.seo_slug || product.slug}`,
            },
          ]}
        />

        <Link
          href="/products"
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#B8BEC4] uppercase transition-colors hover:text-[#FF6B26]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Catalog</span>
        </Link>

        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Interactive Cover + Full Gallery */}
          <div className="lg:col-span-7">
            <ProductDetailGallery
              productName={product.name}
              coverUrl={product.image_url}
              coverAlt={product.image_alt}
              galleryItems={product.gallery_items}
            />
          </div>

          {/* Product Details */}
          <div className="space-y-6 rounded-lg border border-[#343A40] bg-[#1C2023] p-6 shadow-[0_18px_44px_-22px_rgba(0,0,0,0.8)] sm:p-8 lg:col-span-5">
            <div className="space-y-2">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FF6B26] uppercase">
                {matchedCategory ? (
                  <Link
                    href={`/products/category/${matchedCategory.slug}`}
                    className="underline decoration-[#FF6B26]/40 underline-offset-4 hover:text-[#FFFFFF]"
                  >
                    {product.category}
                  </Link>
                ) : (
                  product.category
                )}
              </p>
              <h1 className="font-display text-4xl font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-5xl">
                {product.name}
              </h1>
            </div>

            <p className="text-base leading-relaxed text-[#B8BEC4]">
              {product.description}
            </p>

            <dl className="divide-y divide-[#343A40] border-y border-[#343A40] text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.14em] text-[#9AA2AA] uppercase">
                  Sizes &amp; Variants
                </dt>
                <dd className="text-right font-medium text-[#FFFFFF]">
                  {product.sizes.length > 0
                    ? product.sizes.join(", ")
                    : "Available on quote inquiry"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.14em] text-[#9AA2AA] uppercase">
                  Pricing
                </dt>
                <dd className="text-right font-medium text-[#FFFFFF]">
                  {product.price !== null
                    ? `₹${product.price}`
                    : "Tailored bulk quotation"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.14em] text-[#9AA2AA] uppercase">
                  Supplier
                </dt>
                <dd className="text-right font-medium text-[#FFFFFF]">
                  {company.name}
                </dd>
              </div>
              {technicalSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-[#9AA2AA] uppercase">
                    {spec.label}
                  </dt>
                  <dd className="text-right font-medium text-[#FFFFFF]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            {applicationSpecs.length > 0 && (
              <div className="rounded-md border border-[#343A40] bg-[#151719] p-4">
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#FF6B26] uppercase">
                  Applications
                </p>
                <div className="mt-2 space-y-1.5 text-sm font-medium text-[#FFFFFF]">
                  {applicationSpecs.map((spec) => (
                    <p key={spec.label}>
                      {applicationSpecs.length > 1
                        ? `${spec.label}: ${spec.value}`
                        : spec.value}
                    </p>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2">
              <ShinyButton
                href={`/?product=${encodeURIComponent(product.name)}#contact`}
                size="lg"
                tone="orange"
              >
                <span>Request Bulk Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </ShinyButton>
            </div>
          </div>
        </div>

        {/* Internal Links to Related Products & Categories */}
        <section
          aria-labelledby="related-products-heading"
          className="mt-20 border-t border-[#343A40] pt-14"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#9AA2AA] uppercase">
                Catalog Cross-Reference
              </p>
              <h2
                id="related-products-heading"
                className="mt-2 font-display text-2xl font-semibold text-[#FFFFFF] uppercase sm:text-3xl"
              >
                Related Products &amp; Categories
              </h2>
            </div>
            <Link
              href="/products"
              className="font-mono text-xs font-semibold tracking-[0.14em] text-[#FF6B26] uppercase transition-colors hover:text-[#FFFFFF]"
            >
              View All Products →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-md border border-[#343A40] bg-[#1C2023] p-5 transition-all hover:border-[#FF6B26]/65"
              >
                <Link
                  href={`/products/${item.seo_slug || item.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden rounded-sm border border-[#343A40] bg-[#151719]"
                >
                  {item.image_url ? (
                    <Image
                      src={item.image_url}
                      alt={item.image_alt || item.name}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-mono text-[11px] tracking-[0.12em] text-[#B8BEC4] uppercase">
                      Image Pending
                    </div>
                  )}
                </Link>
                <p className="mt-4 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FF6B26] uppercase">
                  {item.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#FFFFFF]">
                  <Link
                    href={`/products/${item.seo_slug || item.slug}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FF6B26]"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#FF6B26]" />
                  </Link>
                </h3>
              </article>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}

export default function ProductDetailPage(props: ProductDetailPageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#111315]" />}>
      <ProductDetailContent params={props.params} />
    </Suspense>
  );
}
