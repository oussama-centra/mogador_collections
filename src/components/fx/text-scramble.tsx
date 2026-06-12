"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

type TextScrambleProps = {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  iterations?: number;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "div";
};

export function TextScramble({
  text,
  className,
  speed = 28,
  delay = 0,
  iterations = 3,
  as = "span",
}: TextScrambleProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasRunRef = useRef(false);
  const textRef = useRef(text);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? text : "");

  useEffect(() => {
    if (prefersReduced) {
      // already initialized to full text when reduced motion is preferred
      return;
    }
    if (textRef.current !== text) {
      textRef.current = text;
      hasRunRef.current = false;
    }
    if (!inView || hasRunRef.current) return;
    hasRunRef.current = true;

    let frame = 0;
    let queue: Array<{ from: string; to: string; start: number; end: number }> = [];
    let frameId = 0;
    let lastFrameAt = 0;
    const frameDelay = Math.max(16, speed);

    const setText = (val: string) => setDisplay(val);
    const getNextChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

    queue = text.split("").map((char) => {
      const start = Math.floor(Math.random() * 24);
      const end = start + text.length * iterations;
      return { from: char, to: char, start, end };
    });

    const update = (time: number) => {
      if (time - lastFrameAt < frameDelay) {
        frameId = requestAnimationFrame(update);
        return;
      }
      lastFrameAt = time;

      let output = "";
      let complete = 0;
      for (let i = 0; i < queue.length; i++) {
        const { from, to, start, end } = queue[i];
        if (frame >= end) {
          complete++;
          output += to;
        } else if (frame >= start) {
          output += getNextChar();
        } else {
          output += from;
        }
      }
      setText(output);
      if (complete < queue.length) {
        frameId = requestAnimationFrame(update);
        frame++;
      } else {
        setText(text);
      }
    };

    const startId = window.setTimeout(() => {
      frameId = requestAnimationFrame(update);
    }, delay);

    return () => {
      window.clearTimeout(startId);
      cancelAnimationFrame(frameId);
    };
  }, [text, inView, delay, iterations, prefersReduced, speed]);

  const Component = as as "span";
  return (
    <Component ref={ref} className={className} style={{ fontVariantLigatures: "none" }}>
      {prefersReduced ? text : display || "\u00A0"}
    </Component>
  );
}
