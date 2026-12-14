import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";

export default function NotFoundPage() {
  return (
    <div className="bg-[#F5F5F2] pt-36 pb-28 text-[#202326] sm:pt-44 sm:pb-36">
      <Container>
        <div className="max-w-2xl space-y-6 rounded-lg border border-[#D8DCDE] bg-white p-8 shadow-sm sm:p-12">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#E66A2C] uppercase">
            404 / Page Not Found
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#202326] uppercase sm:text-6xl">
            PAGE NOT FOUND.
          </h1>
          <p className="text-base leading-relaxed text-[#70777D]">
            The requested Murugan Agencies page or product URL could not be
            located. Explore our MS Wire Nails flagship range or full industrial
            hardware catalog below.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <ShinyButton href="/" size="lg" tone="orange">
              <span>Return Home</span>
              <ArrowUpRight className="h-4 w-4" />
            </ShinyButton>
            <ShinyButton href="/products" size="lg" tone="charcoal">
              <span>Explore Products</span>
            </ShinyButton>
            <Link
              href="/#contact"
              className="inline-flex items-center px-3 py-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#202326] uppercase transition-colors hover:text-[#E66A2C]"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
