export type ContactLink = {
  label: string;
  value: string;
  href?: string;
  copyValue?: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  period: string;
  summary: string;
  role: string;
  impact: string;
  responsibilities: string[];
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  featured: boolean;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  summary: string;
  bullets: string[];
};

export type EducationItem = {
  school: string;
  degree: string;
  period: string;
  detail: string;
};

export type CertificationItem = {
  title: string;
  issuer: string;
  detail?: string;
  href?: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  intro: string;
  narrative: string;
  quickFacts: string[];
  contact: ContactLink[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  awards: string[];
  skills: SkillGroup[];
  projects: Project[];
};
