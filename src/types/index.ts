export type ThemeMode = "dark" | "light";

export interface NavItem {
  id: string;
  label: string;
}

export interface SocialLink {
  id: "github" | "linkedin" | "telegram" | "email";
  label: string;
  href: string;
  handle: string;
}

export interface HeroProfile {
  eyebrow: string;
  headline: string;
  nameLine: string;
  subtext: string;
  primaryCta: string;
  secondaryCta: string;
  availabilityBadge: string;
  stackLine: string;
  portrait: string;
  portraitAlt: string;
}

export interface AboutProfile {
  lead: string;
  paragraphs: string[];
  atAGlance: string[];
}

export interface ProfileData {
  brandPrefix: string;
  brandSuffix: string;
  fullName: string;
  location: string;
  timezone: string;
  email: string;
  phone: string;
  cvUrl: string;
  hero: HeroProfile;
  about: AboutProfile;
}

export interface ExperienceEntry {
  id: string;
  type: "education" | "experience";
  title: string;
  organization: string;
  location: string;
  period: string;
  status?: string;
  summary: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  problem: string;
  built: string;
  stack: string[];
  codeUrl: string;
  liveUrl?: string;
  image: string;
  imageAlt: string;
  outcome?: string;
}

export interface SkillItem {
  name: string;
  level?: number;
}

export interface SkillGroupData {
  id: string;
  category: string;
  usageNote: string;
  items: SkillItem[];
}

export interface CredentialItem {
  id: string;
  title: string;
  subtitle: string;
  issuer: string;
  awardedDate: string;
  certificateId: string;
  signatories: Array<{ name: string; role: string }>;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResult {
  ok: boolean;
  message: string;
}
