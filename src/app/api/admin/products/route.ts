import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import {
  getAdminCategoriesList,
  getAdminProductsList,
  mapDbProductRow,
} from "@/lib/data-store";
import { buildProductSeoDefaults } from "@/lib/seo";
import { requireAdminApi } from "@/lib/supabase/server";
import { validateProductPayload } from "@/lib/validation";

function revalidateCatalogPages(slug?: string) {
  revalidateTag("catalog", { expire: 0 });
  revalidateTag("categories", { expire: 0 });
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/products/[slug]", "page");
  revalidatePath("/products/category/[slug]", "page");
  revalidatePath("/sitemap.xml");
  if (slug) {
    revalidatePath(`/products/${slug}`);
  }
}

export async function GET() {
  const { session, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const [products, categories] = await Promise.all([
      getAdminProductsList(session.dbClient),
      getAdminCategoriesList(session.dbClient),
    ]);
    return NextResponse.json({ products, categories });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load products." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const { session, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const parsed = validateProductPayload(body);
    if ("error" in parsed) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const v = parsed.data;
    const defaults = buildProductSeoDefaults({
      name: v.name,
      slug: v.slug,
      category: v.category,
      description: v.description,
      image_url: v.image_url,
      image_alt: v.image_alt,
    });

    const insertPayload = {
      name: v.name,
      slug: v.slug,
      description: v.description,
      category_id: v.category_id,
      category: v.category,
      image_url: v.image_url,
      image_alt: v.image_alt,
      gallery: v.gallery_items,
      sizes: v.sizes,
      specifications: v.specifications,
      price: v.price,
      is_featured: v.is_featured,
      display_order: v.display_order,
      status: v.status,
      seo_title: v.seo_title || defaults.seo_title,
      meta_description: v.meta_description || defaults.meta_description,
      seo_slug: v.seo_slug || defaults.seo_slug,
      focus_keyword: v.focus_keyword || defaults.focus_keyword,
      secondary_keywords:
        v.secondary_keywords.length > 0
          ? v.secondary_keywords
          : defaults.secondary_keywords,
      canonical_url: v.canonical_url,
      og_title: v.og_title || defaults.og_title,
      og_description: v.og_description || defaults.og_description,
      social_image: v.social_image || defaults.social_image,
      social_image_alt: v.social_image_alt || defaults.social_image_alt,
      robots_index: v.robots_index,
      source_url: v.source_url,
    };

    const { data, error } = await session.dbClient
      .from("products")
      .insert(insertPayload)
      .select("*")
      .single();

    if (error || !data) {
      const status = error?.code === "23505" ? 409 : 400;
      return NextResponse.json(
        { error: error?.message || "Failed to create product." },
        { status }
      );
    }

    revalidateCatalogPages(String(data.slug || v.slug));

    return NextResponse.json(
      { product: mapDbProductRow(data as Record<string, unknown>) },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create product." },
      { status: 500 }
    );
  }
}
