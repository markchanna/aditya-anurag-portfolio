"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { NAV, SITE } from "@/constants/content";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        className={cn(
          "flex w-full max-w-6xl items-center justify-between gap-6 rounded-full border px-4 py-2 transition-all duration-500 sm:px-6",
          scrolled
            ? "border-white/10 bg-ink/70 py-1.5 backdrop-blur-xl"
            : "border-white/5 bg-white/[0.02] backdrop-blur-md"
        )}
      >
        <a
          href="#top"
          className="flex items-center gap-2 pl-1 text-sm font-semibold tracking-tight text-white"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gold text-ink text-[11px] font-bold">
            {SITE.initials.charAt(0)}
          </span>
          <span className="hidden sm:inline">{SITE.short}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="relative rounded-full px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-white/70 transition-colors duration-300 hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <MagneticButton
          href="#contact"
          variant="primary"
          className="px-3 py-1.5 text-[11px] sm:px-5 sm:py-2 sm:text-xs"
          strength={0.25}
        >
          <span className="hidden sm:inline">Let&apos;s Connect</span>
          <span className="sm:hidden">Connect</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.25} />
        </MagneticButton>
      </nav>
    </motion.header>
  );
}
