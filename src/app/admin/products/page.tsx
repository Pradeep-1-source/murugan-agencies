import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminProductsClient } from "@/components/admin/AdminProductsClient";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  getAdminCategoriesList,
  getAdminProductsList,
  getAdminSeoSettingsDirect,
} from "@/lib/data-store";
import { getSiteOrigin } from "@/lib/seo";
import { getAuthenticatedAdmin } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Products",
  robots: { index: false, follow: false },
};

async function ProductsAdminContent() {
  const session = await getAuthenticatedAdmin();
  if (!session) {
    redirect("/admin/login");
  }

  const [products, categories, seoSettings] = await Promise.all([
    getAdminProductsList(session.dbClient),
    getAdminCategoriesList(session.dbClient),
    getAdminSeoSettingsDirect(session.dbClient),
  ]);

  const origin = getSiteOrigin(seoSettings);

  return (
    <AdminShell
      adminEmail={session.user.email || "Administrator"}
      title="Product Management"
      subtitle="Manage Murugan Agencies products, upload images, configure specifications, and edit per-product SEO."
    >
      <AdminProductsClient
        initialProducts={products}
        categories={categories}
        siteOrigin={origin}
      />
    </AdminShell>
  );
}

export default function AdminProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-graphite-950 font-mono text-xs text-silver-400">
          Loading product catalog manager...
        </div>
      }
    >
      <ProductsAdminContent />
    </Suspense>
  );
}
