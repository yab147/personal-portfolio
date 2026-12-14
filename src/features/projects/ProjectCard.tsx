import { Badge } from "@/components/ui/Badge";
import { Chip } from "@/components/ui/Chip";
import { LuxuryCard } from "@/components/ui/LuxuryCard";
import { ProjectLinks } from "@/features/projects/ProjectLinks";
import type { ProjectItem } from "@/types";

export interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <LuxuryCard className="h-full" maxTilt={4.5}>
      <article className="flex h-full flex-col">
        <div className="aspect-video overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <Badge tone="accent" className="mb-3">
              {project.category}
            </Badge>

            <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
              {project.title}
            </h3>

            <div className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              <p>
                <strong className="font-semibold text-[var(--text-primary)]">Problem:</strong>{" "}
                {project.problem}
              </p>
              <p>
                <strong className="font-semibold text-[var(--text-primary)]">Built:</strong>{" "}
                {project.built}
              </p>
              {project.outcome && (
                <p>
                  <strong className="font-semibold text-[var(--status-emerald)]">Outcome:</strong>{" "}
                  {project.outcome}
                </p>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Chip key={tech}>{tech}</Chip>
              ))}
            </div>
          </div>

          <ProjectLinks codeUrl={project.codeUrl} liveUrl={project.liveUrl} />
        </div>
      </article>
    </LuxuryCard>
  );
}
