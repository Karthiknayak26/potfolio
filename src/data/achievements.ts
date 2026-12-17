import type { Achievement, Activity, Certification } from "@/types";

export const achievements: Achievement[] = [
  {
    id: "comedkares",
    title: "First Runner-up",
    subtitle: "Social Innovation Through Field Visit · Comedkares, Mangalore",
    icon: "trophy",
    color: "text-primary",
  },
  {
    id: "greenmind",
    title: "First Runner-up",
    subtitle: "Pioneering Sustainable AI Innovation · GreenMind Hackathon, Bangalore",
    icon: "trophy",
    color: "text-secondary",
  },
  {
    id: "ieee",
    title: "IEEE Member",
    subtitle: "Technical events and student-led sessions · SMVITM · 2022",
    icon: "globe",
    color: "text-accent",
  },
];

export const activities: Activity[] = [
  {
    id: "ieee-member",
    label: "IEEE Member",
    detail: "2022 · SMVITM",
  },
  {
    id: "tech-talks",
    label: "Technical talks & student-led sessions",
    detail: "Participated in internal and national-level events",
  },
  {
    id: "hackathons",
    label: "Hackathons & innovation competitions",
    detail: "Internal and national-level participation",
  },
];

export const certifications: Certification[] = [
  {
    id: "html-css",
    name: "HTML5 & CSS3 Web Development",
    provider: "Code with Mosh",
  },
  {
    id: "cybersecurity",
    name: "Introduction to Cybersecurity",
    provider: "Cisco",
  },
  {
    id: "python-everybody",
    name: "Programming for Everybody",
    provider: "University of Michigan",
  },
];
