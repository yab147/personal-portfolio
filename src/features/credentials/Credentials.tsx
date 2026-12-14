import { useState } from "react";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { CREDENTIALS_DATA } from "@/data/credentials";
import { CertificateCard } from "@/features/credentials/CertificateCard";
import { CertificateModal } from "@/features/credentials/CertificateModal";
import type { CredentialItem } from "@/types";

export function Credentials() {
  const [selected, setSelected] = useState<CredentialItem | null>(null);

  return (
    <Section
      id="credentials"
      kicker="05 / CREDENTIALS"
      title="Credentials"
      subtitle="Verified workshop completion and continuing technical training."
    >
      <div className="space-y-6">
        {CREDENTIALS_DATA.map((credential, index) => (
          <MotionReveal key={credential.id} delay={index * 0.08}>
            <CertificateCard credential={credential} onInspect={setSelected} />
          </MotionReveal>
        ))}
      </div>

      <CertificateModal credential={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
