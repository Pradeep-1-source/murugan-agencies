import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminEnquiriesClient } from "@/components/admin/AdminEnquiriesClient";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminEnquiriesList } from "@/lib/data-store";
import { getAuthenticatedAdmin } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Enquiries",
  robots: { index: false, follow: false },
};

async function EnquiriesContent() {
  const session = await getAuthenticatedAdmin();
  if (!session) {
    redirect("/admin/login");
  }

  const enquiries = await getAdminEnquiriesList(session.dbClient);

  return (
    <AdminShell
      adminEmail={session.user.email || "Administrator"}
      title="Enquiry Management"
      subtitle="Track quote enquiries from builders, dealers, and contractors; update follow-up status cleanly."
    >
      <AdminEnquiriesClient initialEnquiries={enquiries} />
    </AdminShell>
  );
}

export default function AdminEnquiriesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-graphite-950 font-mono text-xs text-silver-400">
          Loading customer enquiries...
        </div>
      }
    >
      <EnquiriesContent />
    </Suspense>
  );
}
