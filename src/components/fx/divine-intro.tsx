"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const ease = [0.76, 0, 0.24, 1] as const;

export function DivineIntro() {
  const prefersReduced = useReducedMotion();
  // Derive initial show state synchronously to avoid setState in effect
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    if (prefersReduced) return false;
    const seen = sessionStorage.getItem("mogador-intro");
    if (seen) return false;
    return true;
  });
  const [phase, setPhase] = useState<"curtain" | "mark" | "reveal">("curtain");

  useEffect(() => {
    if (!show) return;

    const t1 = setTimeout(() => setPhase("mark"), 700);
    const t2 = setTimeout(() => setPhase("reveal"), 1500);
    const t3 = setTimeout(() => {
      setShow(false);
      try {
        sessionStorage.setItem("mogador-intro", "1");
      } catch {
        // noop
      }
    }, 2500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [show]);

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="intro"
        className="fixed inset-0 z-[10000] pointer-events-none overflow-hidden"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        <motion.div
          className="absolute inset-0 bg-[#0f1b2d]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.1 }}
        />

        <div className="absolute inset-0 grid place-items-center">
          <motion.div
            className="relative"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.4, opacity: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            <motion.div
              className="absolute -inset-16 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(212,175,55,0.25), transparent 65%)",
                filter: "blur(40px)",
              }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: phase === "mark" ? 1 : 0.4, scale: phase === "mark" ? 1.2 : 1 }}
              transition={{ duration: 1.2, ease }}
            />

            <motion.div
              className="relative w-28 h-28 grid place-items-center"
              animate={{ rotate: phase === "mark" ? 180 : 0 }}
              transition={{ duration: 1.2, ease }}
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
                <defs>
                  <linearGradient id="intro-ring" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#b8932a" />
                    <stop offset="50%" stopColor="#f0d686" />
                    <stop offset="100%" stopColor="#b8932a" />
                  </linearGradient>
                </defs>
                <motion.circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="url(#intro-ring)"
                  strokeWidth="0.6"
                  strokeDasharray="2 6"
                  initial={{ pathLength: 0, rotate: 0 }}
                  animate={{ pathLength: 1, rotate: 360 }}
                  transition={{ duration: 1.6, ease, repeat: Infinity }}
                  style={{ originX: "50%", originY: "50%" }}
                />
              </svg>
              <motion.span
                className="font-display text-3xl text-accent-gold-light tracking-[0.18em]"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease }}
              >
                M
              </motion.span>
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute bottom-[18%] left-1/2 -translate-x-1/2 text-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: phase === "mark" ? 1 : 0.4, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="text-[0.6rem] uppercase tracking-[0.5em] text-accent-gold-light/80">
              Mogador Collection
            </p>
            <div className="mt-4 h-px w-16 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent" />
            <p className="mt-4 text-[0.6rem] uppercase tracking-[0.32em] text-white/50">
              {phase === "curtain" && "Preparing your stay"}
              {phase === "mark" && "Welcome to the divine"}
              {phase === "reveal" && "Entrez"}
            </p>
          </motion.div>
        </div>

        <motion.div
          className="absolute inset-y-0 left-0 w-1/2 bg-[#0a1422] origin-right"
          initial={{ scaleX: 1 }}
          exit={{ scaleX: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
        />
        <motion.div
          className="absolute inset-y-0 right-0 w-1/2 bg-[#0a1422] origin-left"
          initial={{ scaleX: 1 }}
          exit={{ scaleX: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
