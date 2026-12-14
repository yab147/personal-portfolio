import { useState, type ChangeEvent, type FormEvent } from "react";
import { FiSend } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { sendContactMessage } from "@/services/contactService";
import type { ContactPayload } from "@/types";
import { cn } from "@/utils/cn";
import { validateContactForm } from "@/utils/validators";

const INITIAL_FORM: ContactPayload = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [formData, setFormData] = useState<ContactPayload>(INITIAL_FORM);
  const [invalidField, setInvalidField] = useState<keyof ContactPayload | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const key = name as keyof ContactPayload;
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (invalidField === key) setInvalidField(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);

    if (!validation.valid) {
      setInvalidField(validation.field ?? null);
      setStatus({ type: "error", text: validation.error ?? "Please check your input." });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const result = await sendContactMessage(formData);
      setStatus({ type: "success", text: result.message });
      setFormData(INITIAL_FORM);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to send message.";
      setStatus({ type: "error", text: message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-input)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--highlight-top)]"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-sm font-medium text-[var(--text-primary)]">
            Your Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="Jane Doe"
            value={formData.name}
            onChange={handleChange}
            className={cn(inputBase, invalidField === "name" && "border-[var(--status-error)]")}
            required
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--text-primary)]">
            Your Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="jane@company.com"
            value={formData.email}
            onChange={handleChange}
            className={cn(inputBase, invalidField === "email" && "border-[var(--status-error)]")}
            required
          />
        </div>
      </div>

      <div className="mt-4 space-y-1.5">
        <label htmlFor="contact-subject" className="block text-sm font-medium text-[var(--text-primary)]">
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          placeholder="Engineering role or project inquiry"
          value={formData.subject}
          onChange={handleChange}
          className={inputBase}
        />
      </div>

      <div className="mt-4 space-y-1.5">
        <label htmlFor="contact-message" className="block text-sm font-medium text-[var(--text-primary)]">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Tell me about your project, team, or timeline..."
          value={formData.message}
          onChange={handleChange}
          className={cn(
            inputBase,
            "resize-y",
            invalidField === "message" && "border-[var(--status-error)]"
          )}
          required
        />
      </div>

      <Button type="submit" disabled={isSubmitting} className="mt-5 w-full">
        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
        <FiSend size={15} />
      </Button>

      {status && (
        <div
          role="status"
          aria-live="polite"
          className={cn(
            "mt-4 rounded-xl border px-4 py-3 text-sm font-medium",
            status.type === "success"
              ? "border-[var(--status-emerald)]/30 bg-[var(--status-emerald-soft)] text-[var(--status-emerald)]"
              : "border-[var(--status-error)]/30 bg-[var(--status-error-soft)] text-[var(--status-error)]"
          )}
        >
          {status.text}
        </div>
      )}
    </form>
  );
}
