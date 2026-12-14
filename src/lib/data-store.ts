import { cacheTag } from "next/cache";
import type { SupabaseClient } from "@supabase/supabase-js";
import { INITIAL_CATEGORIES, SUPABASE_READY_PRODUCTS } from "@/lib/catalog";
import {
  DEFAULT_COMPANY_SETTINGS,
  DEFAULT_SEO_SETTINGS,
  buildProductSeoDefaults,
} from "@/lib/seo";
import {
  createSupabasePublicClient,
  createSupabaseServiceRoleClient,
  getSupabaseEnv,
} from "@/lib/supabase/server";
import type {
  CategoryRecord,
  CompanySettingsRecord,
  EnquiryRecord,
  EnquiryStatus,
  ProductGalleryItem,
  ProductSpecification,
  SeoSettingsRecord,
  SupabaseProduct,
} from "@/types";

function normalizeGalleryItems(
  rawGallery: unknown,
  fallbackUrl: string,
  fallbackAlt: string
): ProductGalleryItem[] {
  const items: ProductGalleryItem[] = [];
  if (Array.isArray(rawGallery)) {
    for (const entry of rawGallery) {
      if (typeof entry === "string" && entry.trim()) {
        items.push({ url: entry.trim(), alt: fallbackAlt });
      } else if (entry && typeof entry === "object") {
        const obj = entry as Record<string, unknown>;
        const url = typeof obj.url === "string" ? obj.url.trim() : "";
        const alt =
          typeof obj.alt === "string" && obj.alt.trim()
            ? obj.alt.trim()
            : fallbackAlt;
        if (url) items.push({ url, alt });
      }
    }
  }
  if (items.length === 0 && fallbackUrl) {
    items.push({ url: fallbackUrl, alt: fallbackAlt });
  }
  return items;
}

function normalizeSpecs(rawSpecs: unknown): ProductSpecification[] {
  if (!Array.isArray(rawSpecs)) return [];
  const specs: ProductSpecification[] = [];
  for (const item of rawSpecs) {
    if (item && typeof item === "object") {
      const rec = item as Record<string, unknown>;
      const label = typeof rec.label === "string" ? rec.label.trim() : "";
      const val = typeof rec.value === "string" ? rec.value.trim() : "";
      if (label && val) specs.push({ label, value: val });
    }
  }
  return specs;
}

export function mapDbProductRow(row: Record<string, unknown>): SupabaseProduct {
  const name = String(row.name || "");
  const slug = String(row.slug || "");
  const category = String(row.category || "Steel Nails");
  const description = String(row.description || "");
  const imageUrl = String(row.image_url || "/images/products/ms-wire-nails.webp");
  const imageAlt =
    typeof row.image_alt === "string" && row.image_alt.trim()
      ? row.image_alt.trim()
      : `${name} supplied by Murugan Agencies`;

  const galleryItems = normalizeGalleryItems(row.gallery, imageUrl, imageAlt);
  const defaults = buildProductSeoDefaults({
    name,
    slug,
    category,
    description,
    image_url: imageUrl,
    image_alt: imageAlt,
  });

  const numericPrice =
    row.price === null || row.price === undefined || row.price === ""
      ? null
      : Number(row.price);

  return {
    id: String(row.id || ""),
    name,
    slug,
    description,
    category_id: row.category_id ? String(row.category_id) : null,
    category,
    image_url: imageUrl,
    image_alt: imageAlt,
    gallery: galleryItems.map((g) => g.url),
    gallery_items: galleryItems,
    sizes: Array.isArray(row.sizes)
      ? row.sizes.map((s) => String(s)).filter(Boolean)
      : [],
    specifications: normalizeSpecs(row.specifications),
    price: Number.isFinite(numericPrice) ? numericPrice : null,
    is_featured: Boolean(row.is_featured),
    display_order: Number(row.display_order ?? 0),
    status: row.status === "published" ? "published" : "draft",
    seo_title:
      typeof row.seo_title === "string" && row.seo_title.trim()
        ? row.seo_title.trim()
        : defaults.seo_title,
    meta_description:
      typeof row.meta_description === "string" && row.meta_description.trim()
        ? row.meta_description.trim()
        : defaults.meta_description,
    seo_slug:
      typeof row.seo_slug === "string" && row.seo_slug.trim()
        ? row.seo_slug.trim()
        : defaults.seo_slug,
    focus_keyword:
      typeof row.focus_keyword === "string" && row.focus_keyword.trim()
        ? row.focus_keyword.trim()
        : defaults.focus_keyword,
    secondary_keywords: Array.isArray(row.secondary_keywords)
      ? row.secondary_keywords.map((k) => String(k)).filter(Boolean)
      : defaults.secondary_keywords,
    canonical_url:
      typeof row.canonical_url === "string" ? row.canonical_url.trim() : "",
    og_title:
      typeof row.og_title === "string" && row.og_title.trim()
        ? row.og_title.trim()
        : defaults.og_title,
    og_description:
      typeof row.og_description === "string" && row.og_description.trim()
        ? row.og_description.trim()
        : defaults.og_description,
    social_image:
      typeof row.social_image === "string" && row.social_image.trim()
        ? row.social_image.trim()
        : defaults.social_image,
    social_image_alt:
      typeof row.social_image_alt === "string" && row.social_image_alt.trim()
        ? row.social_image_alt.trim()
        : defaults.social_image_alt,
    robots_index:
      row.robots_index === undefined ? true : Boolean(row.robots_index),
    created_at: String(row.created_at || new Date().toISOString()),
    updated_at: row.updated_at ? String(row.updated_at) : undefined,
    source_url: String(
      row.source_url || "https://muruganagancies.wixsite.com/murugan-agencies"
    ),
  };
}

function mapDbCategoryRow(row: Record<string, unknown>): CategoryRecord {
  return {
    id: String(row.id || ""),
    name: String(row.name || ""),
    slug: String(row.slug || ""),
    description: String(row.description || ""),
    image_url: row.image_url ? String(row.image_url) : null,
    image_alt: String(row.image_alt || `${row.name || "Category"} — Murugan Agencies`),
    seo_title: String(row.seo_title || `${row.name || "Category"} | Murugan Agencies`),
    meta_description: String(row.meta_description || row.description || ""),
    canonical_url: String(row.canonical_url || ""),
    is_primary: Boolean(row.is_primary),
    display_order: Number(row.display_order ?? 0),
    created_at: row.created_at ? String(row.created_at) : undefined,
    updated_at: row.updated_at ? String(row.updated_at) : undefined,
  };
}

export async function getPublicProducts(): Promise<SupabaseProduct[]> {
  "use cache";
  cacheTag("catalog");

  const client = createSupabasePublicClient();
  if (!client) {
    return [...SUPABASE_READY_PRODUCTS];
  }

  try {
    const { data, error } = await client
      .from("products")
      .select("*")
      .eq("status", "published")
      .order("is_featured", { ascending: false })
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return [...SUPABASE_READY_PRODUCTS];
    }

    return data
      .map((row) => mapDbProductRow(row as Record<string, unknown>))
      .filter((item) => item.slug !== "chain-links" && item.slug !== "j-bolts");
  } catch {
    return [...SUPABASE_READY_PRODUCTS];
  }
}

export async function getPublicCategories(): Promise<CategoryRecord[]> {
  "use cache";
  cacheTag("categories");

  const client = createSupabasePublicClient();
  if (!client) {
    return [...INITIAL_CATEGORIES];
  }

  try {
    const { data, error } = await client
      .from("categories")
      .select("*")
      .order("display_order", { ascending: true })
      .order("name", { ascending: true });

    if (error || !data || data.length === 0) {
      return [...INITIAL_CATEGORIES];
    }

    return data
      .map((row) => mapDbCategoryRow(row as Record<string, unknown>))
      .filter(
        (item) =>
          item.slug !== "fencing-security" &&
          item.slug !== "industrial-fasteners"
      );
  } catch {
    return [...INITIAL_CATEGORIES];
  }
}

export async function getPublicSeoSettings(): Promise<SeoSettingsRecord> {
  "use cache";
  cacheTag("seo");

  const client = createSupabasePublicClient();
  if (!client) {
    return DEFAULT_SEO_SETTINGS;
  }

  try {
    const { data, error } = await client
      .from("seo_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) {
      return DEFAULT_SEO_SETTINGS;
    }

    return {
      ...DEFAULT_SEO_SETTINGS,
      ...(data as Partial<SeoSettingsRecord>),
      keywords: Array.isArray(data.keywords)
        ? data.keywords.map((k: unknown) => String(k))
        : DEFAULT_SEO_SETTINGS.keywords,
    };
  } catch {
    return DEFAULT_SEO_SETTINGS;
  }
}

export async function getPublicCompanySettings(): Promise<CompanySettingsRecord> {
  "use cache";
  cacheTag("company");

  const client = createSupabasePublicClient();
  if (!client) {
    return DEFAULT_COMPANY_SETTINGS;
  }

  try {
    const { data, error } = await client
      .from("company_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) {
      return DEFAULT_COMPANY_SETTINGS;
    }

    return {
      ...DEFAULT_COMPANY_SETTINGS,
      ...(data as Partial<CompanySettingsRecord>),
    };
  } catch {
    return DEFAULT_COMPANY_SETTINGS;
  }
}

export async function getPublicProductBySlug(
  slug: string
): Promise<SupabaseProduct | undefined> {
  const products = await getPublicProducts();
  return products.find((p) => p.slug === slug || p.seo_slug === slug);
}

export async function getPublicCategoryBySlug(
  slug: string
): Promise<CategoryRecord | undefined> {
  const categories = await getPublicCategories();
  return categories.find((c) => c.slug === slug);
}

export async function getAdminProductsList(
  client: SupabaseClient
): Promise<SupabaseProduct[]> {
  const { data, error } = await client
    .from("products")
    .select("*")
    .order("is_featured", { ascending: false })
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !data) {
    throw new Error(error?.message || "Failed to fetch admin products.");
  }

  return data.map((row) => mapDbProductRow(row as Record<string, unknown>));
}

export async function getAdminCategoriesList(
  client: SupabaseClient
): Promise<CategoryRecord[]> {
  const { data, error } = await client
    .from("categories")
    .select("*")
    .order("display_order", { ascending: true })
    .order("name", { ascending: true });

  if (error || !data) {
    throw new Error(error?.message || "Failed to fetch categories.");
  }

  return data.map((row) => mapDbCategoryRow(row as Record<string, unknown>));
}

export async function getAdminEnquiriesList(
  client: SupabaseClient
): Promise<EnquiryRecord[]> {
  const { data, error } = await client
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) {
    throw new Error(error?.message || "Failed to fetch enquiries.");
  }

  return data.map((row) => {
    const r = row as Record<string, unknown>;
    const rawStatus = r.status;
    const status: EnquiryStatus =
      rawStatus === "contacted" || rawStatus === "completed"
        ? rawStatus
        : "new";

    return {
      id: String(r.id || ""),
      first_name: String(r.first_name || ""),
      last_name: String(r.last_name || ""),
      company_name: String(r.company_name || ""),
      email: String(r.email || ""),
      phone: String(r.phone || ""),
      product_id: r.product_id ? String(r.product_id) : null,
      product_selection: String(r.product_selection || ""),
      required_quantity: String(r.required_quantity || ""),
      delivery_location: String(r.delivery_location || ""),
      inquiry_details: String(r.inquiry_details || ""),
      status,
      admin_notes: String(r.admin_notes || ""),
      created_at: String(r.created_at || new Date().toISOString()),
      updated_at: r.updated_at ? String(r.updated_at) : undefined,
    };
  });
}

export async function getAdminSeoSettingsDirect(
  client: SupabaseClient
): Promise<SeoSettingsRecord> {
  const { data, error } = await client
    .from("seo_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  if (!data) {
    return DEFAULT_SEO_SETTINGS;
  }

  return {
    ...DEFAULT_SEO_SETTINGS,
    ...(data as Partial<SeoSettingsRecord>),
    keywords: Array.isArray(data.keywords)
      ? data.keywords.map((k: unknown) => String(k))
      : DEFAULT_SEO_SETTINGS.keywords,
  };
}

export async function getAdminCompanySettingsDirect(
  client: SupabaseClient
): Promise<CompanySettingsRecord> {
  const { data, error } = await client
    .from("company_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  if (!data) {
    return DEFAULT_COMPANY_SETTINGS;
  }

  return {
    ...DEFAULT_COMPANY_SETTINGS,
    ...(data as Partial<CompanySettingsRecord>),
  };
}

export async function submitPublicEnquiryToSupabase(payload: {
  first_name: string;
  last_name: string;
  company_name: string;
  email: string;
  phone: string;
  product_id: string | null;
  product_selection: string;
  required_quantity: string;
  delivery_location: string;
  inquiry_details: string;
  status: "new";
  admin_notes: string;
}): Promise<{ id: string } | { notConfigured: true } | { error: string }> {
  const { isConfigured } = getSupabaseEnv();
  if (!isConfigured) {
    return { notConfigured: true };
  }

  // Prefer anon client (matches RLS enquiries_public_insert), fallback to service role if needed
  const client = createSupabaseServiceRoleClient() || createSupabasePublicClient();
  if (!client) {
    return { notConfigured: true };
  }

  const { data, error } = await client
    .from("enquiries")
    .insert(payload)
    .select("id")
    .single();

  if (error) {
    return { error: error.message };
  }

  return { id: String(data?.id || "") };
}
