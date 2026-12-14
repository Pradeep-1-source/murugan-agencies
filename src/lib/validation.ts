import type {
  EnquiryStatus,
  ProductGalleryItem,
  ProductSpecification,
  ProductStatus,
} from "@/types";

export const ALLOWED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const MAX_IMAGE_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export function slugify(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

export function cleanText(value: unknown, maxLen = 4000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export function cleanStringArray(value: unknown, maxItems = 30): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean)
      .slice(0, maxItems);
  }
  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, maxItems);
  }
  return [];
}

export function cleanGalleryItems(value: unknown): ProductGalleryItem[] {
  if (!Array.isArray(value)) return [];
  const items: ProductGalleryItem[] = [];
  for (const entry of value) {
    if (typeof entry === "string" && entry.trim()) {
      items.push({ url: entry.trim().slice(0, 1000), alt: "" });
    } else if (entry && typeof entry === "object") {
      const obj = entry as Record<string, unknown>;
      const url = cleanText(obj.url, 1000);
      const alt = cleanText(obj.alt, 300);
      if (url) items.push({ url, alt });
    }
  }
  return items.slice(0, 16);
}

export function cleanSpecifications(value: unknown): ProductSpecification[] {
  if (!Array.isArray(value)) return [];
  const specs: ProductSpecification[] = [];
  for (const entry of value) {
    if (entry && typeof entry === "object") {
      const obj = entry as Record<string, unknown>;
      const label = cleanText(obj.label, 120);
      const val = cleanText(obj.value, 240);
      if (label && val) {
        specs.push({ label, value: val });
      }
    }
  }
  return specs.slice(0, 24);
}

export function isValidHttpOrRelativeUrl(value: string): boolean {
  if (!value) return true;
  if (value.startsWith("/")) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateProductPayload(body: Record<string, unknown>) {
  const name = cleanText(body.name, 160);
  const slug = slugify(cleanText(body.slug, 160) || name);
  const seoSlug = slugify(cleanText(body.seo_slug, 160) || slug);
  const description = cleanText(body.description, 4000);
  const category = cleanText(body.category, 120) || "Steel Nails";
  const categoryId = cleanText(body.category_id, 80) || null;
  const imageUrl = cleanText(body.image_url, 1000);
  const imageAlt = cleanText(body.image_alt, 300);
  const galleryItems = cleanGalleryItems(
    body.gallery_items ?? body.gallery ?? []
  );
  const sizes = cleanStringArray(body.sizes, 30);
  const specifications = cleanSpecifications(body.specifications);

  let price: number | null = null;
  if (
    body.price !== null &&
    body.price !== undefined &&
    String(body.price).trim() !== ""
  ) {
    const parsed = Number(body.price);
    if (!Number.isFinite(parsed) || parsed < 0) {
      return { error: "Price must be blank or a non-negative number." };
    }
    price = Math.round(parsed * 100) / 100;
  }

  const isFeatured = Boolean(body.is_featured);
  const displayOrderRaw = Number(body.display_order ?? 0);
  const displayOrder = Number.isFinite(displayOrderRaw)
    ? Math.max(0, Math.min(9999, Math.round(displayOrderRaw)))
    : 0;
  const status: ProductStatus =
    body.status === "published" ? "published" : "draft";

  const seoTitle = cleanText(body.seo_title, 180);
  const metaDescription = cleanText(body.meta_description, 320);
  const focusKeyword = cleanText(body.focus_keyword, 120);
  const secondaryKeywords = cleanStringArray(body.secondary_keywords, 20);
  const canonicalUrl = cleanText(body.canonical_url, 1000);
  const ogTitle = cleanText(body.og_title, 180);
  const ogDescription = cleanText(body.og_description, 320);
  const socialImage = cleanText(body.social_image, 1000);
  const socialImageAlt = cleanText(body.social_image_alt, 300);
  const robotsIndex =
    body.robots_index === undefined ? true : Boolean(body.robots_index);
  const sourceUrl = cleanText(body.source_url, 500);

  if (!name) return { error: "Product name is required." };
  if (!slug) return { error: "Valid product slug is required." };
  if (!isValidHttpOrRelativeUrl(imageUrl)) {
    return { error: "Cover image URL must be relative or http(s)." };
  }
  if (!isValidHttpOrRelativeUrl(canonicalUrl)) {
    return { error: "Canonical URL must be relative or http(s)." };
  }
  if (!isValidHttpOrRelativeUrl(socialImage)) {
    return { error: "Social sharing image URL must be relative or http(s)." };
  }

  const normalizedGallery =
    galleryItems.length > 0
      ? galleryItems
      : imageUrl
        ? [{ url: imageUrl, alt: imageAlt }]
        : [];
  const resolvedCoverUrl = imageUrl || normalizedGallery[0]?.url || "";
  const resolvedCoverAlt =
    imageAlt || normalizedGallery[0]?.alt || `${name} supplied by Murugan Agencies`;

  return {
    data: {
      name,
      slug,
      description,
      category_id: categoryId,
      category,
      image_url: resolvedCoverUrl,
      image_alt: resolvedCoverAlt,
      gallery: normalizedGallery.map((g) => g.url),
      gallery_items: normalizedGallery,
      sizes,
      specifications,
      price,
      is_featured: isFeatured,
      display_order: displayOrder,
      status,
      seo_title: seoTitle,
      meta_description: metaDescription,
      seo_slug: seoSlug || slug,
      focus_keyword: focusKeyword,
      secondary_keywords: secondaryKeywords,
      canonical_url: canonicalUrl,
      og_title: ogTitle,
      og_description: ogDescription,
      social_image: socialImage,
      social_image_alt: socialImageAlt,
      robots_index: robotsIndex,
      source_url: sourceUrl,
    },
  };
}

export function validateSeoSettingsPayload(body: Record<string, unknown>) {
  const siteTitle = cleanText(body.site_title, 160);
  const metaDescription = cleanText(body.meta_description, 320);
  const keywords = cleanStringArray(body.keywords, 30);
  const canonicalUrl = cleanText(body.canonical_url, 500);
  const defaultOgImage = cleanText(body.default_og_image, 500);
  const defaultOgImageAlt = cleanText(body.default_og_image_alt, 300);
  const ogTitle = cleanText(body.og_title, 160);
  const ogDescription = cleanText(body.og_description, 320);
  const twitterCardImage = cleanText(body.twitter_card_image, 500);
  const twitterCardImageAlt = cleanText(body.twitter_card_image_alt, 300);
  const robotsIndex =
    body.robots_index === undefined ? true : Boolean(body.robots_index);
  const robotsFollow =
    body.robots_follow === undefined ? true : Boolean(body.robots_follow);
  const organizationName = cleanText(body.organization_name, 160);
  const organizationLogo = cleanText(body.organization_logo, 500);
  const googleSiteVerification = cleanText(body.google_site_verification, 160);
  const googleAnalyticsId = cleanText(body.google_analytics_id, 64);

  if (!siteTitle) return { error: "Website SEO Title is required." };
  if (!organizationName) return { error: "Organization Name is required." };
  if (!isValidHttpOrRelativeUrl(canonicalUrl)) {
    return { error: "Canonical URL must be valid http(s) URL or empty." };
  }
  if (!isValidHttpOrRelativeUrl(defaultOgImage)) {
    return { error: "Default Open Graph Image URL is invalid." };
  }
  if (!isValidHttpOrRelativeUrl(twitterCardImage)) {
    return { error: "Twitter Card Image URL is invalid." };
  }
  if (!isValidHttpOrRelativeUrl(organizationLogo)) {
    return { error: "Organization Logo URL is invalid." };
  }
  if (googleAnalyticsId && !/^G-[A-Z0-9]{4,20}$/i.test(googleAnalyticsId)) {
    return {
      error:
        "Google Analytics ID must be blank or follow valid GA4 format (e.g. G-XXXXXXXXXX).",
    };
  }

  return {
    data: {
      id: 1,
      site_title: siteTitle,
      meta_description: metaDescription,
      keywords,
      canonical_url: canonicalUrl,
      default_og_image: defaultOgImage,
      default_og_image_alt: defaultOgImageAlt,
      og_title: ogTitle,
      og_description: ogDescription,
      twitter_card_image: twitterCardImage,
      twitter_card_image_alt: twitterCardImageAlt,
      robots_index: robotsIndex,
      robots_follow: robotsFollow,
      organization_name: organizationName,
      organization_logo: organizationLogo,
      google_site_verification: googleSiteVerification,
      google_analytics_id: googleAnalyticsId,
    },
  };
}

export function validateCompanySettingsPayload(body: Record<string, unknown>) {
  const name = cleanText(body.name, 160);
  const heroSubheadline = cleanText(body.hero_subheadline, 1000);
  const tagline = cleanText(body.tagline, 500);
  const footerTagline = cleanText(body.footer_tagline, 180);
  const gstNumber = cleanText(body.gst_number, 32);
  const address = cleanText(body.address, 500);
  const phone = cleanText(body.phone, 40);
  const email = cleanText(body.email, 160);
  const instagramHandle = cleanText(body.instagram_handle, 80);
  const businessHours = cleanText(body.business_hours, 120);
  const sourceUrl = cleanText(body.source_url, 500);

  if (!name) return { error: "Company name is required." };
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Valid company email is required." };
  }

  return {
    data: {
      id: 1,
      name,
      hero_subheadline: heroSubheadline,
      tagline,
      footer_tagline: footerTagline,
      gst_number: gstNumber,
      address,
      phone,
      email,
      instagram_handle: instagramHandle,
      business_hours: businessHours,
      source_url: sourceUrl,
    },
  };
}

export function validateEnquiryPayload(body: Record<string, unknown>) {
  const firstName = cleanText(body.firstName ?? body.first_name, 80);
  const lastName = cleanText(body.lastName ?? body.last_name, 80);
  const companyName = cleanText(body.companyName ?? body.company_name, 160);
  const email = cleanText(body.email, 160);
  const phone = cleanText(body.phone, 32);
  const productSelection = cleanText(
    body.productSelection ?? body.product_selection,
    160
  );
  const productId = cleanText(body.productId ?? body.product_id, 80) || null;
  const requiredQuantity = cleanText(
    body.requiredQuantity ?? body.required_quantity,
    120
  );
  const deliveryLocation = cleanText(
    body.deliveryLocation ?? body.delivery_location,
    240
  );
  const inquiryDetails = cleanText(
    body.inquiryDetails ?? body.inquiry_details,
    3000
  );

  if (!firstName) return { error: "First name is required." };
  if (!lastName) return { error: "Last name is required." };
  if (!companyName) return { error: "Company name is required." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email address." };
  }
  if (!/^[+\d\s()-]{7,20}$/.test(phone)) {
    return { error: "Enter a valid phone number." };
  }
  if (!productSelection) return { error: "Product selection is required." };
  if (!requiredQuantity) return { error: "Required quantity is required." };
  if (!deliveryLocation) return { error: "Delivery location is required." };
  if (inquiryDetails.length < 10) {
    return {
      error: "Please share at least 10 characters about your requirement.",
    };
  }

  return {
    data: {
      first_name: firstName,
      last_name: lastName,
      company_name: companyName,
      email,
      phone,
      product_id: productId,
      product_selection: productSelection,
      required_quantity: requiredQuantity,
      delivery_location: deliveryLocation,
      inquiry_details: inquiryDetails,
      status: "new" as const,
      admin_notes: "",
    },
  };
}

export function validateEnquiryStatusValue(status: unknown): status is EnquiryStatus {
  return status === "new" || status === "contacted" || status === "completed";
}

export function sanitizeUploadFilename(originalName: string): string {
  const extMatch = originalName.toLowerCase().match(/\.(jpe?g|png|webp|avif)$/);
  const ext = extMatch ? extMatch[0].replace("jpeg", "jpg") : ".webp";
  const base = originalName.replace(/\.[^.]+$/, "");
  const cleanBase = slugify(base) || "murugan-product-image";
  return `${cleanBase}-${Date.now()}${ext}`;
}
