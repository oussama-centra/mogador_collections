"use client";

import { useState } from "react";

type AuroraBackgroundProps = {
  className?: string;
  intensity?: "subtle" | "medium" | "rich";
  speed?: number;
};

export function AuroraBackground({
  className,
  intensity = "medium",
  speed = 1,
}: AuroraBackgroundProps) {
  // Avoid calling setState inside effects — derive enabled from environment synchronously.
  const [enabled] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return true;
  });

  if (!enabled) return null;

  const opacityByIntensity = {
    subtle: 0.35,
    medium: 0.55,
    rich: 0.75,
  }[intensity];

  const baseDuration = (ms: number) => `${(ms / speed).toFixed(0)}ms`;

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}
      style={{ opacity: opacityByIntensity }}
    >
      <div
        className="aurora-orb aurora-orb-1"
        style={{ animationDuration: baseDuration(18000) }}
      />
      <div
        className="aurora-orb aurora-orb-2"
        style={{ animationDuration: baseDuration(22000) }}
      />
      <div
        className="aurora-orb aurora-orb-3"
        style={{ animationDuration: baseDuration(26000) }}
      />
      <div
        className="aurora-orb aurora-orb-4"
        style={{ animationDuration: baseDuration(20000) }}
      />
    </div>
  );
}
