import type { ProjectItem } from "@/types";

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "hospital-management",
    title: "Hospital Management System",
    category: "Desktop / Enterprise",
    problem:
      "Paper-based patient logs and manual appointment tracking create lookup delays and scheduling conflicts across hospital departments.",
    built:
      "Structured healthcare management software handling patient records, doctor-patient appointment scheduling, and departmental staff administration backed by a relational MySQL database.",
    stack: ["Java", "MySQL"],
    codeUrl: "https://github.com/wegen-jr/java-project",
    image: "/assets/HMS.jpg",
    imageAlt: "Hospital Management System interface preview",
    // outcome: "", // Optional: add a real metric when available
  },
  {
    id: "hotel-management",
    title: "Hotel Management System",
    category: "Web Application",
    problem:
      "Front-desk teams need real-time visibility into room availability and guest stay history without fragmented spreadsheets.",
    built:
      "Full-stack hospitality platform streamlining room reservations, centralized guest profiles, and role-scoped staff management with real-time database synchronization.",
    stack: ["React", "Supabase", "Tailwind CSS"],
    codeUrl: "https://github.com/yab147/hotel-management-system",
    liveUrl: "https://hotel-management-system-eosin-six.vercel.app",
    image: "/assets/Hotel.jpg",
    imageAlt: "Hotel Management System interface preview",
    // outcome: "", // Optional: add a real metric when available
  },
  {
    id: "restaurant-management",
    title: "Restaurant Management System",
    category: "Full-Stack ERP",
    problem:
      "Disconnected kitchen tickets, manual stock counts, and static shift rosters slow down daily restaurant operations.",
    built:
      "End-to-end restaurant operations platform coordinating live order processing, recipe-linked inventory tracking, and staff scheduling over a normalized MySQL schema.",
    stack: ["Node.js", "React", "Express", "MySQL"],
    codeUrl: "https://github.com/yab147/Restaurant-Management-system",
    image: "/assets/Restaurant.jpg",
    imageAlt: "Restaurant Management System interface preview",
    // outcome: "", // Optional: add a real metric when available
  },
];
