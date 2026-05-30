"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";

export function useInViewOnce(margin: string = "-15% 0px -15% 0px") {
  const ref = useRef<HTMLElement | null>(null);
  // framer-motion's margin type expects a specific template literal; the cast keeps the API simple.
  const inView = useInView(ref, { once: true, margin: margin as unknown as undefined });
  return { ref, inView };
}
