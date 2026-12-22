export type ProjectCategory =
  | "All"
  | "Full-Stack"
  | "SaaS / CRM"
  | "Healthcare"
  | "Mobile"
  | "E-Commerce"
  | "Web / Platform";

export interface ProjectLink {
  label: string;
  url: string;
  type: "live" | "admin" | "repo";
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  tags: Exclude<ProjectCategory, "All">[];
  summary: string;
  description: string;
  role: string;
  timeline: string;
  featured: boolean;
  previewVariant:
    | "gisl"
    | "legendehr"
    | "myusta"
    | "learnlocal"
    | "inventoryhq"
    | "gharplans"
    | "horizonxt"
    | "successpulse"
    | "muslimspouse"
    | "glohub"
    | "finchoice"
    | "propermit"
    | "ahm"
    | "lotuspro"
    | "default";
  accentColor: string;
  stack: string[];
  highlights: string[];
  metrics: ProjectMetric[];
  links: ProjectLink[];
  deployment?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  duration: string;
  track: "engineering" | "teaching";
  employment: "Full-time" | "Part-time" | "Internship";
  current?: boolean;
  summary: string;
  highlights: string[];
  stack?: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: "layers" | "smartphone" | "sparkles" | "server";
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  skills: {
    name: string;
    icon: string;
  }[];
  practices?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  badge: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
}

export interface MobileAppItem {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  role: string;
  platform: string;
  accentColor: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  caseStudySlug: string;
  screenBadge: string;
  screenItems: {
    label: string;
    value: string;
  }[];
}

export interface ResumeData {
  title: string;
  summary: string;
  skills: { label: string; items: string }[];
  experience: {
    role: string;
    company: string;
    location: string;
    period: string;
    bullets: string[];
  }[];
  projects: {
    name: string;
    description: string;
    url: string;
    stack: string;
    bullets: string[];
  }[];
  otherProjects: { name: string; text: string }[];
}
