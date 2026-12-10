import type { Metadata } from "next";
import { HomeClient } from "@/components/sections/HomeClient";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import {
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
  const seo = await getPublicSeoSettings();
  const origin = getSiteOrigin(seo);
  const canonical = seo.canonical_url.trim() || origin;
  const ogImageUrl = resolveAbsoluteUrl(
    seo.default_og_image || "/images/products/ms-wire-nails.webp",
    origin
  );
  const twitterImageUrl = resolveAbsoluteUrl(
    seo.twitter_card_image ||
      seo.default_og_image ||
      "/images/products/ms-wire-nails.webp",
    origin
  );

  return {
    title: {
      absolute: seo.site_title,
    },
    description: seo.meta_description,
    keywords: seo.keywords,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: seo.organization_name,
      title: seo.og_title || seo.site_title,
      description: seo.og_description || seo.meta_description,
      url: canonical,
      images: [
        {
          url: ogImageUrl,
          alt:
            seo.default_og_image_alt ||
            `${seo.organization_name} MS Wire Nails and industrial steel products`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.og_title || seo.site_title,
      description: seo.og_description || seo.meta_description,
      images: [twitterImageUrl],
    },
  };
}

export default async function HomePage() {
  const [products, company, seo] = await Promise.all([
    getPublicProducts(),
    getPublicCompanySettings(),
    getPublicSeoSettings(),
  ]);

  const origin = getSiteOrigin(seo);
  const catalogLd = buildProductCatalogItemListJsonLd(
    products,
    company,
    origin
  );

  return (
    <>
      <JsonLdScript id="home-catalog-jsonld" data={catalogLd} />
      <HomeClient products={products} company={company} />
    </>
  );
}
