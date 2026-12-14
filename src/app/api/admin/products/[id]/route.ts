import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { mapDbProductRow } from "@/lib/data-store";
import { requireAdminApi } from "@/lib/supabase/server";
import { validateProductPayload } from "@/lib/validation";

type RouteContext = {
  params: Promise<{ id: string }>;
};

function revalidateProductRoutes(slug?: string) {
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

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { session, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await context.params;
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
    const updatePayload = {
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
      seo_title: v.seo_title,
      meta_description: v.meta_description,
      seo_slug: v.seo_slug,
      focus_keyword: v.focus_keyword,
      secondary_keywords: v.secondary_keywords,
      canonical_url: v.canonical_url,
      og_title: v.og_title,
      og_description: v.og_description,
      social_image: v.social_image,
      social_image_alt: v.social_image_alt,
      robots_index: v.robots_index,
      source_url: v.source_url,
    };

    const { data, error } = await session.dbClient
      .from("products")
      .update(updatePayload)
      .eq("id", id)
      .select("*")
      .single();

    if (error || !data) {
      const status = error?.code === "23505" ? 409 : 400;
      return NextResponse.json(
        { error: error?.message || "Failed to update product." },
        { status }
      );
    }

    revalidateProductRoutes(String(data.slug || v.slug));

    return NextResponse.json({
      product: mapDbProductRow(data as Record<string, unknown>),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update product." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const { session, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const { id } = await context.params;
    const { data, error } = await session.dbClient
      .from("products")
      .delete()
      .eq("id", id)
      .select("id, slug")
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    if (!data) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    revalidateProductRoutes(data.slug ? String(data.slug) : undefined);

    return NextResponse.json({ ok: true, id: data.id });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete product." },
      { status: 500 }
    );
  }
}
