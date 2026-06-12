"use client";

import { memo } from "react";

interface Hero3DProps {
  image?: string;
}

function Hero3D({ image }: Hero3DProps) {
  return (
    <div className="hero-css-3d" aria-hidden>
      <div className="hero-css-3d-plane hero-css-3d-back" />
      <div className="hero-css-3d-plane hero-css-3d-image" style={{ backgroundImage: `url('${image}')` }} />
      <div className="hero-css-3d-plane hero-css-3d-glass" />
      <div className="hero-css-3d-orbit hero-css-3d-orbit-1" />
      <div className="hero-css-3d-orbit hero-css-3d-orbit-2" />
    </div>
  );
}

export default memo(Hero3D);
