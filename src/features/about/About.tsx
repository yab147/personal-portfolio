import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { PROFILE_DATA } from "@/data/profile";
import { FactList } from "@/features/about/FactList";

export function About() {
  const { about } = PROFILE_DATA;

  return (
    <Section id="about" kicker="01 / ABOUT" title="About Me">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <MotionReveal className="space-y-5 lg:col-span-8">
          <p className="max-w-[68ch] text-lg font-medium leading-relaxed text-[var(--text-primary)] sm:text-xl">
            {about.lead}
          </p>
          <div className="space-y-4">
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-[68ch] text-base leading-relaxed text-[var(--text-secondary)]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </MotionReveal>

        <MotionReveal delay={0.1} className="lg:col-span-4">
          <FactList facts={about.atAGlance} />
        </MotionReveal>
      </div>
    </Section>
  );
}
