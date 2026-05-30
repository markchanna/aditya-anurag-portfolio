"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

type Props = {
  value: string; // e.g. "₹2 Cr", "$100K", "40%", "20%+"
  duration?: number;
  className?: string;
};

// Parses leading symbol, numeric part, trailing suffix
function parse(value: string) {
  const match = value.match(/^([^\d-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { prefix: "", number: 0, suffix: value };
  return { prefix: match[1] ?? "", number: parseFloat(match[2] ?? "0"), suffix: match[3] ?? "" };
}

export function AnimatedCounter({ value, duration = 1.8, className }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const { prefix, number, suffix } = parse(value);

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const decimals = (number.toString().split(".")[1] ?? "").length;
    const controls = animate(0, number, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        node.textContent = `${prefix}${latest.toFixed(decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, number, prefix, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}
