"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BodyTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function BodyText({ children, className, delay = 0 }: BodyTextProps) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn("text-base leading-[1.85] text-muted-foreground max-w-[65ch]", className)}
    >
      {children}
    </motion.p>
  );
}
