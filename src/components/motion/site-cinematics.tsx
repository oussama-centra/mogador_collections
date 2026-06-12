"use client";

import { useEffect } from "react";

export function SiteCinematics() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    if (reduce.matches || coarse.matches || window.innerWidth < 768) return;

    let ctx: { revert?: () => void } | undefined;
    let cancelled = false;

    const init = async () => {
      try {
        const gsapMod = await import("gsap");
        const stMod = await import("gsap/dist/ScrollTrigger");
        if (cancelled) return;

        const gsap = gsapMod.default || gsapMod;
        const ScrollTrigger = stMod.ScrollTrigger || stMod.default;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>("[data-cinema-reveal]").forEach((el) => {
            gsap.fromTo(
              el,
              { autoAlpha: 0, y: 46, scale: 0.985 },
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 1.1,
                ease: "power3.out",
                scrollTrigger: { trigger: el, start: "top 84%", once: true },
              }
            );
          });

          gsap.utils.toArray<HTMLElement>("[data-scroll-zoom]").forEach((el) => {
            const lift = Number(el.dataset.scrollLift || 28);
            gsap.fromTo(
              el,
              { scale: 0.985, y: Math.min(lift, 16), autoAlpha: 0.94, transformOrigin: "50% 50%" },
              {
                scale: 1,
                y: 0,
                autoAlpha: 1,
                duration: 0.9,
                ease: "power3.out",
                force3D: true,
                scrollTrigger: {
                  trigger: el,
                  start: "top 88%",
                  once: true,
                },
              }
            );
          });
        });
      } catch {
        // Decorative motion should never block the page.
      }
    };

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(init, { timeout: 1800 });
    } else {
      globalThis.setTimeout(init, 180);
    }

    return () => {
      cancelled = true;
      ctx?.revert?.();
    };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const magnetic = Array.from(document.querySelectorAll<HTMLElement>(".magnetic"));
    const cleanups = magnetic.map((el) => {
      const onMove = (event: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate3d(${x * 0.14}px, ${y * 0.14}px, 0) scale(1.015)`;
      };
      const onLeave = () => { el.style.transform = "translate3d(0,0,0) scale(1)"; };
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    });

    return () => { cleanups.forEach((cleanup) => cleanup()); };
  }, []);

  return null;
}
