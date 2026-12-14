"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductGalleryItem } from "@/types";

interface ProductDetailGalleryProps {
  productName: string;
  coverUrl: string;
  coverAlt: string;
  galleryItems: readonly ProductGalleryItem[];
}

export function ProductDetailGallery({
  productName,
  coverUrl,
  coverAlt,
  galleryItems,
}: ProductDetailGalleryProps) {
  const orderedItems: ProductGalleryItem[] = (() => {
    const items: ProductGalleryItem[] = [];
    const seen = new Set<string>();

    if (coverUrl) {
      seen.add(coverUrl);
      items.push({ url: coverUrl, alt: coverAlt || productName });
    }
    for (const g of galleryItems) {
      if (g.url && !seen.has(g.url)) {
        seen.add(g.url);
        items.push({ url: g.url, alt: g.alt || productName });
      }
    }
    return items;
  })();

  const [activeIndex, setActiveIndex] = useState(0);
  const current = orderedItems[activeIndex] ?? orderedItems[0];

  if (!current) {
    return (
      <div className="flex aspect-[16/10] items-center justify-center rounded-md border border-[#D8DCDE] bg-[#E5E7E8] text-[#70777D]">
        <div className="flex flex-col items-center gap-2 text-center">
          <ImageOff className="h-8 w-8" />
          <span className="font-mono text-xs uppercase">No Image Uploaded</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-[#D8DCDE] bg-[#17191B]">
        <Image
          src={current.url}
          alt={current.alt || productName}
          fill
          priority
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover transition-opacity duration-200"
        />
      </div>

      {orderedItems.length > 1 && (
        <div
          role="tablist"
          aria-label={`${productName} gallery`}
          className="grid grid-cols-3 gap-3 sm:grid-cols-4"
        >
          {orderedItems.map((media, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={`${media.url}-${idx}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "group relative aspect-[4/3] overflow-hidden rounded-sm border bg-[#E5E7E8] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E66A2C]",
                  active
                    ? "border-[#E66A2C] ring-2 ring-[#E66A2C]/30"
                    : "border-[#D8DCDE] opacity-75 hover:opacity-100"
                )}
              >
                <Image
                  src={media.url}
                  alt={media.alt || `${productName} gallery view ${idx + 1}`}
                  fill
                  sizes="(min-width: 640px) 16vw, 30vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
