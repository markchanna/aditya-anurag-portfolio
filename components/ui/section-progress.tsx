"use client";

import { useEffect, useState } from "react";
import { NAV } from "@/constants/content";
import { cn } from "@/lib/utils";

export function SectionProgress() {
  const [active, setActive] = useState<string>(NAV[0]?.href ?? "");

  useEffect(() => {
    const sections = NAV.map((n) => document.querySelector(n.href)).filter(
      (el): el is Element => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive("#" + entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
      <ul className="space-y-3">
        {NAV.map((n) => {
          const isActive = active === n.href;
          return (
            <li key={n.href} className="pointer-events-auto">
              <a
                href={n.href}
                aria-label={n.label}
                className="group flex items-center gap-3"
              >
                <span className="text-[10px] uppercase tracking-[0.25em] text-white/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {n.label}
                </span>
                <span
                  className={cn(
                    "block h-[1px] transition-all duration-500",
                    isActive ? "w-10 bg-gold" : "w-5 bg-white/30 group-hover:bg-white/60"
                  )}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
