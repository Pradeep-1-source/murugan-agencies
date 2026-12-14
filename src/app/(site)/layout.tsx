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
    <div className="flex min-h-screen flex-col bg-[#F5F5F2] text-[#202326]">
      <SmoothScrollProvider>
        <Suspense fallback={<header className="h-16 bg-[#17191B] sm:h-20" />}>
          <Navbar companyName={company.name} />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer company={company} products={products} />
      </SmoothScrollProvider>
    </div>
  );
}
