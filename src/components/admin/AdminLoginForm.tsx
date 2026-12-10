"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Lock } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface AdminLoginFormProps {
  supabaseConfigured: boolean;
}

export function AdminLoginForm({ supabaseConfigured }: AdminLoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Enter both your administrator email and password.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setError(data.error || "Sign in failed.");
        return;
      }

      // Full navigation ensures fresh SSR evaluation of HttpOnly admin session cookies.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/admin");
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-graphite-950 px-4 py-12">
      <div className="w-full max-w-md border border-steel-border bg-graphite-900/75 p-8">
        <div className="flex items-center justify-between border-b border-steel-border pb-5">
          <Image
            src="/images/company/murugan-logo.png"
            alt="Murugan Agencies"
            width={993}
            height={216}
            priority
            className="h-9 w-auto object-contain"
          />
          <Lock className="h-4 w-4 shrink-0 text-accent" />
        </div>

        <div className="mt-6 space-y-2">
          <p className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
            Restricted Access • No Public Signup
          </p>
          <h1 className="font-display text-2xl font-bold text-silver-100 uppercase">
            Administrator Sign In
          </h1>
          <p className="text-xs leading-relaxed text-silver-400">
            Authenticate with your authorized Supabase administrator account to
            manage products, customer enquiries, company details, and SEO.
          </p>
        </div>

        {!supabaseConfigured && (
          <div className="mt-6 flex items-start gap-2.5 border-l-2 border-amber-500 bg-amber-950/25 p-3.5 text-xs leading-relaxed text-amber-100">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <div>
              <p className="font-semibold">Supabase Auth Not Connected Yet</p>
              <p className="mt-1 text-amber-200/85">
                Configure <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
                <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and add your admin
                user in Supabase before signing in.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <div>
            <label
              htmlFor="admin-email"
              className="block font-mono text-[10px] tracking-[0.16em] text-silver-400 uppercase"
            >
              Admin Email *
            </label>
            <input
              id="admin-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@muruganagencies.com"
              className="mt-1.5 h-11 w-full border border-steel-border bg-graphite-950 px-3 text-sm text-silver-100 placeholder:text-silver-500 focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block font-mono text-[10px] tracking-[0.16em] text-silver-400 uppercase"
            >
              Password *
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="mt-1.5 h-11 w-full border border-steel-border bg-graphite-950 px-3 text-sm text-silver-100 placeholder:text-silver-500 focus:border-accent focus:outline-none"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="border-l-2 border-red-500 bg-red-950/30 p-3 text-xs text-red-300"
            >
              {error}
            </p>
          )}

          <MagneticButton
            type="submit"
            variant="primary"
            size="lg"
            disabled={loading}
            className="w-full"
          >
            {loading ? "AUTHENTICATING..." : "SIGN IN TO ADMIN"}
          </MagneticButton>
        </form>

        <div className="mt-6 border-t border-steel-border pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-silver-400 uppercase transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
