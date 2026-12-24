import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "green" | "gold" | "neutral";

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  green: "bg-green-soft text-green-medical border-green-medical/20",
  gold: "bg-surface-tint text-ink-dark border-gold-soft/70",
  neutral: "bg-surface-tint text-ink-muted border-line-subtle",
};

export function Badge({ children, tone = "green", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}