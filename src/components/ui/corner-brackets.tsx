import { cn } from "@/lib/utils";

export function CornerBrackets({ className, color = "border-primary/30" }: { className?: string; color?: string }) {
  return (
    <div className={cn("absolute inset-0 pointer-events-none", className)}>
      <div className={cn("absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2", color)} />
      <div className={cn("absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2", color)} />
      <div className={cn("absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2", color)} />
      <div className={cn("absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2", color)} />
    </div>
  );
}
