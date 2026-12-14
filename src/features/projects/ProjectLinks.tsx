import { FiExternalLink, FiGithub } from "react-icons/fi";
import { Button } from "@/components/ui/Button";

export interface ProjectLinksProps {
  codeUrl: string;
  liveUrl?: string;
}

export function ProjectLinks({ codeUrl, liveUrl }: ProjectLinksProps) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-4">
      <Button
        href={codeUrl}
        target="_blank"
        rel="noopener noreferrer"
        variant="ghost"
        size="sm"
      >
        <FiGithub size={15} />
        <span>Code</span>
      </Button>

      {liveUrl && (
        <Button
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          size="sm"
        >
          <FiExternalLink size={15} />
          <span>Live Demo</span>
        </Button>
      )}
    </div>
  );
}
