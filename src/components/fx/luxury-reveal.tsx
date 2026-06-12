"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

type LuxuryRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  blur?: number;
  once?: boolean;
  as?: "div" | "section" | "article" | "header" | "span" | "p" | "h1" | "h2" | "h3";
};

export function LuxuryReveal({
  children,
  className,
  delay = 0,
  duration = 1.1,
  y = 28,
  blur = 8,
  once = true,
  as = "div",
}: LuxuryRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once, margin: "-12% 0px -10% 0px" });
  const prefersReduced = useReducedMotion();

  const Component = motion[as] as typeof motion.div;

  if (prefersReduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <Component
      ref={ref}
      className={className}
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      transition={{ duration, delay, ease }}
    >
      {children}
    </Component>
  );
}

type LuxuryTextRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  staggerChildren?: number;
  duration?: number;
};

export function LuxuryTextReveal({
  text,
  className,
  delay = 0,
  staggerChildren = 0.025,
  duration = 0.9,
}: LuxuryTextRevealProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  if (prefersReduced) {
    return <span ref={ref} className={className}>{text}</span>;
  }

  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span
          key={`${word}-${wi}`}
          className="inline-block overflow-hidden align-bottom"
          style={{ marginRight: wi < words.length - 1 ? "0.28em" : 0 }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={inView ? { y: "0%", opacity: 1 } : undefined}
            transition={{
              duration,
              delay: delay + wi * staggerChildren,
              ease,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

type LuxuryMaskRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
};

export function LuxuryMaskReveal({
  children,
  className,
  delay = 0,
  duration = 1.2,
}: LuxuryMaskRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={`relative ${className ?? ""}`}>
      <motion.div
        initial={{ y: "100%" }}
        animate={inView ? { y: "0%" } : undefined}
        transition={{ duration, delay, ease }}
      >
        {children}
      </motion.div>
    </div>
  );
}
