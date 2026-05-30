"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
};

export function SplitText({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.14,
}: Props) {
  return (
    <span className={cn("inline-block", className)}>
      {lines.map((line, i) => (
        <span
          key={i}
          className={cn(
            "block overflow-hidden",
            lineClassName
          )}
        >
          <motion.span
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
              delay: delay + i * stagger,
            }}
            className="block will-change-transform"
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
