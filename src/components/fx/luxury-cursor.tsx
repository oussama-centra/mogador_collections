"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function LuxuryCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { stiffness: 900, damping: 48, mass: 0.25 });
  const ringY = useSpring(cursorY, { stiffness: 900, damping: 48, mass: 0.25 });

  const [label, setLabel] = useState<string>("");
  // Derive initial visibility synchronously to avoid setState inside effect
  const [visible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(pointer: coarse)").matches) return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return true;
  });

  useEffect(() => {
    if (!visible) return;

    document.documentElement.classList.add("luxury-cursor-active");

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest<HTMLElement>(
        "a, button, [data-cursor='hover'], [role='button'], input, select, textarea, label"
      );
      if (interactive) {
        setLabel(interactive.getAttribute("data-cursor-label") || "");
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest<HTMLElement>(
        "a, button, [data-cursor='hover'], [role='button'], input, select, textarea, label"
      );
      if (interactive) {
        setLabel("");
      }
    };

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });

    return () => {
      document.documentElement.classList.remove("luxury-cursor-active");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="luxury-cursor-ring pointer-events-none fixed left-0 top-0 z-[9998] rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: 28,
          height: 28,
          backgroundColor: "rgba(147, 51, 234, 0.85)",
          boxShadow: "0 0 18px rgba(147,51,234,0.35)",
          willChange: "transform",
        }}
      >
        {label && (
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0 grid place-items-center text-[0.58rem] uppercase tracking-[0.28em] text-white"
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
