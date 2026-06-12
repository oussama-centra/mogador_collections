"use client";

interface WaveDividerProps {
  invert?: boolean;
  variant?: "gold" | "subtle" | "dark";
  height?: number;
  className?: string;
}

export default function WaveDivider({
  invert = false,
  variant = "subtle",
  height = 180,
  className = "",
}: WaveDividerProps) {
  const getColors = () => {
    switch (variant) {
      case "gold":
        return { fill1: "rgba(212,175,55,0.08)", fill2: "rgba(212,175,55,0.03)" };
      case "dark":
        return { fill1: "rgba(15,27,45,0.04)", fill2: "rgba(15,27,45,0.02)" };
      default:
        return { fill1: "rgba(15,27,45,0.03)", fill2: "rgba(15,27,45,0.015)" };
    }
  };

  const colors = getColors();

  return (
    <div className={`wave-container ${className}`} aria-hidden style={{ height }}>
      <svg
        className="wave-svg"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        style={{ height, transform: invert ? "scaleX(-1)" : undefined }}
      >
        <path
          d={
            invert
              ? "M0,80 C200,20 400,140 600,80 C800,20 1000,140 1200,80 L1200,120 L0,120 Z"
              : "M0,80 C200,140 400,20 600,80 C800,140 1000,20 1200,80 L1200,120 L0,120 Z"
          }
          fill={colors.fill1}
          opacity="0.12"
        />
        <path
          d={
            invert
              ? "M0,88 C240,28 360,132 600,88 C840,28 960,132 1200,88 L1200,120 L0,120 Z"
              : "M0,88 C240,132 360,28 600,88 C840,132 960,28 1200,88 L1200,120 L0,120 Z"
          }
          fill={colors.fill2}
          opacity="0.06"
        />
      </svg>
    </div>
  );
}
