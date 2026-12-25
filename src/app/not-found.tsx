import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";

export default function NotFoundPage() {
  return (
    <div className="bg-[#111315] pt-36 pb-28 text-[#FFFFFF] sm:pt-44 sm:pb-36">
      <Container>
        <div className="max-w-2xl space-y-6 rounded-lg border border-[#343A40] bg-[#1C2023] p-8 shadow-[0_18px_44px_-22px_rgba(0,0,0,0.75)] sm:p-12">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF6B26] uppercase">
            404 / Page Not Found
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-6xl">
            PAGE NOT FOUND.
          </h1>
          <p className="text-base leading-relaxed text-[#B8BEC4]">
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
              className="inline-flex items-center px-3 py-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#FFFFFF] uppercase transition-colors hover:text-[#FF6B26]"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
