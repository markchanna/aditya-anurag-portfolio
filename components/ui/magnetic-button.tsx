"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/use-magnetic";

type Variant = "primary" | "secondary" | "ghost";

type Props = {
  href?: string;
  variant?: Variant;
  children: React.ReactNode;
  strength?: number;
  className?: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler;
  ariaLabel?: string;
};

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-gold text-ink hover:bg-gold-400 shadow-[0_10px_40px_-10px_rgba(200,166,107,0.6)]",
  secondary:
    "bg-white/[0.04] text-white border border-white/15 hover:border-white/40 backdrop-blur",
  ghost: "text-white hover:text-gold",
};

export function MagneticButton({
  href,
  variant = "primary",
  className,
  strength = 0.35,
  children,
  target,
  rel,
  onClick,
  ariaLabel,
}: Props) {
  const { ref, x, y, onMouseMove, onMouseLeave } = useMagnetic(strength);

  const inner = (
    <motion.span
      style={{ x, y }}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-medium tracking-wide transition-colors duration-300",
        variantStyles[variant],
        className
      )}
      data-cursor="hover"
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <motion.a
        ref={ref as unknown as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onClick={onClick}
        aria-label={ariaLabel}
        className="inline-block"
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      ref={ref as unknown as React.RefObject<HTMLButtonElement>}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      aria-label={ariaLabel}
      className="inline-block"
    >
      {inner}
    </motion.button>
  );
}
