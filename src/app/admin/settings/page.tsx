import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminSettingsClient } from "@/components/admin/AdminSettingsClient";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminCompanySettingsDirect } from "@/lib/data-store";
import { getAuthenticatedAdmin } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Company Settings",
  robots: { index: false, follow: false },
};

async function SettingsContent() {
  const session = await getAuthenticatedAdmin();
  if (!session) {
    redirect("/admin/login");
  }

  const companySettings = await getAdminCompanySettingsDirect(session.dbClient);

  return (
    <AdminShell
      adminEmail={session.user.email || "Administrator"}
      title="Company Settings"
      subtitle="Manage verified business identity, Madurai contact desk details, GST number, and site copy."
    >
      <AdminSettingsClient initialSettings={companySettings} />
    </AdminShell>
  );
}

export default function AdminSettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-graphite-950 font-mono text-xs text-silver-400">
          Loading company settings...
        </div>
      }
    >
      <SettingsContent />
    </Suspense>
  );
}
