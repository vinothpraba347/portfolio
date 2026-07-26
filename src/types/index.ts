export interface NavLink {
  label: string;
  href: string;
  icon: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  tech: string[];
  overview: string;
  problem: string;
  contribution: string[];
  architecture: string;
  technologies: string[];
  challenges: string[];
  impact: string[];
  timeline: string;
}

export interface Skill {
  name: string;
  category: string;
  experience: string;
  projectsUsed: string[];
  confidence: number;
  description: string;
  connections: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface AITool {
  name: string;
  icon: string;
  capabilities: string[];
  description: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface CommandItem {
  id: string;
  label: string;
  shortcut?: string;
  icon: string;
  action: () => void;
  group: string;
}
