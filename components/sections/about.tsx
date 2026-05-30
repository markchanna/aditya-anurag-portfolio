"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FadeUp } from "@/components/animations/fade-up";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { SITE } from "@/constants/content";

const aboutStats = [
  { value: "4", label: "Industries shaped" },
  { value: "5", label: "Years of operating depth" },
  { value: "3", label: "Countries lived in", note: "UK · UAE · India" },
];

export function About() {
  return (
    <section id="about" className="relative bg-ink py-16 sm:py-28 lg:py-36">
      <div className="container">
        <FadeUp className="relative overflow-hidden rounded-[1.75rem] bg-bone p-6 text-ink-900 sm:rounded-[2.5rem] sm:p-12 lg:p-16">
          {/* Subtle inner glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(200,166,107,0.25),transparent)]"
          />

          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink">
                <motion.div
                  initial={{ scale: 1.18 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/about.png"
                    alt={`${SITE.name} — portrait`}
                    fill
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
                {/* Subtle bottom shade for caption legibility */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.35em] text-white/55">
                      Portrait · 2026
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold text-white">
                      {SITE.short}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/20 bg-ink/40 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-white/70 backdrop-blur">
                    Dubai
                  </span>
                </div>
                <motion.div
                  aria-hidden
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 bg-grain opacity-[0.08] mix-blend-overlay"
                />
              </div>
            </motion.div>

            {/* Content */}
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.3em] text-ink-900/50">
                About
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.05] tracking-tight text-ink-900 sm:mt-4 sm:text-display-sm">
                A future business leader,
                <br />
                built across continents
                <br />
                and disciplines.
              </h2>

              <div className="mt-7 max-w-xl space-y-4 text-pretty text-[15px] leading-[1.7] text-ink-900/75">
                <FadeUp delay={0.1}>
                  <p>
                    Currently pursuing my <span className="font-semibold text-ink-900">MBA at Hult, Dubai</span> — sharpening a career built across aerospace, operations, supply chain, product strategy and real estate investment.
                  </p>
                </FadeUp>
                <FadeUp delay={0.2}>
                  <p>
                    From <span className="font-semibold text-ink-900">Accenture</span> and <span className="font-semibold text-ink-900">Tata Boeing</span> to <span className="font-semibold text-ink-900">Big Education</span> and <span className="font-semibold text-ink-900">Moti Properties</span>, I pair analytical rigor with operational excellence to ship outcomes the P&amp;L can feel.
                  </p>
                </FadeUp>
                <FadeUp delay={0.3}>
                  <p className="text-base font-medium text-ink-900">
                    The goal — build and scale products, businesses and investments that compound.
                  </p>
                </FadeUp>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-ink-900/15 pt-8">
                {aboutStats.map((s) => (
                  <div key={s.label}>
                    <AnimatedCounter
                      value={s.value}
                      className="font-display text-3xl font-semibold text-ink-900 sm:text-4xl"
                    />
                    <p className="mt-1 text-xs uppercase tracking-[0.22em] text-ink-900/50">
                      {s.label}
                    </p>
                    {s.note && (
                      <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-600">
                        {s.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
