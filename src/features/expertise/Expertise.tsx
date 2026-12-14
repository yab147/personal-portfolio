import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SKILL_GROUPS } from "@/data/skills";
import { SkillGroup } from "@/features/expertise/SkillGroup";

export function Expertise() {
  return (
    <Section
      id="expertise"
      kicker="04 / TECHNICAL EXPERTISE"
      title="Technical Expertise"
      subtitle="Core languages, frameworks, and databases used to build and ship full-stack software."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {SKILL_GROUPS.map((group, index) => (
          <MotionReveal key={group.id} delay={index * 0.08} className="h-full">
            <SkillGroup group={group} />
          </MotionReveal>
        ))}
      </div>
    </Section>
  );
}
