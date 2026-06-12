import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Container({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("mx-auto w-full max-w-[1400px] px-6 sm:px-8 lg:px-12", className)} {...props}>
      {children}
    </div>
  );
}
