"use client";

import { Building2, Hammer, Package, Store, Truck, Wrench } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import type { ApplicationItem } from "@/types";

const APPLICATION_ICONS = {
  "01": Building2,
  "02": Hammer,
  "03": Package,
  "04": Store,
  "05": Truck,
  "06": Wrench,
} as const;

interface IndustryApplicationCardProps {
  item: ApplicationItem;
  className?: string;
}

export function IndustryApplicationCard({
  item,
  className,
}: IndustryApplicationCardProps) {
  const Icon =
    APPLICATION_ICONS[item.code as keyof typeof APPLICATION_ICONS] ?? Wrench;

  return (
    <article
      className={cn(
        "group flex w-[300px] shrink-0 flex-col justify-between rounded-md border border-[#343A40] bg-[#1C2023] p-6 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.75)] transition-all duration-300 hover:border-[#FF6B26]/70 sm:w-[330px]",
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between border-b border-[#343A40] pb-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#151719] text-[#FF6B26] ring-1 ring-[#343A40] transition-colors group-hover:bg-[#FF6B26] group-hover:text-white">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#B8BEC4] uppercase">
              Sector {item.code}
            </span>
          </div>
          <span className="h-1.5 w-1.5 rounded-full bg-[#6E767E] transition-colors group-hover:bg-[#FF6B26]" />
        </div>

        <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[#FFFFFF]">
          {item.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#B8BEC4]">
          {item.summary}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#343A40] pt-3.5 font-mono text-[10px] tracking-[0.14em] text-[#9AA2AA] uppercase">
        <span>Murugan Agencies</span>
        <span className="text-[#FF6B26]">Verified Supply Line</span>
      </div>
    </article>
  );
}

interface IndustriesMarqueeProps {
  items: readonly ApplicationItem[];
  className?: string;
}

/**
 * Dual-edge faded marquee adapted strictly for verified Murugan Agencies
 * industries & applications (zero fabricated testimonials). Falls back to a
 * static accessible grid when prefers-reduced-motion is active.
 */
export function IndustriesMarquee({
  items,
  className,
}: IndustriesMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div
        className={cn(
          "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
          className
        )}
      >
        {items.map((item) => (
          <IndustryApplicationCard
            key={item.code}
            item={item}
            className="w-full sm:w-full"
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden",
        className
      )}
    >
      <div className="group flex w-full overflow-hidden p-2 [--duration:36s] [--gap:1.25rem] [gap:var(--gap)]">
        {[0, 1].map((trackIdx) => (
          <div
            key={trackIdx}
            aria-hidden={trackIdx === 1}
            className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee group-hover:[animation-play-state:paused]"
          >
            {items.map((item) => (
              <IndustryApplicationCard
                key={`${trackIdx}-${item.code}`}
                item={item}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Smooth dark charcoal edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-[#151719] to-transparent sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-l from-[#151719] to-transparent sm:block"
      />
    </div>
  );
}
