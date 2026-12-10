"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

interface ActionButtonProps extends BaseProps {
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

type ButtonProps = LinkButtonProps | ActionButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-graphite-950 font-semibold hover:bg-accent-hover shadow-[0_0_24px_rgba(232,93,36,0.2)]",
  outline:
    "border border-steel-border-strong bg-graphite-900/60 text-silver-100 hover:border-silver-300/60 hover:bg-graphite-800",
  ghost:
    "text-silver-300 hover:text-silver-100 hover:bg-graphite-800/60",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs tracking-[0.06em]",
  md: "h-11 px-5 text-sm tracking-[0.04em]",
  lg: "h-12 px-7 text-sm tracking-[0.05em]",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  href,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-sm font-medium uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if (href) {
    return (
      <motion.div whileTap={{ scale: 0.98 }} className={cn("inline-flex", className?.includes("w-full") && "w-full")}>
        <Link href={href} onClick={onClick} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={classes}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
