"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FadeUp } from "@/components/animations/fade-up";
import { CASE_STUDIES } from "@/constants/content";

export function FeaturedWork() {
  return (
    <section id="work" className="relative bg-ink py-16 sm:py-28 lg:py-36">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-4 sm:gap-6 sm:flex-row sm:items-end">
          <FadeUp>
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">
              Featured Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-display-sm">
              Case studies in
              <br />
              strategy, capital and ops.
            </h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="max-w-md text-sm text-white/60 sm:text-base">
              A selected set of engagements distilled into the challenge, approach
              and measurable impact.
            </p>
          </FadeUp>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-16 sm:gap-6 lg:grid-cols-2">
          {CASE_STUDIES.map((cs, i) => (
            <motion.article
              key={cs.slug}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
                delay: (i % 2) * 0.1,
              }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] sm:rounded-[2rem]"
            >
              <Link
                href={`/work/${cs.slug}`}
                aria-label={`Read case study: ${cs.title}`}
                className="absolute inset-0 z-20"
                data-cursor="hover"
              />
              {/* Visual band — real photography */}
              <div className="relative aspect-[16/9] overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={cs.image}
                    alt={cs.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
                {/* Grading + grain */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/10" />
                <div className="absolute inset-0 bg-grain opacity-[0.06] mix-blend-overlay" />
                <div className="absolute inset-0 flex items-end justify-between p-6">
                  <span className="rounded-full border border-white/25 bg-ink/50 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-white/90 backdrop-blur">
                    {cs.category}
                  </span>
                  <span className="rounded-full border border-white/15 bg-ink/40 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-white/75 backdrop-blur">
                    {cs.year}
                  </span>
                </div>
              </div>

              <div className="relative p-5 sm:p-8">
                <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                  {cs.client}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white sm:text-3xl">
                  {cs.title}
                </h3>

                <div className="mt-4 grid gap-3 text-sm text-white/70 sm:mt-5 sm:gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                      Challenge
                    </p>
                    <p className="mt-1">{cs.challenge}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                      Approach
                    </p>
                    <p className="mt-1">{cs.approach}</p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {cs.impact.map((im) => (
                    <li
                      key={im}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-white/80"
                    >
                      {im}
                    </li>
                  ))}
                </ul>

                <div className="relative z-10 mt-7 flex items-center gap-2 text-sm text-white/80 transition-colors group-hover:text-gold">
                  <span>Read engagement</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
