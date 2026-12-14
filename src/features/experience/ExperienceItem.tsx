import { FiBookOpen, FiBriefcase } from "react-icons/fi";
import { Badge } from "@/components/ui/Badge";
import { LuxuryCard } from "@/components/ui/LuxuryCard";
import type { ExperienceEntry } from "@/types";

export interface ExperienceItemProps {
  entry: ExperienceEntry;
}

export function ExperienceItem({ entry }: ExperienceItemProps) {
  const Icon = entry.type === "education" ? FiBookOpen : FiBriefcase;

  return (
    <article className="relative pl-8 sm:pl-10">
      <span
        className="absolute top-1.5 left-0 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-hover)] bg-[var(--bg-surface)] text-[var(--accent-primary)]"
        aria-hidden="true"
      >
        <Icon size={13} />
      </span>

      <LuxuryCard className="p-6" maxTilt={3}>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
              {entry.title}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-[var(--accent-primary)]">
              {entry.organization}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {entry.status && <Badge tone="emerald">{entry.status}</Badge>}
            <span className="font-mono text-xs text-[var(--text-muted)]">{entry.period}</span>
          </div>
        </div>

        <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">{entry.location}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {entry.summary}
        </p>

        <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-secondary)]">
          {entry.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </LuxuryCard>
    </article>
  );
}
