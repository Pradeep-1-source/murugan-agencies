import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminSeoClient } from "@/components/admin/AdminSeoClient";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  getAdminProductsList,
  getAdminSeoSettingsDirect,
} from "@/lib/data-store";
import { getAuthenticatedAdmin } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "SEO Manager",
  robots: { index: false, follow: false },
};

async function SeoAdminContent() {
  const session = await getAuthenticatedAdmin();
  if (!session) {
    redirect("/admin/login");
  }

  const [seoSettings, products] = await Promise.all([
    getAdminSeoSettingsDirect(session.dbClient),
    getAdminProductsList(session.dbClient),
  ]);

  return (
    <AdminShell
      adminEmail={session.user.email || "Administrator"}
      title="SEO Management & Live Search Preview"
      subtitle="Control global metadata, Open Graph cards, per-product SEO, Search Console verification, and GA4 configuration."
    >
      <AdminSeoClient
        initialSeo={seoSettings}
        initialProducts={products}
      />
    </AdminShell>
  );
}

export default function AdminSeoPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-graphite-950 font-mono text-xs text-silver-400">
          Loading SEO management workspace...
        </div>
      }
    >
      <SeoAdminContent />
    </Suspense>
  );
}
