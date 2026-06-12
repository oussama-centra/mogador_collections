"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Eyebrow({ children, className, delay = 0 }: EyebrowProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "block text-[0.6rem] uppercase tracking-[0.35em] text-muted-foreground mb-6 mx-auto text-center",
        className
      )}
    >
      {children}
    </motion.span>
  );
}
