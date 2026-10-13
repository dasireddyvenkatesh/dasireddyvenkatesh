export type ProjectCategory =
  | "Web Application"
  | "Android App"
  | "Website"
  | "AI & Cloud"
  | "Personal Project";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  image?: string;
  featured: boolean;
  links: {
    live?: string;
    repository?: string;
    playStore?: string;
    privacyPolicy?: string;
    support?: string;
  };
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
  technologies: string[];
}
