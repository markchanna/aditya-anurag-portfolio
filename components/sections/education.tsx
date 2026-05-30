"use client";

import { motion } from "framer-motion";
import { FadeUp } from "@/components/animations/fade-up";
import { EDUCATION } from "@/constants/content";
import { BrandLogo } from "@/components/ui/brand-logo";
import { cn } from "@/lib/utils";

const layout = [
  "lg:col-span-7 lg:row-span-2",
  "lg:col-span-5",
  "lg:col-span-5",
];

export function Education() {
  return (
    <section id="education" className="relative bg-ink py-16 sm:py-28 lg:py-36">
      <div className="container">
        <FadeUp>
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">
            Education
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-display-sm">
            Trained globally.
            <br />
            Applied locally.
          </h2>
        </FadeUp>

        <div className="mt-10 grid gap-4 sm:mt-16 sm:gap-5 lg:grid-cols-12 lg:grid-rows-2">
          {EDUCATION.map((e, i) => (
            <motion.article
              key={e.school}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.1,
              }}
              whileHover={{ y: -4 }}
              className={cn(
                "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:border-gold/40 sm:rounded-[2rem] sm:p-8",
                layout[i] ?? "lg:col-span-6"
              )}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(200,166,107,0.18),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              />
              <div>
                <BrandLogo
                  name={e.school}
                  src={e.logo}
                  domain={e.domain}
                  size={i === 0 ? 72 : 56}
                  invert
                  className="mb-6"
                />
                <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
                  {e.degree}
                </p>
                <h3
                  className={cn(
                    "mt-3 font-display font-semibold text-white",
                    i === 0 ? "text-2xl sm:text-display-xs" : "text-xl sm:text-3xl"
                  )}
                >
                  {e.school}
                </h3>
                {e.emphasis && (
                  <p className="mt-3 text-sm text-white/70">{e.emphasis}</p>
                )}
                {e.detail && (
                  <p className="mt-3 max-w-md text-sm text-white/55">{e.detail}</p>
                )}
              </div>
              <p className="mt-8 text-xs uppercase tracking-[0.22em] text-white/40">
                {e.period}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
