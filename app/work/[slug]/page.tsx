import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, MapPin, Briefcase, Mail } from "lucide-react";
import { CASE_STUDIES, SITE } from "@/constants/content";
import { FadeUp } from "@/components/animations/fade-up";
import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { MagneticButton } from "@/components/ui/magnetic-button";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) return { title: "Case Study Not Found" };
  return {
    title: `${cs.title} — ${cs.client}`,
    description: cs.overview,
    openGraph: {
      title: `${cs.title} — ${cs.client}`,
      description: cs.overview,
      images: [{ url: cs.image, alt: cs.imageAlt }],
    },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) notFound();

  const idx = CASE_STUDIES.findIndex((c) => c.slug === slug);
  const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];

  return (
    <article className="relative bg-ink">
      {/* ── HERO ── */}
      <section className="relative isolate flex min-h-[88vh] items-end overflow-hidden bg-ink px-3 pb-12 pt-28 sm:px-5 sm:pt-32">
        <div className="relative mx-auto h-full w-full max-w-[1480px] overflow-hidden rounded-[2rem] border border-white/10 sm:rounded-[2.25rem]">
          {/* Background image */}
          <div className="absolute inset-0 -z-10">
            <Image
              src={cs.image}
              alt={cs.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <div className="absolute inset-0 bg-grain opacity-[0.05] mix-blend-overlay" />
          </div>

          <div className="relative z-10 flex h-full min-h-[680px] flex-col justify-between p-7 sm:p-10 lg:p-14">
            {/* Top row */}
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/#work"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/40 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/75 backdrop-blur transition-colors hover:border-white/40 hover:text-white"
                data-cursor="hover"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Work
              </Link>
              <span className="rounded-full border border-white/15 bg-ink/40 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/85 backdrop-blur">
                {cs.category} · {cs.year}
              </span>
            </div>

            {/* Title */}
            <div className="mt-auto">
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
                {cs.client}
              </p>
              <h1 className="mt-4 max-w-4xl font-display text-display-md font-extrabold leading-[0.95] tracking-tightest text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
                {cs.title}
              </h1>

              {/* Meta strip */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-xs text-white/75">
                <span className="inline-flex items-center gap-2">
                  <Briefcase className="h-3.5 w-3.5 text-gold" />
                  {cs.role}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-gold" />
                  {cs.duration}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-gold" />
                  {cs.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section className="container py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <FadeUp className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">
              Overview
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              The brief, in one breath.
            </h2>
          </FadeUp>
          <FadeUp delay={0.1} className="lg:col-span-8">
            <p className="text-pretty text-lg leading-[1.7] text-white/80 sm:text-xl">
              {cs.overview}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ── METRICS BAND ── */}
      <section className="bg-bone py-16 text-ink-900">
        <div className="container">
          <Stagger className="grid gap-10 sm:grid-cols-3">
            {cs.metrics.map((m) => (
              <StaggerItem key={m.label} className="border-l-2 border-gold pl-6">
                <p className="font-display text-5xl font-extrabold tracking-tightest text-ink-900 sm:text-6xl">
                  {m.value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.22em] text-ink-900/55">
                  {m.label}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── CHALLENGE & APPROACH ── */}
      <section className="container py-24 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeUp>
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold">
              01 · Challenge
            </p>
            <h3 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              What was on the line.
            </h3>
            <p className="mt-6 text-lg leading-[1.75] text-white/75">
              {cs.challenge}
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold">
              02 · Approach
            </p>
            <h3 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              How I framed it.
            </h3>
            <p className="mt-6 text-lg leading-[1.75] text-white/75">
              {cs.approach}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ── GALLERY ── */}
      {cs.gallery.length > 0 && (
        <section className="container pb-24 sm:pb-32">
          <div className="grid gap-4 sm:grid-cols-3">
            {cs.gallery.map((g, i) => (
              <FadeUp
                key={g.src}
                delay={i * 0.1}
                className={
                  i === 0
                    ? "sm:col-span-2 sm:row-span-2"
                    : ""
                }
              >
                <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-white/10 bg-ink-900">
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
              </FadeUp>
            ))}
          </div>
        </section>
      )}

      {/* ── EXECUTION STEPS ── */}
      <section className="container py-24 sm:py-32">
        <FadeUp>
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold">
            03 · Execution
          </p>
          <h3 className="mt-3 font-display text-display-xs font-semibold text-white">
            The work, step by step.
          </h3>
        </FadeUp>

        <ol className="mt-14 space-y-px overflow-hidden rounded-[2rem] border border-white/10">
          {cs.steps.map((step, i) => (
            <FadeUp
              key={step.title}
              delay={i * 0.06}
              className="grid items-start gap-6 bg-white/[0.03] p-7 transition-colors duration-300 hover:bg-white/[0.05] sm:grid-cols-12 sm:p-10"
            >
              <span className="font-display text-4xl font-extrabold tracking-tightest text-gold sm:col-span-1 sm:text-5xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h4 className="font-display text-xl font-semibold text-white sm:col-span-3 sm:text-2xl">
                {step.title}
              </h4>
              <p className="text-base leading-[1.75] text-white/70 sm:col-span-8">
                {step.body}
              </p>
            </FadeUp>
          ))}
        </ol>
      </section>

      {/* ── OUTCOME ── */}
      <section className="container py-24 sm:py-32">
        <div className="overflow-hidden rounded-[2.5rem] bg-bone p-8 text-ink-900 sm:p-14 lg:p-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <FadeUp className="lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold-600">
                04 · Outcome
              </p>
              <h3 className="mt-3 font-display text-display-xs font-semibold text-ink-900">
                The result, in plain English.
              </h3>
            </FadeUp>
            <FadeUp delay={0.1} className="lg:col-span-7">
              <p className="text-lg leading-[1.75] text-ink-900/80 sm:text-xl">
                {cs.outcome}
              </p>
              <ul className="mt-8 space-y-3">
                {cs.impact.map((im) => (
                  <li
                    key={im}
                    className="flex items-start gap-3 border-b border-ink-900/10 pb-3 text-base text-ink-900/85"
                  >
                    <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-gold-600" />
                    <span>{im}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── REFLECTION ── */}
      <section className="container py-24 sm:py-32">
        <FadeUp>
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold">
            05 · Reflection
          </p>
          <p className="mt-6 max-w-4xl font-display text-3xl font-semibold leading-tight text-white sm:text-5xl">
            &ldquo;{cs.reflection}&rdquo;
          </p>
          <p className="mt-6 text-sm uppercase tracking-[0.22em] text-white/45">
            — {SITE.name.split(" ")[0]}
          </p>
        </FadeUp>
      </section>

      {/* ── CTA + NEXT ── */}
      <section className="container pb-28 pt-10 sm:pb-36">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* CTA */}
          <FadeUp className="flex flex-col justify-between gap-8 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 sm:p-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold">
                Have a similar brief?
              </p>
              <h4 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
                Let&apos;s pressure-test it together.
              </h4>
              <p className="mt-4 text-white/70">
                I work with founders, operators and investors as an embedded
                consultant — one brief, one operator, measurable outcomes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <MagneticButton href={`mailto:${SITE.email}`} variant="primary">
                <Mail className="h-4 w-4" />
                Brief Me on Your Project
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="/#contact" variant="secondary">
                See all options
              </MagneticButton>
            </div>
          </FadeUp>

          {/* Next case study */}
          <FadeUp delay={0.1}>
            <Link
              href={`/work/${next.slug}`}
              className="group relative block h-full overflow-hidden rounded-[2rem] border border-white/10 bg-ink-900"
              data-cursor="hover"
            >
              <Image
                src={next.image}
                alt={next.imageAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
              <div className="relative flex h-full min-h-[280px] flex-col justify-end p-8 sm:p-10">
                <p className="text-[11px] uppercase tracking-[0.3em] text-white/60">
                  Next case study
                </p>
                <h4 className="mt-3 font-display text-2xl font-semibold text-white transition-colors group-hover:text-gold sm:text-3xl">
                  {next.title}
                </h4>
                <p className="mt-2 text-sm text-white/65">
                  {next.client} · {next.category}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-white/80 group-hover:text-gold">
                  Read engagement
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </div>
            </Link>
          </FadeUp>
        </div>
      </section>
    </article>
  );
}
