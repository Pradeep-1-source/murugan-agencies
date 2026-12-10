import { NextResponse } from "next/server";
import {
  getAdminCategoriesList,
  getAdminEnquiriesList,
  getAdminProductsList,
} from "@/lib/data-store";
import { requireAdminApi } from "@/lib/supabase/server";

export async function GET() {
  const { session, errorResponse } = await requireAdminApi();
  if (errorResponse) return errorResponse;

  try {
    const [products, categories, enquiries] = await Promise.all([
      getAdminProductsList(session.dbClient),
      getAdminCategoriesList(session.dbClient),
      getAdminEnquiriesList(session.dbClient),
    ]);

    const publishedProducts = products.filter(
      (p) => p.status === "published"
    ).length;
    const draftProducts = products.length - publishedProducts;

    return NextResponse.json({
      stats: {
        totalProducts: products.length,
        publishedProducts,
        draftProducts,
        totalCategories: categories.length,
        totalEnquiries: enquiries.length,
        newEnquiries: enquiries.filter((e) => e.status === "new").length,
      },
      recentProducts: products.slice(0, 5),
      recentEnquiries: enquiries.slice(0, 5),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load dashboard." },
      { status: 500 }
    );
  }
}
