"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";

type StaggerProps = HTMLMotionProps<"div"> & {
  childDelay?: number;
  delayChildren?: number;
};

export function Stagger({
  childDelay = 0.1,
  delayChildren = 0.1,
  children,
  ...rest
}: StaggerProps) {
  return (
    <motion.div
      variants={stagger(childDelay, delayChildren)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-15% 0px" }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, ...rest }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={fadeUp} {...rest}>
      {children}
    </motion.div>
  );
}
