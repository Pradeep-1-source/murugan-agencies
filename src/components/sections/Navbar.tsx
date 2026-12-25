"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { COMPANY_INFO, PRIMARY_NAV_ITEMS } from "@/lib/company";
import { STORY_ABOUT_SETTLE_PROGRESS } from "@/components/sections/HomeAboutStory";
import { ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";

interface NavbarProps {
  companyName?: string;
}

export function Navbar({ companyName = COMPANY_INFO.name }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileOpen(false);

    if (pathname !== "/" || !href.startsWith("/#")) {
      return;
    }

    const hash = href.slice(1);
    const storyTrigger = ScrollTrigger.getById("home-about-story");

    if (hash === "#home") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (hash === "#about" && storyTrigger) {
      event.preventDefault();
      const targetY =
        storyTrigger.start +
        (storyTrigger.end - storyTrigger.start) * STORY_ABOUT_SETTLE_PROGRESS;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }

    const targetEl = document.querySelector(hash);
    if (targetEl) {
      event.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || mobileOpen
          ? "border-b border-[#343A40] bg-[#151719]/95 shadow-[0_8px_28px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md"
          : "border-b border-[#343A40]/70 bg-[#151719]/85 backdrop-blur-md"
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-20">
          <Link
            href="/#home"
            aria-label={`${companyName} home`}
            onClick={(e) => handleNavClick(e, "/#home")}
            className="group inline-flex min-w-0 shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {/* Tablet & Desktop: Complete horizontal metallic logo scaled proportionally */}
            <Image
              src="/images/company/murugan-logo.png"
              alt={`${companyName} — Steel Nails Manufacturers Madurai`}
              width={993}
              height={216}
              priority
              className="hidden h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:block md:h-10 lg:h-11"
            />

            {/* Mobile (< 640px): Compact M emblem + crisp MURUGAN AGENCIES lockup */}
            <span className="flex items-center gap-2 sm:hidden">
              <Image
                src="/images/company/murugan-logo-emblem.png"
                alt=""
                aria-hidden="true"
                width={359}
                height={216}
                priority
                className="h-8 w-auto shrink-0 object-contain"
              />
              <span
                className="h-6 w-px shrink-0 bg-silver-300/35"
                aria-hidden="true"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display text-[13px] font-bold tracking-[0.12em] text-silver-100 uppercase">
                  MURUGAN
                </span>
                <span className="mt-[3px] flex items-center gap-1 font-display text-[9px] font-bold tracking-[0.24em] text-accent uppercase">
                  <span
                    className="h-[1.5px] w-2 bg-accent/85"
                    aria-hidden="true"
                  />
                  <span>AGENCIES</span>
                  <span
                    className="h-[1.5px] w-2 bg-accent/85"
                    aria-hidden="true"
                  />
                </span>
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center lg:flex lg:gap-5 xl:gap-8"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive =
                item.href !== "/#home" &&
                !item.href.startsWith("/#") &&
                pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "group relative py-1 text-xs font-medium tracking-[0.14em] uppercase transition-colors",
                    isActive
                      ? "text-accent"
                      : "text-silver-200 hover:text-silver-100"
                  )}
                >
                  <span>{item.label}</span>
                  <span
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-300",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center lg:flex">
            <ShinyButton
              href="/#contact"
              size="sm"
              tone="orange"
              onClick={(e) => handleNavClick(e, "/#contact")}
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </ShinyButton>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#343A40] bg-[#1C2023] text-white transition-colors hover:border-[#FF6B26] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#343A40] bg-[#151719]/98 lg:hidden"
          >
            <Container className="py-6">
              <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-steel-border">
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="flex min-h-12 items-center justify-between text-sm font-medium tracking-[0.14em] text-silver-200 uppercase transition-colors hover:text-accent"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-silver-400" />
                  </Link>
                ))}
              </nav>

              <div className="mt-5 pt-2">
                <ShinyButton
                  href="/#contact"
                  size="md"
                  tone="orange"
                  className="w-full"
                  onClick={(e) => handleNavClick(e, "/#contact")}
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </ShinyButton>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
