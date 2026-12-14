import type { NavItem } from "@/types";

export const SITE_CONFIG = {
  title: "Yeabsira.dev — Computer Science Student & Software Developer",
  description:
    "Yeabsira Eskinder — Computer Science student at Dire Dawa University and full-stack software developer building management systems, web applications, and reliable backend systems.",
  url: "https://kiyaportfolio.netlify.app",
  author: "Yeabsira Eskinder",
  copyrightYear: 2026,
  features: {
    enableReducedMotionSupport: true,
    showCvDownload: true,
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Selected Work" },
  { id: "expertise", label: "Expertise" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];
