import { Suspense, type ReactNode } from "react";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import {
  getPublicCompanySettings,
  getPublicProducts,
} from "@/lib/data-store";

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [company, products] = await Promise.all([
    getPublicCompanySettings(),
    getPublicProducts(),
  ]);

  return (
    <SmoothScrollProvider>
      <Suspense fallback={<header className="h-16 sm:h-20" />}>
        <Navbar companyName={company.name} />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Footer company={company} products={products} />
    </SmoothScrollProvider>
  );
}
