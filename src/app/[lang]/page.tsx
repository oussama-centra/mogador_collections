import type { ReactNode } from "react";
import { getSeoMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/hero";
import { Segmentation } from "@/components/sections/segmentation";
import { Destinations } from "@/components/sections/destinations";
import { Stats } from "@/components/sections/stats";
import { ExperiencesPreview } from "@/components/sections/experiences-preview";
import { OffersPreview } from "@/components/sections/offers-preview";
import { Testimonials } from "@/components/sections/testimonials";
import { CTASection } from "@/components/sections/cta-section";
import { LuxuryArrival } from "@/components/sections/luxury-arrival";
import { SignatureJourney } from "@/components/sections/signature-journey";
import { ConversionProof } from "@/components/sections/conversion-proof";
import { VipItinerary } from "@/components/sections/vip-itinerary";
import { MogadorUniverse } from "@/components/sections/mogador-universe";
import WaveDivider from "@/components/ui/wave-divider";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return getSeoMetadata("home", lang);
}

function ZoomScene({ children, intensity = 1.055, lift = 28 }: { children: ReactNode; intensity?: number; lift?: number }) {
  return (
    <div className="home-zoom-scene" data-scroll-zoom={intensity} data-scroll-lift={lift}>
      {children}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="home-luxury-flow">
      <Hero />
      <WaveDivider variant="gold" height={28} />
      <ZoomScene intensity={1.05} lift={18}><ConversionProof /></ZoomScene>
      <WaveDivider variant="subtle" invert height={22} />
      <ZoomScene intensity={1.06}><LuxuryArrival /></ZoomScene>
      <ZoomScene intensity={1.045} lift={18}><Segmentation /></ZoomScene>
      <WaveDivider variant="subtle" invert height={22} />
      <ZoomScene intensity={1.05}><Destinations /></ZoomScene>
      <WaveDivider variant="gold" height={28} />
      <ZoomScene intensity={1.04} lift={18}><Stats /></ZoomScene>
      <WaveDivider variant="subtle" invert height={22} />
      <ZoomScene intensity={1.06}><MogadorUniverse /></ZoomScene>
      <WaveDivider variant="gold" height={28} />
      <ZoomScene intensity={1.065}><SignatureJourney /></ZoomScene>
      <WaveDivider variant="gold" height={28} />
      <ZoomScene intensity={1.055}><VipItinerary /></ZoomScene>
      <WaveDivider variant="subtle" invert height={0} className="home-vip-experiences-divider" />
      <ZoomScene intensity={1.05}><ExperiencesPreview /></ZoomScene>
      <WaveDivider variant="gold" height={28} />
      <ZoomScene intensity={1.05}><OffersPreview /></ZoomScene>
      <WaveDivider variant="subtle" height={22} />
      <ZoomScene intensity={1.045} lift={18}><Testimonials /></ZoomScene>
      <WaveDivider variant="gold" invert height={28} />
      <ZoomScene intensity={1.07} lift={20}><CTASection /></ZoomScene>
    </main>
  );
}
