export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  githubUrl: string;
  summary: string;
  technologies: string[];
  keyCapabilities: string[];
  securityHighlights: {
    title: string;
    description: string;
  }[];
  architectureSteps: {
    step: string;
    label: string;
    desc: string;
  }[];
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location?: string;
  period: string;
  type: 'Training & Practice' | 'Internship';
  points: string[];
  tags: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  status: 'In Progress' | 'Completed';
  focus: string;
  badgeCode: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  description: string;
  highlights: string[];
}
