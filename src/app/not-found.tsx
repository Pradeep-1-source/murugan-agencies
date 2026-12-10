import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function NotFoundPage() {
  return (
    <div className="bg-graphite-950 pt-36 pb-28 sm:pt-44 sm:pb-36">
      <Container>
        <div className="max-w-2xl space-y-6 border-t border-steel-border pt-10">
          <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
            404 / Page Not Found
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-silver-100 uppercase sm:text-6xl">
            PAGE NOT FOUND.
          </h1>
          <p className="text-base leading-relaxed text-silver-400">
            The requested Murugan Agencies page or product URL could not be
            located. Explore our Steel Nails flagship range or full industrial
            hardware catalog below.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <MagneticButton href="/" variant="primary" size="lg">
              Return Home
            </MagneticButton>
            <MagneticButton href="/products" variant="secondary" size="lg">
              Browse Products
            </MagneticButton>
            <Link
              href="/#contact"
              className="inline-flex items-center px-3 py-2 font-mono text-xs tracking-[0.14em] text-silver-300 uppercase transition-colors hover:text-accent"
            >
              Contact Support →
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
