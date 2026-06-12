"use client";

import { forwardRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, disabled, type = "button", children, onClick }, ref) => {
    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        onClick={onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 font-medium transition-colors duration-500 cursor-pointer",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50 uppercase tracking-[0.12em] text-xs",
          variant === "primary" && "btn-primary magnetic",
          variant === "secondary" && "bg-foreground text-background hover:bg-foreground/90",
          variant === "ghost" && "text-foreground hover:bg-subtle/50",
          variant === "outline" && "border border-foreground text-foreground hover:bg-foreground hover:text-background",
          size === "sm" && "h-10 px-5",
          size === "md" && "h-12 px-7",
          size === "lg" && "h-14 px-9",
          className
        )}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
export { Button };
export type { ButtonProps };
