import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { cn } from "@/utils/cn";

export interface SectionProps {
  id: string;
  kicker?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, kicker, title, subtitle, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("py-20 sm:py-24", className)}>
      <Container>
        {(kicker || title || subtitle) && (
          <MotionReveal className="mb-12 max-w-2xl">
            {kicker && (
              <span className="mb-2 inline-block font-mono text-xs font-medium tracking-widest uppercase text-[var(--accent-primary)]">
                {kicker}
              </span>
            )}
            {title && (
              <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {subtitle}
              </p>
            )}
          </MotionReveal>
        )}
        {children}
      </Container>
    </section>
  );
}
