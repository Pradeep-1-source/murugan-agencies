"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type MagneticVariant = "primary" | "secondary" | "ghost";
type MagneticSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: MagneticVariant;
  size?: MagneticSize;
  showArrow?: boolean;
  className?: string;
}

interface LinkMagneticProps extends BaseProps {
  href: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  type?: never;
  disabled?: never;
}

interface ButtonMagneticProps extends BaseProps {
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

type MagneticButtonProps = LinkMagneticProps | ButtonMagneticProps;

const variantStyles: Record<MagneticVariant, string> = {
  primary:
    "bg-accent text-graphite-950 font-semibold hover:bg-accent-hover",
  secondary:
    "border border-steel-border-strong bg-transparent text-silver-100 hover:border-silver-200 hover:bg-graphite-900",
  ghost:
    "text-silver-200 hover:text-silver-100",
};

const sizeStyles: Record<MagneticSize, string> = {
  sm: "h-9 px-4 text-[11px] tracking-[0.12em]",
  md: "h-11 px-6 text-xs tracking-[0.12em]",
  lg: "h-13 px-7 text-xs tracking-[0.14em]",
};

/**
 * 21st.dev-inspired magnetic spring button with subtle cursor attraction
 * and directional arrow glide. Falls back gracefully under reduced motion.
 */
export function MagneticButton({
  children,
  variant = "primary",
  size = "md",
  showArrow = true,
  className,
  href,
  onClick,
  ...rest
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.25 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.25 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    rawX.set(Math.max(-8, Math.min(8, dx)));
    rawY.set(Math.max(-6, Math.min(6, dy)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const sharedClasses = cn(
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-[2px] uppercase transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative">{children}</span>
      {showArrow && (
        <ArrowUpRight className="relative h-3.5 w-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  return (
    <motion.div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      className={cn(
        "inline-flex",
        className?.includes("w-full") && "w-full"
      )}
    >
      {href ? (
        <Link
          href={href}
          onClick={onClick as ((e: MouseEvent<HTMLAnchorElement>) => void) | undefined}
          className={sharedClasses}
        >
          {innerContent}
        </Link>
      ) : (
        <button
          onClick={onClick as (() => void) | undefined}
          className={sharedClasses}
          {...(rest as Omit<ButtonMagneticProps, keyof BaseProps | "href" | "onClick">)}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
