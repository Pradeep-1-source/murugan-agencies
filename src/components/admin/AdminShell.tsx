"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Package,
  SearchCheck,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ADMIN_NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "SEO Manager", href: "/admin/seo", icon: SearchCheck },
  { label: "Enquiries", href: "/admin/enquiries", icon: MessageSquareText },
  { label: "Company Settings", href: "/admin/settings", icon: Building2 },
] as const;

interface AdminShellProps {
  children: ReactNode;
  adminEmail: string;
  title: string;
  subtitle?: string;
}

export function AdminShell({
  children,
  adminEmail,
  title,
  subtitle,
}: AdminShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
    } finally {
      // Full navigation clears client cache and HttpOnly session context.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/admin/login");
    }
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between p-5">
      <div>
        <div className="border-b border-steel-border pb-5">
          <Link
            href="/admin"
            onClick={() => setDrawerOpen(false)}
            className="flex flex-col items-start gap-2"
          >
            <Image
              src="/images/company/murugan-logo.png"
              alt="Murugan Agencies"
              width={993}
              height={216}
              className="h-8 w-auto object-contain"
            />
            <span className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
              Admin Console
            </span>
          </Link>
          <p className="mt-2 truncate font-mono text-[10px] text-silver-400">
            {adminEmail}
          </p>
        </div>

        <nav aria-label="Admin navigation" className="mt-6 space-y-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-[2px] px-3 py-2.5 font-mono text-xs tracking-[0.08em] uppercase transition-colors",
                  active
                    ? "border-l-2 border-accent bg-accent/15 text-silver-100"
                    : "text-silver-400 hover:bg-graphite-800/70 hover:text-silver-100"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 shrink-0",
                    active ? "text-accent" : "text-silver-500"
                  )}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-steel-border pt-4">
        <Link
          href="/"
          className="flex items-center justify-between rounded-[2px] border border-steel-border px-3 py-2 font-mono text-[11px] tracking-[0.1em] text-silver-300 uppercase transition-colors hover:border-steel-border-strong hover:text-silver-100"
        >
          <span>Public Website</span>
          <ExternalLink className="h-3.5 w-3.5 text-accent" />
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          disabled={signingOut}
          className="flex w-full items-center justify-between rounded-[2px] border border-steel-border bg-graphite-950 px-3 py-2 font-mono text-[11px] tracking-[0.1em] text-silver-300 uppercase transition-colors hover:border-red-500/60 hover:text-red-300 disabled:opacity-50"
        >
          <span>{signingOut ? "Signing Out..." : "Logout"}</span>
          <LogOut className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-graphite-950 text-silver-100">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:block lg:w-64 lg:border-r lg:border-steel-border lg:bg-graphite-900/70">
        {navContent}
      </aside>

      {/* Mobile Topbar */}
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-steel-border bg-graphite-950/95 px-4 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-2.5">
          <Image
            src="/images/company/murugan-logo-emblem.png"
            alt="Murugan Agencies"
            width={359}
            height={216}
            className="h-7 w-auto object-contain sm:hidden"
          />
          <span className="font-display text-xs font-bold tracking-[0.14em] text-silver-100 uppercase sm:hidden">
            Murugan <span className="text-accent">Admin</span>
          </span>
          <Image
            src="/images/company/murugan-logo.png"
            alt="Murugan Agencies"
            width={993}
            height={216}
            className="hidden h-8 w-auto object-contain sm:block"
          />
          <span className="hidden font-mono text-[10px] tracking-[0.16em] text-accent uppercase sm:inline">
            Admin
          </span>
        </div>
        <button
          type="button"
          aria-label={drawerOpen ? "Close admin menu" : "Open admin menu"}
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center border border-steel-border bg-graphite-900 text-silver-100"
        >
          {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 top-16 z-30 border-t border-steel-border bg-graphite-950 lg:hidden">
          {navContent}
        </div>
      )}

      {/* Main Content */}
      <main className="lg:pl-64">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-10">
          <div className="mb-8 border-b border-steel-border pb-6">
            <h1 className="font-display text-2xl font-bold tracking-tight text-silver-100 uppercase sm:text-3xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1.5 text-sm text-silver-400">{subtitle}</p>
            )}
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
