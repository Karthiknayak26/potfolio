export type SocialLink = {
  label: string;
  url: string;
  icon: string;
};

export type Profile = {
  name: string;
  tagline: string;
  description: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  educationStatus: string;
  image: string;
  imageAlt: string;
};

export type EducationItem = {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: "completed" | "pursuing";
  field: string;
  cgpa?: string;
  highlights: string[];
};

export type ExperienceItem = {
  id: string;
  role: string;
  type: string;
  location: string;
  period: string;
  status: string;
  description: string;
  details: string[];
  tags: string[];
  ongoing: boolean;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: string;
  description: string;
  problemStatement: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  tech: string[];
  highlights: string[];
  github?: string;
  live?: string;
  featured: boolean;
};

export type SkillCategory = {
  id: string;
  label: string;
  icon: string;
  color: string;
  items: string[];
};

export type Achievement = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
};

export type Activity = {
  id: string;
  label: string;
  detail: string;
};

export type Certification = {
  id: string;
  name: string;
  provider: string;
};

export type JourneyItem = {
  id: string;
  title: string;
  description: string;
  period: string;
};
