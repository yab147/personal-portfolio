import { FiArrowUpRight } from "react-icons/fi";
import { Button } from "@/components/ui/Button";

export interface HeroCTAProps {
  primaryLabel: string;
  secondaryLabel: string;
  stackLine: string;
}

export function HeroCTA({ primaryLabel, secondaryLabel, stackLine }: HeroCTAProps) {
  return (
    <div className="mt-8 space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <Button href="#projects" variant="primary">
          <span>{primaryLabel}</span>
          <FiArrowUpRight size={16} />
        </Button>
        <Button href="#contact" variant="ghost">
          {secondaryLabel}
        </Button>
      </div>
      <p className="font-mono text-xs tracking-wide text-[var(--text-muted)] sm:text-sm">
        {stackLine}
      </p>
    </div>
  );
}
