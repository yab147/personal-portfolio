import { useCallback, useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/utils/cn";

export interface LuxuryCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function LuxuryCard({ children, className, maxTilt = 5 }: LuxuryCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reducedMotion || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rx = (0.5 - y) * (maxTilt * 2);
      const ry = (x - 0.5) * (maxTilt * 2);

      cardRef.current.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      cardRef.current.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      cardRef.current.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
      cardRef.current.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
      cardRef.current.style.setProperty("--glare-opacity", "1");
    },
    [maxTilt, reducedMotion]
  );

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--rx", "0deg");
    cardRef.current.style.setProperty("--ry", "0deg");
    cardRef.current.style.setProperty("--glare-opacity", "0");
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "luxury-card relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[var(--highlight-top),var(--shadow-card)] transition-[border-color,box-shadow,transform] duration-300 hover:border-[var(--border-hover)]",
        className
      )}
    >
      <span className="luxury-glare pointer-events-none absolute inset-0 z-10" aria-hidden="true" />
      {children}
    </div>
  );
}
