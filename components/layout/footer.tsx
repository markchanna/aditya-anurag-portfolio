"use client";

import { motion } from "framer-motion";
import { Linkedin, Mail, Phone, ArrowUpRight } from "lucide-react";
import { SITE } from "@/constants/content";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const links = [
  { label: "LinkedIn", href: SITE.linkedin, Icon: Linkedin, external: true },
  { label: "Email", href: `mailto:${SITE.email}`, Icon: Mail, external: false },
  { label: "WhatsApp", href: SITE.whatsapp, Icon: WhatsAppIcon, external: true },
  { label: "Phone", href: `tel:${SITE.phone.replace(/\s/g, "")}`, Icon: Phone, external: false },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink py-12 sm:py-20">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-white/40">
              Currently in Dubai
            </p>
            <p className="mt-4 max-w-md text-white/70">
              Open to product, strategy and investment conversations with operators,
              founders and funds shaping the next decade.
            </p>
            <div className="mt-8 space-y-3">
              {links.map(({ label, href, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-3 text-white/80 transition-colors hover:text-gold"
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm">{label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="lg:col-span-7"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-white/40">
              Sections
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-white/70">
              <a href="#about" className="hover:text-white">About</a>
              <a href="#impact" className="hover:text-white">Impact</a>
              <a href="#experience" className="hover:text-white">Experience</a>
              <a href="#skills" className="hover:text-white">Skills</a>
              <a href="#work" className="hover:text-white">Work</a>
              <a href="#education" className="hover:text-white">Education</a>
              <a href="#contact" className="hover:text-white">Contact</a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="mt-20"
        >
          <h2 className="select-none text-[clamp(3.5rem,16vw,14rem)] font-extrabold leading-[0.85] tracking-tightest text-white/95">
            Aditya.
          </h2>
          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.22em] text-white/40 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} {SITE.name}</span>
            <span>Designed and engineered in Dubai</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
