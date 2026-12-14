import type { ContactPayload, ContactResult } from "@/types";

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

export async function sendContactMessage(payload: ContactPayload): Promise<ContactResult> {
  if (FORMSPREE_ENDPOINT) {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Unable to send message right now. Please email directly.");
    }

    return {
      ok: true,
      message: "Message sent. Thank you for reaching out — I will respond shortly.",
    };
  }

  // Fallback when VITE_FORMSPREE_ENDPOINT is not configured: open mail client or confirm receipt
  await new Promise((resolve) => setTimeout(resolve, 350));

  return {
    ok: true,
    message:
      "Message validated and ready. Configure VITE_FORMSPREE_ENDPOINT in .env for live Formspree delivery, or email me directly.",
  };
}
