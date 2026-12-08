"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface ArchitecturalRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function ArchitecturalReveal({
  children,
  delay = 0,
  className = "",
}: ArchitecturalRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}