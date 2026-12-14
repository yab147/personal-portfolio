import { useState } from "react";
import { FiCheck, FiCopy, FiDownload, FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/config/site";
import { PROFILE_DATA } from "@/data/profile";
import { SOCIAL_LINKS } from "@/data/socials";
import type { SocialLink } from "@/types";

const ICON_MAP: Record<SocialLink["id"], typeof FiGithub> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  telegram: FiSend,
  email: FiMail,
};

export function ContactInfo() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  return (
    <aside className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--highlight-top)]">
      <div className="space-y-5">
        <div>
          <span className="font-mono text-xs tracking-wider uppercase text-[var(--text-muted)]">
            Direct Email
          </span>
          <div className="mt-1.5 flex items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="truncate text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
            >
              {PROFILE_DATA.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-[var(--text-on-accent)]"
            >
              {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>

        <div>
          <span className="font-mono text-xs tracking-wider uppercase text-[var(--text-muted)]">
            Phone
          </span>
          <a
            href={`tel:${PROFILE_DATA.phone.replace(/\s+/g, "")}`}
            className="mt-1 block text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
          >
            {PROFILE_DATA.phone}
          </a>
        </div>

        <div>
          <span className="font-mono text-xs tracking-wider uppercase text-[var(--text-muted)]">
            Location
          </span>
          <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
            {PROFILE_DATA.location} · {PROFILE_DATA.timezone}
          </p>
        </div>
      </div>

      <div className="space-y-4 border-t border-[var(--border-hairline)] pt-5">
        <div className="flex flex-wrap items-center gap-2">
          {SOCIAL_LINKS.map((link) => {
            const Icon = ICON_MAP[link.id];
            return (
              <a
                key={link.id}
                href={link.href}
                target={link.id === "email" ? undefined : "_blank"}
                rel={link.id === "email" ? undefined : "noopener noreferrer"}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                <Icon size={14} />
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>

        {SITE_CONFIG.features.showCvDownload && (
          <Button
            href={PROFILE_DATA.cvUrl}
            download
            variant="secondary"
            className="w-full"
          >
            <FiDownload size={16} />
            <span>Download CV</span>
          </Button>
        )}
      </div>
    </aside>
  );
}
