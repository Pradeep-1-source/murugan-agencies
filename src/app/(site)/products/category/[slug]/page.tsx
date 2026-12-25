import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";
import { INITIAL_CATEGORIES } from "@/lib/catalog";
import {
  getPublicCategories,
  getPublicCategoryBySlug,
  getPublicCompanySettings,
  getPublicProducts,
  getPublicSeoSettings,
} from "@/lib/data-store";
import { getSiteOrigin, resolveAbsoluteUrl } from "@/lib/seo";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return INITIAL_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [category, seo, company] = await Promise.all([
    getPublicCategoryBySlug(slug),
    getPublicSeoSettings(),
    getPublicCompanySettings(),
  ]);

  if (!category) {
    return {
      title: "Category Not Found",
      robots: { index: false, follow: false },
    };
  }

  const origin = getSiteOrigin(seo);
  const canonical =
    category.canonical_url.trim() || `${origin}/products/category/${category.slug}`;
  const rawTitle = category.seo_title || `${category.name} | ${company.name}`;
  const title = rawTitle.toLowerCase().includes(company.name.toLowerCase())
    ? { absolute: rawTitle }
    : rawTitle;
  const description = category.meta_description || category.description;
  const ogImg = resolveAbsoluteUrl(
    category.image_url || "/images/products/ms-wire-nails.webp",
    origin
  );

  return {
    title,
    description,
    keywords: [
      category.name,
      "Murugan Agencies Madurai",
      "Steel Nails Supplier",
      "Steel Rods Supplier",
    ],
    alternates: { canonical },
    openGraph: {
      title: rawTitle,
      description,
      url: canonical,
      images: [{ url: ogImg, alt: category.image_alt || category.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: rawTitle,
      description,
      images: [ogImg],
    },
  };
}

async function CategoryContent({ params }: CategoryPageProps) {
  const { slug } = await params;
  const [category, categories, products, seo] = await Promise.all([
    getPublicCategoryBySlug(slug),
    getPublicCategories(),
    getPublicProducts(),
    getPublicSeoSettings(),
  ]);

  if (!category) {
    notFound();
  }

  const origin = getSiteOrigin(seo);
  const matchingProducts = products.filter(
    (p) =>
      p.category_id === category.id ||
      p.category.toLowerCase() === category.name.toLowerCase() ||
      (category.slug === "steel-nails" && p.slug === "ms-wire-nails")
  );

  return (
    <div className="bg-[#111315] pt-28 pb-24 text-[#FFFFFF] sm:pt-36 sm:pb-32">
      <Container>
        <Breadcrumbs
          id={`category-breadcrumb-${category.slug}`}
          origin={origin}
          items={[
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: category.name, path: `/products/category/${category.slug}` },
          ]}
        />

        <div className="mb-10 grid grid-cols-1 gap-6 border-b border-[#343A40] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FF6B26] uppercase">
              Product Category
            </p>
            <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-6xl">
              {category.name}
            </h1>
          </div>
          <p className="text-sm leading-relaxed text-[#B8BEC4] lg:col-span-4">
            {category.description}
          </p>
        </div>

        <nav
          aria-label="Browse categories"
          className="mb-14 flex flex-wrap items-center gap-2 border-b border-[#343A40] pb-6"
        >
          <Link
            href="/products"
            className="rounded-sm border border-[#343A40] bg-[#1C2023] px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-[#FFFFFF] uppercase transition-colors hover:border-[#FF6B26] hover:text-[#FF6B26]"
          >
            All Products
          </Link>
          {categories.map((cat) => {
            const active = cat.slug === category.slug;
            return (
              <Link
                key={cat.id}
                href={`/products/category/${cat.slug}`}
                className={
                  active
                    ? "rounded-sm border border-[#FF6B26] bg-[#FF6B26] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-white uppercase"
                    : "rounded-sm border border-[#343A40] bg-[#1C2023] px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-[#FFFFFF] uppercase transition-colors hover:border-[#FF6B26] hover:text-[#FF6B26]"
                }
              >
                {cat.name}
              </Link>
            );
          })}
        </nav>

        {matchingProducts.length === 0 ? (
          <div className="rounded-md border border-[#343A40] bg-[#1C2023] p-12">
            <p className="text-base text-[#B8BEC4]">
              No published products currently assigned to {category.name}.
            </p>
            <div className="mt-6">
              <ShinyButton href="/products" size="md" tone="orange">
                <span>View All Products</span>
                <ArrowUpRight className="h-4 w-4" />
              </ShinyButton>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {matchingProducts.map((product) => {
              const href = `/products/${product.seo_slug || product.slug}`;
              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-md border border-[#343A40] bg-[#1C2023] p-6 shadow-[0_18px_42px_-22px_rgba(0,0,0,0.8)] transition-all hover:border-[#FF6B26]/65"
                >
                  <div className="space-y-4">
                    <Link
                      href={href}
                      className="relative block aspect-[16/10] overflow-hidden rounded-sm border border-[#343A40] bg-[#151719]"
                    >
                      <Image
                        src={product.image_url}
                        alt={product.image_alt || product.name}
                        fill
                        priority={product.is_featured}
                        sizes="(min-width: 768px) 46vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <h2 className="font-display text-2xl font-semibold text-[#FFFFFF]">
                      <Link
                        href={href}
                        className="transition-colors hover:text-[#FF6B26]"
                      >
                        {product.name}
                      </Link>
                    </h2>

                    <p className="text-sm leading-relaxed text-[#B8BEC4]">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#343A40] pt-4">
                    <Link
                      href={href}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#FFFFFF] uppercase transition-colors hover:text-[#FF6B26]"
                    >
                      <span>Product Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#FF6B26]" />
                    </Link>
                    <Link
                      href={`/?product=${encodeURIComponent(product.name)}#contact`}
                      className="rounded-sm bg-[#FF6B26] px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#e85a17]"
                    >
                      Enquire Now
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </div>
  );
}

export default function CategoryPage(props: CategoryPageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#111315]" />}>
      <CategoryContent params={props.params} />
    </Suspense>
  );
}
