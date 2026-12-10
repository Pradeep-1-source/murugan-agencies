import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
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

  const primaryMedia = product.gallery_items[0] ?? {
    url: product.image_url,
    alt: product.image_alt || product.name,
  };
  const additionalMedia = product.gallery_items.slice(1);

  return (
    <div className="bg-graphite-950 pt-28 pb-24 sm:pt-36 sm:pb-32">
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
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-silver-400 uppercase transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Catalog</span>
        </Link>

        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Original & Managed Imagery via Next.js Image */}
          <div className="space-y-4 lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden bg-graphite-900">
              <Image
                src={primaryMedia.url}
                alt={primaryMedia.alt || product.image_alt || product.name}
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>

            {additionalMedia.length > 0 && (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {additionalMedia.map((media, i) => (
                  <div
                    key={`${media.url}-${i}`}
                    className="relative aspect-[4/3] overflow-hidden bg-graphite-900"
                  >
                    <Image
                      src={media.url}
                      alt={media.alt || `${product.name} view ${i + 2}`}
                      fill
                      sizes="(min-width: 640px) 18vw, 48vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-2">
              <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                {product.is_featured ? "Primary Product • " : ""}
                {matchedCategory ? (
                  <Link
                    href={`/products/category/${matchedCategory.slug}`}
                    className="underline decoration-accent/40 underline-offset-4 hover:text-accent-hover"
                  >
                    {product.category}
                  </Link>
                ) : (
                  product.category
                )}
              </p>
              <h1 className="font-display text-4xl font-bold tracking-tight text-silver-100 uppercase sm:text-5xl">
                {product.name}
              </h1>
            </div>

            <p className="text-base leading-relaxed text-silver-300">
              {product.description}
            </p>

            <dl className="divide-y divide-steel-border border-y border-steel-border text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.14em] text-silver-500 uppercase">
                  Sizes &amp; Variants
                </dt>
                <dd className="text-right text-silver-200">
                  {product.sizes.length > 0
                    ? product.sizes.join(", ")
                    : "Available on quote inquiry"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.14em] text-silver-500 uppercase">
                  Pricing
                </dt>
                <dd className="text-right text-silver-200">
                  {product.price !== null
                    ? `₹${product.price}`
                    : "Tailored bulk quotation"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] tracking-[0.14em] text-silver-500 uppercase">
                  Supplier
                </dt>
                <dd className="text-right text-silver-200">{company.name}</dd>
              </div>
              {product.specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-silver-500 uppercase">
                    {spec.label}
                  </dt>
                  <dd className="text-right text-silver-200">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="pt-2">
              <MagneticButton href="/#contact" variant="primary" size="lg">
                Request Bulk Quote
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Internal Links to Related Products & Categories */}
        <section
          aria-labelledby="related-products-heading"
          className="mt-20 border-t border-steel-border pt-14"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-silver-500 uppercase">
                Catalog Cross-Reference
              </p>
              <h2
                id="related-products-heading"
                className="mt-2 font-display text-2xl font-semibold text-silver-100 uppercase sm:text-3xl"
              >
                Related Products &amp; Categories
              </h2>
            </div>
            <Link
              href="/products"
              className="font-mono text-xs tracking-[0.14em] text-accent uppercase transition-colors hover:text-accent-hover"
            >
              View All Products →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {relatedProducts.map((item) => (
              <article
                key={item.id}
                className="group border-t border-steel-border pt-5"
              >
                <Link
                  href={`/products/${item.seo_slug || item.slug}`}
                  className="relative block aspect-[16/10] overflow-hidden bg-graphite-900"
                >
                  <Image
                    src={item.image_url}
                    alt={item.image_alt || item.name}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <p className="mt-4 font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                  {item.is_featured ? "Primary Focus • " : ""}
                  {item.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-silver-100">
                  <Link
                    href={`/products/${item.seo_slug || item.slug}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="h-4 w-4 text-accent" />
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
    <Suspense fallback={<div className="min-h-screen bg-graphite-950" />}>
      <ProductDetailContent params={props.params} />
    </Suspense>
  );
}
