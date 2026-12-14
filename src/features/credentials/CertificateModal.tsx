import { Modal } from "@/components/ui/Modal";
import type { CredentialItem } from "@/types";

export interface CertificateModalProps {
  credential: CredentialItem | null;
  onClose: () => void;
}

export function CertificateModal({ credential, onClose }: CertificateModalProps) {
  return (
    <Modal
      isOpen={credential !== null}
      onClose={onClose}
      title={credential ? `${credential.title} — ${credential.subtitle}` : "Certificate"}
    >
      {credential && (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
            <img
              src={credential.image}
              alt={credential.imageAlt}
              className="h-auto w-full object-contain"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
            <span>
              Issuer: <strong className="text-[var(--text-primary)]">{credential.issuer}</strong> ·{" "}
              Awarded: {credential.awardedDate}
            </span>
            <span className="font-mono">ID: {credential.certificateId}</span>
          </div>
        </div>
      )}
    </Modal>
  );
}
