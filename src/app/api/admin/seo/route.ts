import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import {
  getAdminCategoriesList,
  getAdminProductsList,
  getAdminSeoSettingsDirect,
  mapDbProductRow,
} from "@/lib/data-store";
import { requireAdminApi } from "@/lib/supabase/server";
import {
  cleanStringArray,
  cleanText,
  isValidHttpOrRelativeUrl,
  slugify,
  validateSeoSettingsPayload,
} from "@/lib/validation";

export async function GET() {
  const { session, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const [seoSettings, products, categories] = await Promise.all([
      getAdminSeoSettingsDirect(session.dbClient),
      getAdminProductsList(session.dbClient),
      getAdminCategoriesList(session.dbClient),
    ]);

    return NextResponse.json({ seoSettings, products, categories });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load SEO settings." },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const { session, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const mode = body.mode === "product" ? "product" : "global";

    if (mode === "global") {
      const parsed = validateSeoSettingsPayload(body);
      if ("error" in parsed) {
        return NextResponse.json({ error: parsed.error }, { status: 400 });
      }

      const { data, error } = await session.dbClient
        .from("seo_settings")
        .upsert(parsed.data, { onConflict: "id" })
        .select("*")
        .single();

      if (error || !data) {
        return NextResponse.json(
          { error: error?.message || "Failed to save global SEO settings." },
          { status: 400 }
        );
      }

      revalidateTag("seo", { expire: 0 });
      revalidatePath("/");
      revalidatePath("/products");
      revalidatePath("/sitemap.xml");
      revalidatePath("/robots.txt");

      return NextResponse.json({ seoSettings: data });
    }

    // Individual Product SEO update
    const productId = cleanText(body.productId ?? body.id, 80);
    if (!productId) {
      return NextResponse.json(
        { error: "Product ID is required." },
        { status: 400 }
      );
    }

    const seoSlug = slugify(cleanText(body.seo_slug, 160));
    const canonicalUrl = cleanText(body.canonical_url, 1000);
    const socialImage = cleanText(body.social_image, 1000);

    if (!seoSlug) {
      return NextResponse.json(
        { error: "Valid SEO slug is required." },
        { status: 400 }
      );
    }
    if (!isValidHttpOrRelativeUrl(canonicalUrl)) {
      return NextResponse.json(
        { error: "Canonical URL must be relative or valid http(s)." },
        { status: 400 }
      );
    }
    if (!isValidHttpOrRelativeUrl(socialImage)) {
      return NextResponse.json(
        { error: "Social image URL must be relative or valid http(s)." },
        { status: 400 }
      );
    }

    const updatePayload = {
      seo_title: cleanText(body.seo_title, 180),
      meta_description: cleanText(body.meta_description, 320),
      seo_slug: seoSlug,
      focus_keyword: cleanText(body.focus_keyword, 120),
      secondary_keywords: cleanStringArray(body.secondary_keywords, 20),
      canonical_url: canonicalUrl,
      og_title: cleanText(body.og_title, 180),
      og_description: cleanText(body.og_description, 320),
      social_image: socialImage,
      social_image_alt: cleanText(body.social_image_alt, 300),
      robots_index:
        body.robots_index === undefined ? true : Boolean(body.robots_index),
    };

    const { data, error } = await session.dbClient
      .from("products")
      .update(updatePayload)
      .eq("id", productId)
      .select("*")
      .single();

    if (error || !data) {
      const status = error?.code === "23505" ? 409 : 400;
      return NextResponse.json(
        { error: error?.message || "Failed to update product SEO." },
        { status }
      );
    }

    revalidateTag("catalog", { expire: 0 });
    revalidateTag("seo", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${String(data.slug)}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({
      product: mapDbProductRow(data as Record<string, unknown>),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save SEO data." },
      { status: 500 }
    );
  }
}
