import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ContactForm } from "@/features/contact/ContactForm";
import { ContactInfo } from "@/features/contact/ContactInfo";

export function Contact() {
  return (
    <Section
      id="contact"
      kicker="06 / CONTACT"
      title="Let's build something useful together."
      subtitle="Open to strong engineering roles and high-quality freelance or contract projects — remote or on-site."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <MotionReveal className="lg:col-span-5">
          <ContactInfo />
        </MotionReveal>

        <MotionReveal delay={0.08} className="lg:col-span-7">
          <ContactForm />
        </MotionReveal>
      </div>
    </Section>
  );
}
