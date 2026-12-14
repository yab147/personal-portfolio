import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { PROJECTS_DATA } from "@/data/projects";
import { ProjectCard } from "@/features/projects/ProjectCard";

export function Projects() {
  return (
    <Section
      id="projects"
      kicker="03 / SELECTED WORK"
      title="Selected Work"
      subtitle="Full-stack management systems built around clear data models and practical operational workflows."
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS_DATA.map((project, index) => (
          <MotionReveal key={project.id} delay={index * 0.08} className="h-full">
            <ProjectCard project={project} />
          </MotionReveal>
        ))}
      </div>
    </Section>
  );
}
