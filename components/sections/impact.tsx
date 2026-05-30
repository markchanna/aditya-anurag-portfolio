"use client";

import { FadeUp } from "@/components/animations/fade-up";
import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { GlassCard } from "@/components/ui/glass-card";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { IMPACT_METRICS } from "@/constants/content";

export function Impact() {
  return (
    <section id="impact" className="relative bg-ink py-28 sm:py-36">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <FadeUp>
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">
              Impact
            </p>
            <h2 className="mt-3 font-display text-display-sm text-white">
              Measured outcomes,
              <br />
              not just activity.
            </h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="max-w-md text-white/60">
              Every role left a quantified footprint — cost, efficiency and
              throughput moves that compounded across teams.
            </p>
          </FadeUp>
        </div>

        <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {IMPACT_METRICS.map((m) => (
            <StaggerItem key={m.label}>
              <GlassCard
                glow
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
              >
                <AnimatedCounter
                  value={m.value}
                  className="font-display text-5xl font-semibold text-white sm:text-6xl"
                />
                <p className="mt-4 text-sm text-white/85">{m.label}</p>
                {m.detail && (
                  <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/40">
                    {m.detail}
                  </p>
                )}
              </GlassCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
