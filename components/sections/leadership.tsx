"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Rocket,
  Compass,
  Heart,
  Cog,
  Globe2,
  type LucideIcon,
} from "lucide-react";
import { FadeUp } from "@/components/animations/fade-up";
import { PRINCIPLES } from "@/constants/content";

const ICONS: Record<string, LucideIcon> = {
  BarChart3,
  Rocket,
  Compass,
  Heart,
  Cog,
  Globe2,
};

export function Leadership() {
  return (
    <section className="relative bg-ink py-16 sm:py-28 lg:py-36">
      <div className="container">
        <FadeUp>
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">
            Leadership Principles
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-display-sm">
            The operating system
            <br />
            behind the work.
          </h2>
        </FadeUp>

        <div className="mt-10 grid gap-4 sm:mt-16 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((p, i) => {
            const Icon = ICONS[p.icon] ?? Compass;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.08,
                }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/30 sm:rounded-3xl sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/20 to-gold/5 text-gold transition-colors duration-500 group-hover:border-gold/60">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="font-display text-5xl font-extrabold tracking-tightest text-white/10 transition-colors duration-500 group-hover:text-gold/40">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  {p.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
