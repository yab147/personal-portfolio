import { FiAward, FiCalendar, FiHash, FiMaximize2 } from "react-icons/fi";
import { Badge } from "@/components/ui/Badge";
import { LuxuryCard } from "@/components/ui/LuxuryCard";
import type { CredentialItem } from "@/types";

export interface CertificateCardProps {
  credential: CredentialItem;
  onInspect: (credential: CredentialItem) => void;
}

export function CertificateCard({ credential, onInspect }: CertificateCardProps) {
  return (
    <LuxuryCard maxTilt={3.5}>
      <article className="grid grid-cols-1 lg:grid-cols-12">
        <button
          type="button"
          onClick={() => onInspect(credential)}
          aria-label={`Enlarge ${credential.title} — ${credential.subtitle}`}
          className="group relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-left lg:col-span-5 lg:border-r lg:border-b-0"
        >
          <div className="relative h-full w-full overflow-hidden rounded-xl border border-[var(--accent-gold)]/30 shadow-lg">
            <img
              src={credential.image}
              alt={credential.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <span className="absolute right-6 bottom-6 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-header)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] backdrop-blur-md transition-colors group-hover:border-[var(--accent-gold)]">
            <FiMaximize2 size={13} />
            <span>Click to enlarge</span>
          </span>
        </button>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div>
            <Badge
              tone="neutral"
              className="mb-3 border-[var(--accent-gold)]/35 bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]"
            >
              <FiAward size={13} />
              <span>Workshop Completion Certificate</span>
            </Badge>

            <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              {credential.title}
            </h3>
            <p className="mt-1 text-base font-medium text-[var(--accent-primary)]">
              {credential.subtitle} · {credential.issuer}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {credential.summary}
            </p>

            <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-2">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <FiCalendar size={14} className="text-[var(--accent-gold)]" aria-hidden="true" />
                <dt className="sr-only">Awarded Date</dt>
                <dd>Awarded: {credential.awardedDate}</dd>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
                <FiHash size={14} className="text-[var(--accent-gold)]" aria-hidden="true" />
                <dt className="sr-only">Certificate ID</dt>
                <dd>ID: {credential.certificateId}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-muted)]">
            Signed by{" "}
            {credential.signatories.map((sig, i) => (
              <span key={sig.name}>
                <strong className="font-medium text-[var(--text-secondary)]">{sig.name}</strong> (
                {sig.role}){i < credential.signatories.length - 1 ? " and " : "."}
              </span>
            ))}
          </div>
        </div>
      </article>
    </LuxuryCard>
  );
}
