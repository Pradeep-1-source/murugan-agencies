"use client";

import { useEffect, useState } from "react";
import { HomeAboutStory } from "@/components/sections/HomeAboutStory";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ApplicationsSection } from "@/components/sections/ApplicationsSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import {
  ContactSection,
  PRODUCT_ENQUIRY_OPTIONS,
} from "@/components/sections/ContactSection";
import type { CompanySettingsRecord, SupabaseProduct } from "@/types";

interface HomeClientProps {
  products?: readonly SupabaseProduct[];
  company?: CompanySettingsRecord;
}

export function HomeClient({ products, company }: HomeClientProps) {
  const [selectedProduct, setSelectedProduct] = useState<string>(
    PRODUCT_ENQUIRY_OPTIONS[0]
  );

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get(
      "product"
    );
    if (!requested) return;
    const mapped =
      requested.toLowerCase() === "ms wire nails"
        ? "Steel Nails (MS Wire Nails)"
        : requested;
    const frameId = window.requestAnimationFrame(() => {
      setSelectedProduct(mapped);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  return (
    <div className="relative bg-[#111315] text-[#FFFFFF]">
      <HomeAboutStory />
      <AboutSection />
      <ProductsSection
        products={products ?? []}
        onEnquireProduct={setSelectedProduct}
      />
      <ServicesSection />
      <ApplicationsSection />
      <WhyChooseUsSection />
      <InsightsSection />
      <ContactSection
        productSelection={selectedProduct}
        onProductSelectionChange={setSelectedProduct}
        products={products}
        company={company}
      />
    </div>
  );
}
