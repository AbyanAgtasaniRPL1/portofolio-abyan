export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  image: string;
  githubUrl: string;
  liveUrl: string;
}

export interface SkillItem {
  name: string;
  shortName: string;
  group: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period?: string;
  description: string;
  kind: "work" | "certification";
}

export interface EducationItem {
  degree: string;
  institution: string;
  detail?: string;
}

export interface PortfolioProfile {
  name: string;
  email: string;
  cvUrl: string;
  githubUrl: string;
  linkedInUrl: string;
  whatsappUrl: string;
  introduction: string;
  education: EducationItem[];
}
