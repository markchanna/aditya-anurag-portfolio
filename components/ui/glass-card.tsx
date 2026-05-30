"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Props = React.HTMLAttributes<HTMLDivElement> & {
  glow?: boolean;
};

export function GlassCard({ className, glow, children, ...rest }: Props) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-500 sm:rounded-3xl sm:p-8",
        "hover:-translate-y-1 hover:border-white/25",
        glow && "hover:shadow-[0_30px_80px_-30px_rgba(200,166,107,0.45)]",
        className
      )}
      {...rest}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), rgba(200,166,107,0.12), transparent 40%)",
        }}
      />
      {children}
    </div>
  );
}
