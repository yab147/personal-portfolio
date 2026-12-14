import { Chip } from "@/components/ui/Chip";
import { LuxuryCard } from "@/components/ui/LuxuryCard";
import type { SkillGroupData } from "@/types";

export interface SkillGroupProps {
  group: SkillGroupData;
}

export function SkillGroup({ group }: SkillGroupProps) {
  return (
    <LuxuryCard className="h-full p-6" maxTilt={5}>
      <article className="h-full">
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
          <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
            {group.category}
          </h3>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {group.items.length} tools
          </span>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          {group.usageNote}
        </p>

        <div className="flex flex-wrap gap-2">
          {group.items.map((skill) => (
            <Chip key={skill.name}>{skill.name}</Chip>
          ))}
        </div>
      </article>
    </LuxuryCard>
  );
}
