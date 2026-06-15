"use client";

import { motion, type HTMLMotionProps } from "motion/react";

type AppearProps = HTMLMotionProps<"div"> & {
  delay?: number;
};

export default function Appear({
  children,
  className,
  delay = 0,
  ...props
}: AppearProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}