import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export interface BadgeProps {
  children: ReactNode;
  tone?: "accent" | "emerald" | "neutral";
  className?: string;
}

const TONE_CLASSES = {
  accent: "bg-[var(--accent-soft)] text-[var(--accent-primary)] border-transparent",
  emerald: "bg-[var(--status-emerald-soft)] text-[var(--status-emerald)] border-transparent",
  neutral: "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)]",
};

export function Badge({ children, tone = "accent", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-medium",
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
