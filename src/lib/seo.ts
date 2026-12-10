import { COMPANY_INFO } from "@/lib/company";
import type {
  CompanySettingsRecord,
  SeoSettingsRecord,
  SupabaseProduct,
} from "@/types";

export const DEFAULT_COMPANY_SETTINGS: CompanySettingsRecord = {
  id: 1,
  name: COMPANY_INFO.name,
  hero_subheadline: COMPANY_INFO.heroSubheadline,
  tagline: COMPANY_INFO.tagline,
  footer_tagline: COMPANY_INFO.footerTagline,
  gst_number: COMPANY_INFO.gstNumber,
  address: COMPANY_INFO.address,
  phone: COMPANY_INFO.phone,
  email: COMPANY_INFO.email,
  instagram_handle: COMPANY_INFO.instagramHandle,
  business_hours: COMPANY_INFO.businessHours,
  source_url: COMPANY_INFO.sourceUrl,
};

export const DEFAULT_SEO_SETTINGS: SeoSettingsRecord = {
  id: 1,
  site_title:
    "Murugan Agencies Madurai | Steel Nails Manufacturers & MS Wire Nails Supplier",
  meta_description:
    "Murugan Agencies Madurai — Steel nails manufacturers and MS wire nails supplier alongside steel rods, chain links, MS wire, and J-bolts for builders and dealers.",
  keywords: [
    "Steel Nails Manufacturers",
    "MS Wire Nails",
    "Steel Nails Supplier",
    "Steel Rods Supplier",
    "Murugan Agencies Madurai",
    "Industrial Steel Nails",
    "Wire Nails Supplier",
    "Steel Nails Wholesale",
    "Steel Rods",
    "Chain Links",
    "MS Wire",
    "J-Bolts",
    "Murugan Agencies",
  ],
  canonical_url: "",
  default_og_image: "/images/products/ms-wire-nails.webp",
  default_og_image_alt:
    "Murugan Agencies Madurai MS Wire Nails and industrial steel products",
  og_title:
    "Murugan Agencies Madurai | Steel Nails Manufacturers & MS Wire Nails",
  og_description:
    "Trusted MS wire nails, steel rods supplier, chain links, MS wire, and J-bolts from Murugan Agencies in Melur, Madurai for builders and hardware dealers.",
  twitter_card_image: "/images/products/ms-wire-nails.webp",
  twitter_card_image_alt: "Murugan Agencies MS Wire Nails primary showcase",
  robots_index: true,
  robots_follow: true,
  organization_name: COMPANY_INFO.name,
  organization_logo: "/images/company/murugan-logo.png",
  google_site_verification: "",
  google_analytics_id: "",
};

/**
 * Suggested search-intent themes for Steel Nails (guidance only — not search volume metrics).
 */
export const STEEL_NAIL_KEYWORD_THEMES = [
  "Steel Nails Manufacturer",
  "MS Wire Nails",
  "Industrial Steel Nails",
  "Wire Nails Supplier",
  "Steel Nails Wholesale",
] as const;

export function getSiteOrigin(seo?: Partial<SeoSettingsRecord> | null): string {
  const candidates = [
    seo?.canonical_url,
    process.env.NEXT_PUBLIC_SITE_URL,
    "http://localhost:3000",
  ];
  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim()) {
      try {
        const parsed = new URL(candidate.trim());
        return parsed.origin;
      } catch {
        // continue checking
      }
    }
  }
  return "http://localhost:3000";
}

export function resolveAbsoluteUrl(pathOrUrl: string, origin: string): string {
  if (!pathOrUrl) return origin;
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const normalizedPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${origin.replace(/\/+$/, "")}${normalizedPath}`;
}

export function buildProductSeoDefaults(
  product: Pick<
    SupabaseProduct,
    "name" | "slug" | "category" | "description" | "image_url" | "image_alt"
  >
) {
  const isSteelNail =
    product.slug === "ms-wire-nails" ||
    product.category.toLowerCase().includes("nail") ||
    product.name.toLowerCase().includes("nail");

  const seoTitle = isSteelNail
    ? `Steel Nails & ${product.name} | Murugan Agencies Wholesale Supply`
    : `${product.name} | ${product.category} — Murugan Agencies`;

  const rawDesc =
    product.description?.trim() ||
    `${product.name} supplied by Murugan Agencies for construction, fabrication, and industrial hardware buyers.`;
  const metaDescription =
    rawDesc.length > 158 ? `${rawDesc.slice(0, 155).trimEnd()}...` : rawDesc;

  return {
    seo_title: seoTitle,
    meta_description: metaDescription,
    seo_slug: product.slug,
    focus_keyword: isSteelNail ? "MS Wire Nails" : product.name,
    secondary_keywords: isSteelNail
      ? [...STEEL_NAIL_KEYWORD_THEMES]
      : [product.name, product.category, `${product.name} Supplier`],
    canonical_url: "",
    og_title: `${product.name} | Murugan Agencies`,
    og_description: metaDescription,
    social_image: product.image_url || "/images/products/ms-wire-nails.webp",
    social_image_alt:
      product.image_alt || `${product.name} by Murugan Agencies`,
  };
}

export type SeoDiagnosticReport = {
  previewTitle: string;
  previewUrl: string;
  previewDescription: string;
  titleLength: number;
  descriptionLength: number;
  missingFields: string[];
  duplicateTitles: string[];
  duplicateSlugs: string[];
  suggestions: string[];
};

export function analyzeGlobalSeo(
  seo: SeoSettingsRecord,
  siteOrigin: string
): SeoDiagnosticReport {
  const missingFields: string[] = [];
  const suggestions: string[] = [];

  const title = seo.site_title.trim();
  const description = seo.meta_description.trim();

  if (!title) missingFields.push("Website SEO Title");
  if (!description) missingFields.push("Website Meta Description");
  if (!seo.canonical_url.trim()) missingFields.push("Production Canonical URL");
  if (!seo.default_og_image.trim()) missingFields.push("Default Open Graph Image");
  if (!seo.twitter_card_image.trim()) missingFields.push("Twitter Card Image");
  if (!seo.organization_logo.trim()) missingFields.push("Organization Logo");
  if (seo.keywords.length === 0) missingFields.push("Website Keywords");

  if (title.length > 60) {
    suggestions.push(
      `Title is ${title.length} characters; keeping titles around 50–60 characters reduces search snippet truncation.`
    );
  } else if (title.length > 0 && title.length < 30) {
    suggestions.push(
      "Title is concise; consider including primary steel nails & industrial hardware context if helpful for clarity."
    );
  }

  if (description.length > 160) {
    suggestions.push(
      `Meta description is ${description.length} characters; target 120–158 characters so search engines show the full summary.`
    );
  } else if (description.length > 0 && description.length < 70) {
    suggestions.push(
      "Meta description is short; expanding with Madurai location and genuine product scope improves snippet readability."
    );
  }

  if (!seo.google_analytics_id.trim()) {
    suggestions.push(
      "Google Analytics ID is empty — analytics tracking remains safely disabled until a client-owned GA4 ID is added."
    );
  }

  return {
    previewTitle: title || "Untitled Website",
    previewUrl: seo.canonical_url.trim() || siteOrigin,
    previewDescription:
      description || "Add a clear summary of Murugan Agencies products.",
    titleLength: title.length,
    descriptionLength: description.length,
    missingFields,
    duplicateTitles: [],
    duplicateSlugs: [],
    suggestions,
  };
}

export function analyzeProductSeo(
  product: SupabaseProduct,
  allProducts: readonly SupabaseProduct[],
  siteOrigin: string
): SeoDiagnosticReport {
  const missingFields: string[] = [];
  const suggestions: string[] = [];

  const title = (product.seo_title || "").trim();
  const description = (product.meta_description || "").trim();
  const effectiveSlug = (product.seo_slug || product.slug || "").trim();

  if (!title) missingFields.push("SEO Title");
  if (!description) missingFields.push("Meta Description");
  if (!product.focus_keyword.trim()) missingFields.push("Focus Keyword");
  if (!product.og_title.trim()) missingFields.push("Open Graph Title");
  if (!product.og_description.trim()) missingFields.push("Open Graph Description");
  if (!product.social_image.trim()) missingFields.push("Social Sharing Image");
  if (!product.image_alt.trim()) missingFields.push("Primary Image Alt Text");

  const others = allProducts.filter((p) => p.id !== product.id);
  const duplicateTitles = title
    ? others
        .filter(
          (o) =>
            (o.seo_title || "").trim().toLowerCase() === title.toLowerCase()
        )
        .map((o) => o.name)
    : [];

  const duplicateSlugs = effectiveSlug
    ? others
        .filter(
          (o) =>
            (o.seo_slug || o.slug).trim().toLowerCase() ===
            effectiveSlug.toLowerCase()
        )
        .map((o) => o.name)
    : [];

  if (duplicateTitles.length > 0) {
    suggestions.push(
      `SEO title matches ${duplicateTitles.join(", ")}. Make each product title unique.`
    );
  }
  if (duplicateSlugs.length > 0) {
    suggestions.push(
      `Slug collides with ${duplicateSlugs.join(", ")}. Choose a distinct slug.`
    );
  }
  if (title.length > 60) {
    suggestions.push(
      `SEO Title is ${title.length} chars; trimming under 60 chars avoids truncation.`
    );
  }
  if (description.length > 160) {
    suggestions.push(
      `Meta Description is ${description.length} chars; keep under 160 chars for clean display.`
    );
  }
  if (product.focus_keyword && title && !title.toLowerCase().includes(product.focus_keyword.toLowerCase())) {
    suggestions.push(
      `Include focus keyword "${product.focus_keyword}" naturally in the SEO title if appropriate.`
    );
  }

  return {
    previewTitle: title || `${product.name} | Murugan Agencies`,
    previewUrl:
      product.canonical_url.trim() ||
      `${siteOrigin.replace(/\/+$/, "")}/products/${effectiveSlug || product.slug}`,
    previewDescription:
      description || product.description.slice(0, 158),
    titleLength: title.length,
    descriptionLength: description.length,
    missingFields,
    duplicateTitles,
    duplicateSlugs,
    suggestions,
  };
}

export function serializeJsonLd(payload: Record<string, unknown>): string {
  return JSON.stringify(payload).replace(/</g, "\\u003c");
}

export function buildOrganizationJsonLd(
  seo: SeoSettingsRecord,
  company: CompanySettingsRecord,
  origin: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: seo.organization_name || company.name,
    alternateName: "Murugan Agencies Madurai",
    url: origin,
    logo: resolveAbsoluteUrl(
      seo.organization_logo || "/images/company/murugan-logo.png",
      origin
    ),
    email: company.email,
    telephone: company.phone,
    taxID: company.gst_number || undefined,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Madurai, Tamil Nadu, India",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: company.phone,
      email: company.email,
      contactType: "sales",
      areaServed: "IN",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sri Vipul Nagar, Therkutheru, Melur",
      addressLocality: "Madurai",
      addressRegion: "Tamil Nadu",
      postalCode: "625122",
      addressCountry: "IN",
    },
  };
}

export function buildWebSiteJsonLd(
  seo: SeoSettingsRecord,
  company: CompanySettingsRecord,
  origin: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: company.name,
    url: origin,
    description: seo.meta_description || company.tagline,
  };
}

export function buildBreadcrumbJsonLd(
  items: readonly { name: string; path: string }[],
  origin: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: resolveAbsoluteUrl(item.path, origin),
    })),
  };
}

/**
 * Valid Product JSON-LD strictly grounded in real database fields.
 * Never fabricates ratings, reviews, stock availability, certifications, or pricing.
 */
export function buildProductJsonLd(
  product: SupabaseProduct,
  company: CompanySettingsRecord,
  origin: string
) {
  const images = Array.from(
    new Set(
      [product.image_url, ...product.gallery].filter(Boolean).map((img) =>
        resolveAbsoluteUrl(img, origin)
      )
    )
  );

  const canonicalPath = `/products/${product.seo_slug || product.slug}`;
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.slug,
    category: product.category,
    image: images,
    url: resolveAbsoluteUrl(canonicalPath, origin),
    brand: {
      "@type": "Organization",
      name: company.name,
    },
  };

  // Emit Offer ONLY when an explicit real price has been entered by the admin.
  if (typeof product.price === "number" && product.price > 0) {
    schema.offers = {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      url: resolveAbsoluteUrl(canonicalPath, origin),
    };
  }

  return schema;
}

export function buildProductCatalogItemListJsonLd(
  products: readonly SupabaseProduct[],
  company: CompanySettingsRecord,
  origin: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${company.name} Product Catalog`,
    itemListElement: products.map((product, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: buildProductJsonLd(product, company, origin),
    })),
  };
}

export function buildBlogPostingJsonLd(
  post: {
    slug: string;
    title: string;
    excerpt: string;
    coverImage: string;
    author: string;
  },
  company: CompanySettingsRecord,
  seo: SeoSettingsRecord,
  origin: string
) {
  const url = resolveAbsoluteUrl(`/insights/${post.slug}`, origin);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: [resolveAbsoluteUrl(post.coverImage, origin)],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url,
    author: {
      "@type": "Organization",
      name: post.author || company.name,
    },
    publisher: {
      "@type": "Organization",
      name: company.name,
      logo: {
        "@type": "ImageObject",
        url: resolveAbsoluteUrl(
          seo.organization_logo || "/images/company/murugan-logo.png",
          origin
        ),
      },
    },
  };
}
