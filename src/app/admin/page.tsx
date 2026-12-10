import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight, CheckCircle2, FileText, FolderKanban, Layers, MessageSquareText, Package } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  getAdminCategoriesList,
  getAdminEnquiriesList,
  getAdminProductsList,
  getAdminSeoSettingsDirect,
} from "@/lib/data-store";
import { getAuthenticatedAdmin } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

async function DashboardContent() {
  const session = await getAuthenticatedAdmin();
  if (!session) {
    redirect("/admin/login");
  }

  const [products, categories, enquiries, seoSettings] = await Promise.all([
    getAdminProductsList(session.dbClient),
    getAdminCategoriesList(session.dbClient),
    getAdminEnquiriesList(session.dbClient),
    getAdminSeoSettingsDirect(session.dbClient),
  ]);

  const publishedCount = products.filter((p) => p.status === "published").length;
  const draftCount = products.length - publishedCount;
  const newEnquiriesCount = enquiries.filter((e) => e.status === "new").length;
  const analyticsActive = /^G-[A-Z0-9]{4,20}$/i.test(
    seoSettings.google_analytics_id.trim()
  );

  const stats = [
    {
      label: "Total Products",
      value: products.length,
      icon: Package,
      href: "/admin/products",
      accent: false,
    },
    {
      label: "Published Products",
      value: publishedCount,
      icon: CheckCircle2,
      href: "/admin/products",
      accent: true,
    },
    {
      label: "Draft Products",
      value: draftCount,
      icon: FileText,
      href: "/admin/products",
      accent: false,
    },
    {
      label: "Total Categories",
      value: categories.length,
      icon: Layers,
      href: "/admin/products",
      accent: false,
    },
    {
      label: "Total Enquiries",
      value: enquiries.length,
      icon: MessageSquareText,
      href: "/admin/enquiries",
      accent: false,
    },
    {
      label: "New Enquiries",
      value: newEnquiriesCount,
      icon: FolderKanban,
      href: "/admin/enquiries",
      accent: true,
    },
  ] as const;

  return (
    <AdminShell
      adminEmail={session.user.email || "Administrator"}
      title="Operations & SEO Overview"
      subtitle="Live database metrics across Murugan Agencies products, customer enquiries, and search optimization."
    >
      {/* Metrics Grid */}
      <section aria-label="Database statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group flex items-center justify-between border border-steel-border bg-graphite-900/60 p-5 transition-colors hover:border-accent"
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-silver-400 uppercase">
                  {stat.label}
                </p>
                <p className="mt-2 font-display text-3xl font-bold text-silver-100">
                  {stat.value}
                </p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center border border-steel-border bg-graphite-950">
                <Icon
                  className={
                    stat.accent ? "h-5 w-5 text-accent" : "h-5 w-5 text-silver-300"
                  }
                />
              </div>
            </Link>
          );
        })}
      </section>

      {/* Recent Enquiries & Recent Products */}
      <div className="mt-10 grid grid-cols-1 gap-8 xl:grid-cols-12">
        <section className="border border-steel-border bg-graphite-900/50 p-6 xl:col-span-6">
          <div className="mb-5 flex items-center justify-between border-b border-steel-border pb-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                Customer Pipeline
              </p>
              <h2 className="mt-1 font-display text-lg font-semibold text-silver-100">
                Recent Enquiries
              </h2>
            </div>
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.12em] text-silver-300 uppercase hover:text-accent"
            >
              <span>Manage All</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
            </Link>
          </div>

          {enquiries.length === 0 ? (
            <p className="py-6 text-sm text-silver-400">
              No enquiries recorded yet. Submissions from the public quote form
              appear here automatically.
            </p>
          ) : (
            <div className="divide-y divide-steel-border">
              {enquiries.slice(0, 5).map((item) => (
                <div key={item.id} className="py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium text-silver-100">
                      {item.first_name} {item.last_name}{" "}
                      <span className="text-xs text-silver-400">
                        • {item.company_name}
                      </span>
                    </p>
                    <span className="border border-steel-border px-2 py-0.5 font-mono text-[10px] text-accent uppercase">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-silver-400">
                    {item.product_selection} • Qty: {item.required_quantity}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="border border-steel-border bg-graphite-900/50 p-6 xl:col-span-6">
          <div className="mb-5 flex items-center justify-between border-b border-steel-border pb-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                Catalog Inventory
              </p>
              <h2 className="mt-1 font-display text-lg font-semibold text-silver-100">
                Recent Products
              </h2>
            </div>
            <Link
              href="/admin/products"
              className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.12em] text-silver-300 uppercase hover:text-accent"
            >
              <span>Edit Catalog</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
            </Link>
          </div>

          <div className="divide-y divide-steel-border">
            {products.slice(0, 5).map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-4 py-3.5"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-silver-100">
                    {product.name}
                    {product.is_featured && (
                      <span className="ml-2 border border-accent/50 bg-accent/15 px-1.5 py-0.5 font-mono text-[9px] text-accent uppercase">
                        Featured
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-silver-400">
                    {product.category} • /{product.seo_slug || product.slug}
                  </p>
                </div>
                <span
                  className={
                    product.status === "published"
                      ? "shrink-0 border border-emerald-500/40 px-2 py-0.5 font-mono text-[10px] text-emerald-300 uppercase"
                      : "shrink-0 border border-amber-500/40 px-2 py-0.5 font-mono text-[10px] text-amber-300 uppercase"
                  }
                >
                  {product.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* SEO & Analytics Readiness Bar */}
      <section className="mt-8 flex flex-col justify-between gap-4 border border-steel-border bg-graphite-900/40 p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
            SEO &amp; Analytics Status
          </p>
          <p className="mt-1 text-sm text-silver-200">
            Robots Indexing:{" "}
            <strong>
              {seoSettings.robots_index ? "Enabled (Public Pages)" : "Disabled"}
            </strong>{" "}
            • GA4 Tracking:{" "}
            <strong>
              {analyticsActive
                ? `Active (${seoSettings.google_analytics_id})`
                : "Disabled (Awaiting Client GA4 ID)"}
            </strong>
          </p>
        </div>
        <Link
          href="/admin/seo"
          className="inline-flex shrink-0 items-center gap-1.5 bg-accent px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-graphite-950 uppercase transition-colors hover:bg-accent-hover"
        >
          <span>Open SEO Manager</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </AdminShell>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-graphite-950 font-mono text-xs text-silver-400">
          Loading Murugan Admin Dashboard...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
