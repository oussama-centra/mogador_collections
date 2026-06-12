import { cn } from "@/lib/utils";
import { Container } from "./container";
import type { HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  subtitle?: string;
  variant?: "default" | "muted" | "dark";
}

export function Section({
  className,
  title,
  subtitle,
  variant = "default",
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative py-8 md:py-12 lg:py-20 overflow-hidden",
        variant === "muted" && "bg-muted",
        variant === "dark" && "bg-foreground text-background",
        className
      )}
      {...props}
    >
      <Container>
        {(title || subtitle) && (
          <div className="mb-8 md:mb-10 max-w-2xl">
            {title && (
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display tracking-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-lg text-muted-foreground max-w-[65ch] leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
