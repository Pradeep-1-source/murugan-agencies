import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLdScript } from "@/components/seo/JsonLdScript";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

interface BreadcrumbsProps {
  id?: string;
  items: readonly BreadcrumbItem[];
  origin: string;
}

export function Breadcrumbs({
  id = "breadcrumb-jsonld",
  items,
  origin,
}: BreadcrumbsProps) {
  const jsonLd = buildBreadcrumbJsonLd(items, origin);

  return (
    <>
      <JsonLdScript id={id} data={jsonLd} />
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-[#B8BEC4] uppercase">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="h-3 w-3 text-[#6E767E]"
                  />
                )}
                {isLast ? (
                  <span aria-current="page" className="font-semibold text-[#FF6B26]">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
