import type { ContactPayload } from "@/types";

export interface ValidationResult {
  valid: boolean;
  field?: keyof ContactPayload;
  error?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(payload: ContactPayload): ValidationResult {
  if (!payload.name.trim()) {
    return { valid: false, field: "name", error: "Please enter your name." };
  }

  if (!EMAIL_PATTERN.test(payload.email.trim())) {
    return {
      valid: false,
      field: "email",
      error: "Please enter a valid email address.",
    };
  }

  if (!payload.message.trim() || payload.message.trim().length < 10) {
    return {
      valid: false,
      field: "message",
      error: "Please include a brief message (at least 10 characters).",
    };
  }

  return { valid: true };
}
