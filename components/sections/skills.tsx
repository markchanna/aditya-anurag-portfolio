"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp } from "@/components/animations/fade-up";
import { SKILL_CATEGORIES } from "@/constants/content";
import { cn } from "@/lib/utils";

const ROTATE_MS = 5000;

/**
 * Editorial Skills Matrix.
 * Left rail: numbered categories with a moving gold indicator.
 * Right pane: a luxurious "spec sheet" — each skill is a row with name,
 * description and a thin animated proficiency bar. Hovering a row lifts it
 * with a gold underline. No diagrams — just confident, scannable typography.
 */
export function Skills() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const current = SKILL_CATEGORIES[activeIdx] ?? SKILL_CATEGORIES[0];

  // Auto-rotate every 5s, pause when user hovers the matrix or the section is
  // off-screen. Respects prefers-reduced-motion.
  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % SKILL_CATEGORIES.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  // Pause when the matrix scrolls off-screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setPaused((p) => (entry?.isIntersecting ? p : true)),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" className="relative bg-ink py-16 sm:py-28 lg:py-36">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <FadeUp>
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">
              Skills Matrix
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-display-sm">
              The toolkit, on the table.
            </h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="max-w-md text-white/60">
              A focused capability set spanning product, strategy and
              operations — what I bring on day one of any engagement.
            </p>
          </FadeUp>
        </div>

        <div
          ref={rootRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent sm:mt-16 sm:rounded-[2rem]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* ── Left rail: categories ── */}
            <aside className="relative lg:col-span-4 lg:border-r lg:border-white/10">
              <div className="p-6 sm:p-8">
                <p className="text-[10px] uppercase tracking-[0.28em] text-white/35">
                  Categories
                </p>

                <ul className="mt-6 space-y-1">
                  {SKILL_CATEGORIES.map((c, i) => {
                    const active = i === activeIdx;
                    return (
                      <li key={c.name}>
                        <button
                          onClick={() => setActiveIdx(i)}
                          data-cursor="hover"
                          className={cn(
                            "group relative flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left transition-all duration-500",
                            active
                              ? "bg-gold/10"
                              : "hover:bg-white/[0.04]"
                          )}
                        >
                          {/* Active indicator */}
                          <AnimatePresence>
                            {active && (
                              <motion.span
                                layoutId="skill-rail"
                                className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-gold"
                                transition={{
                                  duration: 0.6,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                              />
                            )}
                          </AnimatePresence>

                          <span
                            className={cn(
                              "font-display text-2xl font-extrabold tracking-tightest transition-colors duration-500 sm:text-3xl",
                              active ? "text-gold" : "text-white/15 group-hover:text-white/40"
                            )}
                          >
                            0{i + 1}
                          </span>
                          <span className="flex-1">
                            <span
                              className={cn(
                                "block font-display text-lg font-semibold transition-colors duration-500 sm:text-xl",
                                active ? "text-white" : "text-white/70 group-hover:text-white"
                              )}
                            >
                              {c.name}
                            </span>
                            <span className="mt-0.5 block text-[11px] uppercase tracking-[0.22em] text-white/40">
                              {c.skills.length} capabilities
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>

            {/* ── Right pane: skill rows ── */}
            <div className="relative lg:col-span-8">
              {/* Decorative glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(200,166,107,0.18),transparent)] blur-2xl"
              />

              <div className="relative p-6 sm:p-8 lg:p-10">
                {/* Pane header */}
                <div className="flex items-end justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
                      0{activeIdx + 1} · {current.name}
                    </p>
                    <p className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                      {current.name} Capabilities
                    </p>
                  </div>
                  <div className="hidden flex-col items-end gap-2 sm:flex">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">
                      {paused ? "Paused" : "Auto-advancing"}
                    </p>
                    <div className="h-[2px] w-24 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        key={`${activeIdx}-${paused}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: paused ? 0 : 1 }}
                        transition={{
                          duration: paused ? 0 : ROTATE_MS / 1000,
                          ease: "linear",
                        }}
                        style={{ transformOrigin: "0% 50%" }}
                        className="h-full bg-gradient-to-r from-gold via-gold-400 to-gold/40"
                      />
                    </div>
                  </div>
                </div>

                {/* Rows */}
                <AnimatePresence mode="wait">
                  <motion.ul
                    key={current.name}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}
                    variants={{
                      hidden: {},
                      visible: { transition: { staggerChildren: 0.06 } },
                    }}
                    className="mt-2 divide-y divide-white/[0.06]"
                  >
                    {current.skills.map((s, i) => (
                      <motion.li
                        key={s.name}
                        variants={{
                          hidden: { opacity: 0, y: 16 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                          },
                        }}
                        className="group grid grid-cols-12 items-start gap-4 py-5 transition-colors duration-300 hover:bg-white/[0.02]"
                      >
                        {/* Index */}
                        <span className="col-span-1 font-mono text-[10px] uppercase tracking-[0.22em] text-white/30 sm:pt-1">
                          {String(i + 1).padStart(2, "0")}
                        </span>

                        {/* Name */}
                        <div className="col-span-11 sm:col-span-4">
                          <h3 className="font-display text-base font-semibold text-white transition-colors duration-300 group-hover:text-gold sm:text-lg">
                            {s.name}
                          </h3>
                          {/* Gold underline reveal */}
                          <span className="mt-1 block h-px w-0 origin-left bg-gold transition-all duration-500 group-hover:w-12" />
                        </div>

                        {/* Description */}
                        <p className="col-span-12 text-sm leading-relaxed text-white/65 sm:col-span-5 sm:text-[15px]">
                          {s.description}
                        </p>

                        {/* Proficiency bar */}
                        <div className="col-span-12 flex items-center gap-3 sm:col-span-2">
                          <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                            <motion.span
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true, margin: "-15% 0px" }}
                              transition={{
                                duration: 1.2,
                                ease: [0.22, 1, 0.36, 1],
                                delay: 0.2 + i * 0.05,
                              }}
                              className="block h-full origin-left rounded-full bg-gradient-to-r from-gold via-gold-400 to-gold/70"
                            />
                          </div>
                          <span className="text-[10px] uppercase tracking-[0.22em] text-white/40">
                            Pro
                          </span>
                        </div>
                      </motion.li>
                    ))}
                  </motion.ul>
                </AnimatePresence>

                {/* Footer note */}
                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-[11px] uppercase tracking-[0.22em] text-white/40">
                  <span>{current.skills.length} capabilities in this domain</span>
                  <span className="hidden sm:inline">Updated 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
