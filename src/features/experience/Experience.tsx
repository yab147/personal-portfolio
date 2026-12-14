import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { EXPERIENCE_ENTRIES } from "@/data/experience";
import { ExperienceItem } from "@/features/experience/ExperienceItem";

export function Experience() {
  return (
    <Section
      id="experience"
      kicker="02 / EXPERIENCE & EDUCATION"
      title="Experience & Education"
      subtitle="Academic foundation in Computer Science paired with hands-on full-stack system development."
    >
      <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-px before:bg-[var(--border-hairline)]">
        {EXPERIENCE_ENTRIES.map((entry, index) => (
          <MotionReveal key={entry.id} delay={index * 0.08}>
            <ExperienceItem entry={entry} />
          </MotionReveal>
        ))}
      </div>
    </Section>
  );
}
