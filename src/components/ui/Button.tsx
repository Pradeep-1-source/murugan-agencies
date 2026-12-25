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
    "bg-[#FF6B26] text-white font-semibold hover:bg-[#e85a17] shadow-[0_0_24px_rgba(255,107,38,0.24)]",
  outline:
    "border border-[#343A40] bg-[#1C2023] text-white hover:border-[#FF6B26]/70 hover:bg-[#23282C]",
  ghost:
    "text-[#B8BEC4] hover:text-white hover:bg-[#1C2023]",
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
