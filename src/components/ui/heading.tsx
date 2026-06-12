"use client";

import { motion } from "framer-motion";

interface HeadingProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
}

export function Heading({ children, as: Tag = "h2", className, delay = 0 }: HeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden"
    >
      <Tag className={`font-display uppercase tracking-tight leading-[1.05] text-foreground section-title text-center ${className || ""}`}>
        {children}
      </Tag>
    </motion.div>
  );
}
