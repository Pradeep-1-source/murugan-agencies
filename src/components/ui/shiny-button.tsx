"use client";

import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ShinySize = "sm" | "md" | "lg";
type ShinyTone = "charcoal" | "orange";

interface BaseShinyProps {
  children: ReactNode;
  size?: ShinySize;
  tone?: ShinyTone;
  className?: string;
}

type LinkShinyProps = BaseShinyProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
    onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
    type?: never;
    disabled?: never;
  };

type ButtonShinyProps = BaseShinyProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: never;
  };

export type ShinyButtonProps = LinkShinyProps | ButtonShinyProps;

const sizeClasses: Record<ShinySize, string> = {
  sm: "px-4 py-2.5 text-[11px]",
  md: "px-6 py-3 text-xs",
  lg: "px-7 py-3.5 text-xs",
};

/**
 * Animated metallic-border button tailored to the Murugan Agencies palette:
 * dark charcoal core, industrial orange & metallic silver shine, white label.
 */
export function ShinyButton({
  children,
  size = "md",
  tone = "charcoal",
  className,
  ...props
}: ShinyButtonProps) {
  const classes = cn(
    "shiny-cta inline-flex items-center justify-center gap-2.5 font-mono font-semibold tracking-[0.14em] uppercase whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E66A2C] disabled:pointer-events-none disabled:opacity-55",
    tone === "orange" && "shiny-cta--accent",
    sizeClasses[size],
    className
  );

  if ("href" in props && typeof props.href === "string") {
    const { href, onClick, ...anchorRest } = props;
    return (
      <Link href={href} onClick={onClick} className={classes} {...anchorRest}>
        <span className="inline-flex items-center gap-2.5">{children}</span>
      </Link>
    );
  }

  const { type = "button", ...buttonRest } = props as ButtonShinyProps;
  return (
    <button type={type} className={classes} {...buttonRest}>
      <span className="inline-flex items-center gap-2.5">{children}</span>
    </button>
  );
}
