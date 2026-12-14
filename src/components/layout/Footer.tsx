import { FiArrowUp, FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import { Container } from "@/components/layout/Container";
import { SITE_CONFIG } from "@/config/site";
import { PROFILE_DATA } from "@/data/profile";
import { SOCIAL_LINKS } from "@/data/socials";
import type { SocialLink } from "@/types";

const SOCIAL_ICON_MAP: Record<SocialLink["id"], typeof FiGithub> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  telegram: FiSend,
  email: FiMail,
};

export function Footer() {
  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] py-8">
      <Container className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <a href="#home" className="text-base font-bold tracking-tight text-[var(--text-primary)]">
            {PROFILE_DATA.brandPrefix}
            <span className="text-[var(--accent-primary)]">{PROFILE_DATA.brandSuffix}</span>
          </a>
          <span className="text-sm text-[var(--text-muted)]">
            &copy; {SITE_CONFIG.copyrightYear} {PROFILE_DATA.fullName}.
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2" aria-label="Social links">
            {SOCIAL_LINKS.map((item) => {
              const Icon = SOCIAL_ICON_MAP[item.id];
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.id === "email" ? undefined : "_blank"}
                  rel={item.id === "email" ? undefined : "noopener noreferrer"}
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:text-[var(--accent-primary)]"
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
          >
            <span>Top</span>
            <FiArrowUp size={14} />
          </button>
        </div>
      </Container>
    </footer>
  );
}
