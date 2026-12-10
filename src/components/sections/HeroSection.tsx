import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SteelNailVisual } from "@/components/ui/SteelNailVisual";
import { COMPANY_INFO } from "@/lib/company";

export function HeroSection() {
  return (
    <section
      id="home"
      data-nail-stage="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden border-b border-steel-border bg-graphite-950 pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Ambient Dark Graphite & Subtle Orange Industrial Lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/14 blur-[140px]" />
        <div className="absolute bottom-[-15%] left-[12%] h-[360px] w-[480px] rounded-full bg-accent/8 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(230,234,240,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(230,234,240,0.4) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      {/* Reserved Future Molten Steel Animation Layer */}
      <div
        data-animation-slot="molten-steel"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-accent/[0.07] via-transparent to-transparent"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Column */}
          <div className="min-w-0 space-y-8 lg:col-span-7">
            <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-sm border border-steel-border bg-graphite-900/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] text-silver-300 uppercase sm:text-[11px] sm:tracking-[0.14em]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>Melur, Madurai • Industrial Steel Supply</span>
            </div>

            <div className="space-y-5">
              <h1 className="font-display text-[2.6rem] leading-[0.98] font-bold tracking-[-0.03em] text-silver-100 uppercase sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
                Engineered{" "}
                <span className="block bg-gradient-to-r from-silver-100 via-silver-200 to-silver-400 bg-clip-text text-transparent">
                  To Hold.
                </span>
              </h1>

              <p className="max-w-xl text-lg leading-relaxed font-normal text-silver-300 sm:text-xl">
                Quality Steel Nails. Reliable Strength. Trusted Supply.
              </p>

              <p className="max-w-lg text-sm leading-relaxed text-silver-400">
                {COMPANY_INFO.name} supplies industrial-grade MS wire nails,
                steel rods, chain links, MS wire, and J-bolts for builders,
                contractors, and wholesale hardware dealers.
              </p>
            </div>

            <div className="flex flex-col gap-3.5 pt-1 sm:flex-row sm:items-center">
              <Button href="#products" variant="primary" size="lg">
                <span>Explore Our Products</span>
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button href="#contact" variant="outline" size="lg">
                <span>Get a Quote</span>
              </Button>
            </div>

            {/* Verified Operational Strip */}
            <div className="grid grid-cols-2 gap-6 border-t border-steel-border pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] tracking-[0.12em] text-silver-500 uppercase">
                  Primary Product
                </p>
                <p className="mt-1 font-display text-sm font-medium text-silver-100">
                  MS Wire Nails
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] tracking-[0.12em] text-silver-500 uppercase">
                  GST Registered
                </p>
                <p className="mt-1 font-mono text-xs text-silver-200">
                  {COMPANY_INFO.gstNumber}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[11px] tracking-[0.12em] text-silver-500 uppercase">
                  Supply Focus
                </p>
                <p className="mt-1 font-display text-sm font-medium text-silver-100">
                  Builders &amp; Dealers
                </p>
              </div>
            </div>
          </div>

          {/* Right Realistic Steel Nail Stage + Future Continuous Nail Anchor */}
          <div className="relative flex min-w-0 flex-col items-center justify-center lg:col-span-5">
            <div
              data-nail-anchor="hero"
              className="relative flex w-full max-w-md items-center justify-center rounded-sm border border-steel-border/80 bg-gradient-to-b from-graphite-900/70 via-graphite-950/80 to-graphite-950 px-6 py-10 sm:py-12"
            >
              {/* Corner Precision Reticles */}
              <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.14em] text-silver-500 uppercase">
                01 // Primary Focus
              </span>
              <span className="absolute top-3 right-3 font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
                Steel Nail
              </span>

              <SteelNailVisual size="hero" />

              {/* Reserved Molten Forge Base Indicator */}
              <div className="absolute inset-x-6 bottom-4 flex items-center justify-between border-t border-steel-border pt-3 font-mono text-[10px] tracking-[0.12em] text-silver-500 uppercase">
                <span>MS Wire Nail</span>
                <span className="text-silver-400">Continuity Stage 01</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-12 hidden items-center justify-between border-t border-steel-border/60 pt-5 lg:flex">
          <span className="font-mono text-[11px] tracking-[0.14em] text-silver-500 uppercase">
            {COMPANY_INFO.businessHours}
          </span>
          <a
            href="#about"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-silver-400 uppercase transition-colors hover:text-silver-100"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="h-3.5 w-3.5 text-accent" />
          </a>
        </div>
      </Container>
    </section>
  );
}
