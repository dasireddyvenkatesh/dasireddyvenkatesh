import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "budget-planner",
    title: "Budget Planner",
    summary:
      "A personal budgeting application for tracking expenses and managing monthly spending.",
    description:
      "A budgeting application built around expense entry, transaction management, budgeting and data export.",
    category: "Android App",
    technologies: [".NET MAUI", "Blazor", "MudBlazor"],
    image: "/images/budget-planner.png",
    featured: true,
    links: {},
  },
  {
    slug: "xqare",
    title: "XQARE — Mentorship Hub",
    summary:
      "A mentorship platform for organizing learning and professional development.",
    description:
      "A mentorship-focused web application. Add verified features, architecture and project links before publishing.",
    category: "Web Application",
    technologies: [".NET", "Blazor", "PostgreSQL"],
    image: "/images/xqare.png",
    featured: true,
    links: {},
  },
];
