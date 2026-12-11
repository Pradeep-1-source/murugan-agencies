import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import {
  getAuthenticatedAdmin,
  verifySupabaseConnection,
} from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: {
    index: false,
    follow: false,
  },
};

async function LoginGate() {
  await connection();
  const [session, isConnected] = await Promise.all([
    getAuthenticatedAdmin(),
    verifySupabaseConnection(),
  ]);

  if (session) {
    redirect("/admin");
  }

  return <AdminLoginForm supabaseConfigured={isConnected} />;
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-graphite-950 font-mono text-xs text-silver-400">
          Loading admin authentication...
        </div>
      }
    >
      <LoginGate />
    </Suspense>
  );
}
