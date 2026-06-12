"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HairlineProps {
  className?: string;
  delay?: number;
}

export function Hairline({ className, delay = 0 }: HairlineProps) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn("h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent origin-center", className)}
    />
  );
}
