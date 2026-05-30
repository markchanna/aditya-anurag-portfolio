"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeUp } from "@/components/animations/fade-up";
import { EXPERIENCES } from "@/constants/content";
import { BrandLogo } from "@/components/ui/brand-logo";

export function Experience() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 30%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative bg-ink py-16 sm:py-28 lg:py-36">
      <div className="container">
        <FadeUp>
          <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">
            Experience
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-display-sm">
            A career engineered
            <br />
            across disciplines.
          </h2>
        </FadeUp>

        <div ref={ref} className="relative mt-12 sm:mt-20">
          {/* Vertical luxury rail */}
          <div className="absolute left-4 top-0 bottom-0 w-[1px] bg-white/10 sm:left-1/2" />
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute left-4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-gold via-gold/60 to-transparent sm:left-1/2"
          />

          <ul className="space-y-10 sm:space-y-24">
            {EXPERIENCES.map((exp, i) => {
              const right = i % 2 === 1;
              return (
                <li
                  key={exp.company}
                  className="relative grid items-start gap-6 pl-12 sm:grid-cols-2 sm:gap-12 sm:pl-0"
                >
                  {/* Dot */}
                  <div
                    aria-hidden
                    className="absolute left-4 top-3 -translate-x-1/2 sm:left-1/2"
                  >
                    <span className="relative grid h-3 w-3 place-items-center">
                      <span className="absolute inset-0 animate-pulse-dot rounded-full bg-gold/50" />
                      <span className="relative h-2 w-2 rounded-full bg-gold" />
                    </span>
                  </div>

                  {/* Period side */}
                  <div className={right ? "sm:order-2 sm:pl-16" : "sm:pr-16 sm:text-right"}>
                    <FadeUp>
                      <p className="font-display text-2xl font-semibold text-white/95">
                        {exp.period}
                      </p>
                      {exp.location && (
                        <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/40">
                          {exp.location}
                        </p>
                      )}
                    </FadeUp>
                  </div>

                  {/* Card side */}
                  <div className={right ? "sm:order-1 sm:pr-16 sm:text-right" : "sm:pl-16"}>
                    <motion.div
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-15% 0px" }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ scale: 1.02 }}
                      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-500 hover:border-gold/40 hover:shadow-[0_30px_80px_-30px_rgba(200,166,107,0.4)] sm:rounded-3xl sm:p-7"
                    >
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        style={{
                          background:
                            "radial-gradient(400px circle at 50% 0%, rgba(200,166,107,0.12), transparent 70%)",
                        }}
                      />
                      {/* Company photo strip */}
                      <div className={`relative -mx-5 -mt-5 mb-5 aspect-[16/8] overflow-hidden rounded-t-2xl sm:-mx-7 sm:-mt-7 sm:mb-6 sm:aspect-[16/7] sm:rounded-t-3xl`}>
                        <Image
                          src={exp.image}
                          alt={exp.imageAlt}
                          fill
                          sizes="(min-width: 1024px) 40vw, 90vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
                        <div className={`absolute bottom-3 ${right ? "right-4" : "left-4"} flex items-center gap-3`}>
                          <BrandLogo
                            name={exp.company}
                            src={exp.logo}
                            domain={exp.domain}
                            size={48}
                            invert
                          />
                        </div>
                      </div>

                      <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
                        {exp.role}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                        {exp.company}
                      </h3>

                      <div className={`mt-4 flex flex-wrap gap-2 ${right ? "sm:justify-end" : ""}`}>
                        {exp.focus.map((f) => (
                          <span
                            key={f}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-white/65"
                          >
                            {f}
                          </span>
                        ))}
                      </div>

                      <ul className={`mt-5 space-y-2 text-sm text-white/70 ${right ? "sm:text-right" : ""}`}>
                        {exp.achievements.map((a) => (
                          <li key={a} className="leading-relaxed">
                            <span className="text-gold">/ </span>
                            {a}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
