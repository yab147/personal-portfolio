import type { SkillGroupData } from "@/types";

export const SKILL_GROUPS: SkillGroupData[] = [
  {
    id: "frontend",
    category: "Frontend",
    usageNote: "Component-driven interfaces, responsive layouts, and accessible state flows.",
    items: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 82 },
      { name: "JavaScript", level: 90 },
      { name: "HTML/CSS", level: 92 },
      { name: "Tailwind CSS", level: 88 },
    ],
  },
  {
    id: "backend",
    category: "Backend",
    usageNote: "REST APIs, authentication, validation middleware, and business logic.",
    items: [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 84 },
      { name: "Java", level: 82 },
      { name: "PHP", level: 78 },
      { name: "Python", level: 75 },
    ],
  },
  {
    id: "databases",
    category: "Databases",
    usageNote: "Normalized relational schemas, queries, and managed cloud data layers.",
    items: [
      { name: "MySQL", level: 88 },
      { name: "PostgreSQL", level: 80 },
      { name: "MongoDB", level: 78 },
      { name: "Supabase", level: 82 },
    ],
  },
  {
    id: "tooling",
    category: "Tooling",
    usageNote: "Version control, Unix workflows, and daily engineering environments.",
    items: [
      { name: "Git", level: 88 },
      { name: "Linux", level: 82 },
      { name: "VS Code", level: 92 },
    ],
  },
];
