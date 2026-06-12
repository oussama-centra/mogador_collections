"use client";

import { useEffect } from "react";

interface GSAPContext {
  revert: () => void;
}

interface GSAPInstance {
  registerPlugin: (plugin: unknown) => void;
  from: (target: unknown, vars: Record<string, unknown>) => void;
  to: (target: unknown, vars: Record<string, unknown>) => void;
  context: (fn: () => void) => GSAPContext;
  utils: {
    toArray: <T>(target: string) => T[];
  };
}

interface ScrollTriggerInstance {
  getAll: () => { kill: () => void }[];
}

export default function ScrollInit() {
  useEffect(() => {
    let gsap: GSAPInstance | undefined;
    let ctx: GSAPContext | undefined;

    const init = async () => {
      try {
        const gsapModule = await import("gsap");
        const st = await import("gsap/dist/ScrollTrigger");
        gsap = (gsapModule.default || gsapModule) as unknown as GSAPInstance;
        const ScrollTrigger = (st.ScrollTrigger || (st as Record<string, unknown>).default || st) as ScrollTriggerInstance;
        if (!gsap || !ScrollTrigger) return;
        gsap.registerPlugin(ScrollTrigger);

        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) return;

        ctx = gsap!.context(() => {
          const nodes = document.querySelectorAll<HTMLElement>("[data-animate]");
          nodes.forEach((el) => {
            const type = el.dataset.animate || "fade-up";
            const delay = parseFloat(el.dataset.animateDelay || "0") || 0;
            const duration = parseFloat(el.dataset.animateDuration || "1.05") || 1.05;
            const ease = "power4.out";

            const base: Record<string, unknown> = {
              duration,
              ease,
              delay,
              scrollTrigger: {
                trigger: el,
                start: "top 80%",
                toggleActions: "play none none none",
              },
            };

            if (type === "fade-up") {
              gsap!.from(el, { y: 36, opacity: 0, ...base });
            } else if (type === "fade-left") {
              gsap!.from(el, { x: -36, opacity: 0, ...base });
            } else if (type === "fade-right") {
              gsap!.from(el, { x: 36, opacity: 0, ...base });
            } else if (type === "scale-in") {
              gsap!.from(el, { scale: 0.96, opacity: 0, ...base });
            } else if (type === "stagger-children") {
              const children = Array.from(el.children) as HTMLElement[];
              gsap!.from(children, { y: 18, opacity: 0, stagger: 0.12, ...base });
            }
          });

          const pars = document.querySelectorAll<HTMLElement>("[data-parallax]");
          pars.forEach((el) => {
            const speed = parseFloat(el.dataset.parallax || "-20") || -20;
            gsap!.to(el, {
              yPercent: speed,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            });
          });
        });
      } catch {
        // If GSAP or ScrollTrigger can't be loaded, fail silently
      }
    };

    init();

    return () => {
      try {
        if (ctx && ctx.revert) ctx.revert();
        const win = window as unknown as Record<string, unknown>;
        const winGsap = win.gsap as Record<string, unknown> | undefined;
        if (winGsap?.ScrollTrigger) {
          const st = winGsap.ScrollTrigger as { getAll: () => { kill: () => void }[] };
          try { st.getAll().forEach((t) => t.kill()); } catch { /* ignore */ }
        }
      } catch { /* ignore */ }
    };
  }, []);

  return null;
}
