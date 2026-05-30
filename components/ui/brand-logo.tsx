"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  /** Local logo path (e.g. /logos/accenture.png). Tried first. */
  src?: string;
  /** Clearbit fallback domain (e.g. accenture.com). Tried if src fails or isn't given. */
  domain?: string;
  className?: string;
  /** Light tile for dark sections */
  invert?: boolean;
  size?: number;
};

/**
 * Brand logo with a graceful fallback chain:
 *   1) local `src` (highest fidelity, ships with the site)
 *   2) Clearbit API by `domain`
 *   3) display-type monogram tile
 */
export function BrandLogo({
  name,
  src,
  domain,
  className,
  invert,
  size = 56,
}: Props) {
  const [stage, setStage] = useState<"local" | "clearbit" | "monogram">(
    src ? "local" : domain ? "clearbit" : "monogram"
  );

  const monogram = name
    .replace(/&/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  const handleError = () => {
    if (stage === "local" && domain) setStage("clearbit");
    else setStage("monogram");
  };

  return (
    <div
      style={{ width: size, height: size }}
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-xl",
        invert ? "bg-white" : "bg-ink-700/80 border border-white/10",
        className
      )}
      aria-label={`${name} logo`}
    >
      {stage === "local" && src ? (
        <Image
          src={src}
          alt={`${name} logo`}
          fill
          sizes={`${size}px`}
          className="object-contain p-1.5"
          onError={handleError}
        />
      ) : stage === "clearbit" && domain ? (
        <Image
          src={`https://logo.clearbit.com/${domain}`}
          alt={`${name} logo`}
          fill
          sizes={`${size}px`}
          className="object-contain p-1.5"
          onError={handleError}
          unoptimized
        />
      ) : (
        <span
          className={cn(
            "font-display font-bold tracking-tightest",
            invert ? "text-ink-900" : "text-white"
          )}
          style={{ fontSize: Math.max(11, size * 0.32) }}
        >
          {monogram}
        </span>
      )}
    </div>
  );
}
