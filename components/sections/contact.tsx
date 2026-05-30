"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { SplitText } from "@/components/animations/split-text";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { SITE } from "@/constants/content";

const SERVICES = [
  "Product Strategy",
  "Go-To-Market",
  "Investment Advisory",
  "Operations Excellence",
  "Supply Chain",
  "Market Research",
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-ink py-16 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/2 h-[70vw] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(200,166,107,0.18),transparent_65%)] blur-3xl"
        />
        <div className="absolute inset-0 bg-grain opacity-[0.05] mix-blend-overlay" />
      </div>

      <div className="container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* ── Left: copy + CTAs ── */}
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">
              Skillset Consulting · As a Service
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[0.95] tracking-tight text-white sm:mt-6 sm:text-display-md">
              <SplitText
                lines={["Hire a Mind,", "Not Just a Deck."]}
                stagger={0.15}
              />
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              className="mt-6 max-w-xl text-sm leading-relaxed text-white/70 sm:mt-8 sm:text-lg"
            >
              Embedded consulting for founders, operators and investors —
              product, strategy, investment and operations firepower on the
              inside. One brief, one operator, measurable outcomes.
            </motion.p>

            {/* Service chips */}
            <motion.ul
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
              className="mt-8 flex flex-wrap gap-2"
            >
              {SERVICES.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white/80 backdrop-blur"
                >
                  {s}
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <MagneticButton href={`mailto:${SITE.email}`} variant="primary" strength={0.45}>
                <Mail className="h-4 w-4" />
                Brief Me on Your Project
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
              </MagneticButton>
              <MagneticButton
                href={SITE.whatsapp}
                target="_blank"
                variant="secondary"
                className="bg-[#25D366]/10 border-[#25D366]/40 text-white hover:border-[#25D366]"
              >
                <WhatsAppIcon size={16} className="text-[#25D366]" />
                WhatsApp Me
              </MagneticButton>
              <MagneticButton href={SITE.linkedin} target="_blank" variant="secondary">
                Connect on LinkedIn
              </MagneticButton>
            </motion.div>

            {/* Contact details */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
              className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">Email</p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-2 block break-all text-sm text-white/85 hover:text-gold"
                >
                  {SITE.email}
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">Phone</p>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="mt-2 block text-sm text-white/85 hover:text-gold"
                >
                  {SITE.phone}
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">Based in</p>
                <p className="mt-2 text-sm text-white/85">{SITE.location}</p>
              </div>
            </motion.div>
          </div>

          {/* ── Right: portrait card ── */}
          <motion.aside
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative mx-auto w-full max-w-md"
            >
              {/* Frame */}
              <div className="group relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-white/15 bg-ink-900 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.8)]">
                {/* Gold accent ring on hover */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-30 rounded-[2rem] ring-1 ring-inset ring-gold/0 transition-all duration-700 group-hover:ring-gold/40"
                />

                {/* Slow ken-burns on scroll-in */}
                <motion.div
                  initial={{ scale: 1.15 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/contact.png"
                    alt={`${SITE.name} — let's connect`}
                    fill
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </motion.div>

                {/* Cinematic bottom shade */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-2/3 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
                {/* Grain */}
                <div className="pointer-events-none absolute inset-0 z-10 bg-grain opacity-[0.07] mix-blend-overlay" />

                {/* Available badge */}
                <div className="absolute left-5 top-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-ink/50 px-3 py-1.5 backdrop-blur-xl">
                  <span className="relative grid h-2 w-2 place-items-center">
                    <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-white/85">
                    Available for new briefs
                  </span>
                </div>

                {/* Caption block */}
                <div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-7">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
                    Let&apos;s talk
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                    {SITE.name.split(" ").slice(0, 2).join(" ")}
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-white/65">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{SITE.location}</span>
                  </div>

                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-gold"
                  >
                    <WhatsAppIcon size={14} className="text-[#25D366]" />
                    Chat on WhatsApp
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

            </motion.div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
