"use client";

import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { GrainOverlay } from "@/components/ui/grain-overlay";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Heading } from "@/components/ui/heading";
import { Hairline } from "@/components/ui/hairline";
import { BodyText } from "@/components/ui/body-text";
import type { HTMLAttributes } from "react";

interface SectionLayoutProps extends HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  eyebrow?: string;
  heading?: string;
  body?: string;
  variant?: "light" | "dark" | "muted";
  delay?: number;
}

export function SectionLayout({
  children,
  className,
  eyebrow,
  heading,
  body,
  variant = "light",
  delay = 0,
  ...props
}: SectionLayoutProps) {
  return (
    <section
      {...props}
      className={cn(
        "relative py-12 md:py-16 lg:py-20 overflow-hidden luxury-section",
        variant === "dark" && "bg-primary text-background",
        variant === "muted" && "divine-shell",
        variant === "light" && "bg-background",
        className
      )}
    >
      {variant === "dark" && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-dark" />
          <GrainOverlay />
        </>
      )}
      {variant === "light" && (
        <>
          <div className="mosaic-bg opacity-[0.025]" />
        </>
      )}
      {variant === "muted" && <div className="mosaic-bg opacity-[0.03]" />}

      <Container className="relative z-10">
        {(eyebrow || heading || body) && (
          <div className="mb-10 md:mb-12 w-full text-center">
            {eyebrow && <Eyebrow delay={delay}>{eyebrow}</Eyebrow>}
            {heading && (
              <Heading delay={delay + 0.15}>
                {heading}
              </Heading>
            )}
            {heading && <Hairline className="mt-6 mb-8 mx-auto" delay={delay + 0.3} />}
            {body && <BodyText className="mx-auto" delay={delay + 0.4}>{body}</BodyText>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
