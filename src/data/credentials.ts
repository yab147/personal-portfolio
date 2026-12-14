import type { CredentialItem } from "@/types";

export const CREDENTIALS_DATA: CredentialItem[] = [
  {
    id: "siltawi-web-dev-2026",
    title: "Certificate of Professional Achievement",
    subtitle: "Web Development Workshop",
    issuer: "Siltawi",
    awardedDate: "July 16, 2026",
    certificateId: "SLT-WD-2606-A7C4E2",
    signatories: [
      { name: "Abel Berhanu", role: "Lead Instructor / CTO, Siltawi" },
      { name: "Addisu Hailemariam", role: "CEO, Siltawi" },
    ],
    summary:
      "Workshop completion certificate covering the modern web development lifecycle, real-world engineering workflows, and building, deploying, and optimizing digital products with modern stacks and AI.",
    image: "/assets/certificate.jpg",
    imageAlt:
      "Certificate of Professional Achievement for Web Development Workshop awarded by Siltawi to Yeabsira Eskinder",
  },
];
