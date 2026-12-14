import { FiCheckCircle } from "react-icons/fi";
import { LuxuryCard } from "@/components/ui/LuxuryCard";

export interface FactListProps {
  facts: string[];
}

export function FactList({ facts }: FactListProps) {
  return (
    <LuxuryCard className="p-6" maxTilt={5}>
      <aside>
        <h3 className="mb-4 font-mono text-xs font-semibold tracking-widest uppercase text-[var(--accent-gold)]">
          At a glance
        </h3>
        <ul className="space-y-3.5">
          {facts.map((fact) => (
            <li
              key={fact}
              className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
            >
              <FiCheckCircle
                size={16}
                className="mt-1 shrink-0 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </aside>
    </LuxuryCard>
  );
}
