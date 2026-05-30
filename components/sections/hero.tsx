"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SITE } from "@/constants/content";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 20 });
  const smy = useSpring(my, { stiffness: 60, damping: 20 });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.5]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const bgScroll = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      mx.set((e.clientX / w - 0.5) * 24);
      my.set((e.clientY / h - 0.5) * 24);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate flex min-h-screen items-start overflow-hidden bg-ink px-3 pb-6 pt-20 sm:px-5 sm:pb-10 sm:pt-28"
    >
      {/* Outer card */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative mx-auto flex h-[88vh] min-h-[600px] w-full max-w-[1480px] flex-col overflow-hidden rounded-[1.75rem] border border-white/10 sm:min-h-[640px] sm:rounded-[2.25rem] sm:h-[calc(100vh-7.5rem)]"
      >
        {/* Portrait background with zoom-out reveal */}
        <motion.div
          initial={{ scale: 1.6, opacity: 0, filter: "blur(20px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="absolute inset-0 -z-20"
        >
          <motion.div
            style={{ scale: bgScroll, x: smx, y: smy }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src="/hero.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: "center top" }}
            />
          </motion.div>
          {/* Cinematic grading
              — Mobile: heavy at top + bottom so the face stays visible in the middle.
              — Desktop: side-graded so left text reads + right portrait stays open. */}
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/15 to-ink sm:hidden" />
          <div className="absolute inset-0 hidden sm:block sm:bg-gradient-to-r sm:from-ink/85 sm:via-ink/40 sm:to-transparent" />
          <div className="absolute inset-0 hidden sm:block sm:bg-gradient-to-t sm:from-ink/95 sm:via-ink/30 sm:to-ink/10" />
          <div className="absolute inset-0 bg-grain opacity-[0.05] mix-blend-overlay" />
        </motion.div>

        {/* Subtle glow blobs on top of portrait */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-32 left-1/4 h-[40vw] w-[40vw] rounded-full bg-[radial-gradient(closest-side,rgba(120,90,220,0.22),transparent_70%)] blur-3xl"
          />
          <motion.div
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-20 -right-10 h-[35vw] w-[35vw] rounded-full bg-[radial-gradient(closest-side,rgba(200,166,107,0.22),transparent_70%)] blur-3xl"
          />
        </div>

        {/* ────────── TOP ROW: Eyebrow left, Studio label right ────────── */}
        <div className="relative z-10 flex items-start justify-between gap-3 p-5 sm:p-8 lg:p-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 1.3 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/40 px-3 py-1 backdrop-blur-xl sm:px-4 sm:py-1.5"
          >
            <span className="relative grid h-2 w-2 place-items-center">
              <span className="absolute inset-0 animate-ping rounded-full bg-gold/70" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-gold" />
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-white/75 sm:text-[11px]">
              <span className="sm:hidden">MBA · Class of 2026</span>
              <span className="hidden sm:inline">MBA · Hult Dubai · Class of 2026</span>
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 1.4 }}
            className="text-right"
          >
            <p className="font-display text-xl font-semibold text-white sm:text-3xl lg:text-4xl">
              Portfolio
            </p>
            <p className="mt-1 hidden text-[10px] uppercase tracking-[0.22em] text-white/65 sm:block sm:text-[11px]">
              Product · Investment · Operations
            </p>
          </motion.div>
        </div>

        {/* ────────── MAIN: Big name + ® mark ────────── */}
        <div className="relative z-10 flex flex-1 flex-col justify-end px-5 sm:justify-between sm:px-8 lg:px-10">
          <div className="mt-auto sm:mt-6 lg:mt-8">
            <h1 className="flex flex-wrap items-start font-display font-extrabold leading-[0.92] tracking-tightest text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.7)]">
              <motion.span
                initial={{ y: 80, opacity: 0, filter: "blur(12px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 1.6 }}
                className="text-[clamp(2.5rem,9vw,7.5rem)]"
              >
                Aditya
              </motion.span>
              <motion.span
                initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 2.2 }}
                className="ml-2 mt-2 text-[clamp(1rem,2.4vw,2rem)] font-medium text-white/85 sm:ml-3"
              >
                ®
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 2.1 }}
              className="mt-2 max-w-xl font-display text-base font-semibold leading-snug tracking-tight text-white sm:mt-4 sm:text-3xl lg:text-4xl"
            >
              Building Products,
              <br />
              Investments &amp; Operations
              <br className="hidden sm:block" /> That Scale.
            </motion.p>
          </div>

          {/* ────────── BOTTOM ROW: Description + CTAs left, Profile card right ────────── */}
          <div className="grid items-end gap-4 pb-4 pt-5 sm:gap-6 sm:pb-8 sm:pt-10 lg:grid-cols-12 lg:gap-8 lg:pb-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 2.3 }}
              className="lg:col-span-7 xl:col-span-8"
            >
              {/* Description hidden on mobile to keep face visible; shown desktop+ */}
              <p className="hidden max-w-xl text-sm leading-relaxed text-white/80 sm:block sm:text-base">
                A future product strategist and business leader operating at the
                intersection of product, investment and operations. Trained across
                aerospace, consulting, EdTech and Dubai real estate.
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3">
                <MagneticButton href="#experience" variant="primary" className="px-4 py-2.5 text-[11px] sm:px-7 sm:py-4 sm:text-sm">
                  View Experience
                  <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4" strokeWidth={2.25} />
                </MagneticButton>
                <MagneticButton href="#contact" variant="secondary" className="px-4 py-2.5 text-[11px] sm:px-7 sm:py-4 sm:text-sm">
                  Let&apos;s Connect
                </MagneticButton>
              </div>
            </motion.div>

            {/* Profile chip — Kenzo-style. Hidden on mobile to let the portrait dominate. */}
            <motion.aside
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 2.45 }}
              className="hidden sm:block lg:col-span-5 lg:justify-self-end xl:col-span-4"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="flex w-full max-w-md items-center gap-3 rounded-2xl bg-bone p-2.5 pr-4 text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] sm:gap-5 sm:rounded-[1.25rem] sm:p-3 sm:pr-5"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-ink-900 sm:h-20 sm:w-20 sm:rounded-2xl">
                  <Image
                    src="/about.png"
                    alt={`${SITE.name} portrait`}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <p className="font-display text-base font-semibold sm:text-xl">
                    Product Strategist
                  </p>
                  <p className="text-[11px] text-ink-900/60 sm:text-sm">
                    MBA · Hult Dubai
                  </p>
                  <a
                    href="#contact"
                    data-cursor="hover"
                    className="mt-1.5 inline-flex w-fit items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 text-[10px] font-medium text-white transition-colors hover:bg-ink-700 sm:mt-2 sm:px-3 sm:py-1.5 sm:text-[11px]"
                  >
                    Let&apos;s talk
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </motion.div>
            </motion.aside>
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.9, duration: 1 }}
        className="absolute bottom-3 right-6 z-20 text-white/45 hover:text-white sm:right-10"
        aria-label="Scroll to About"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
          <ArrowDown className="h-3 w-3" />
        </motion.div>
      </motion.a>

    </section>
  );
}
