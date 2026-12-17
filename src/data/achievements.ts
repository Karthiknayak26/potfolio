import type { Achievement, Activity } from "@/types";

export const achievements: Achievement[] = [
  {
    id: "comedkares",
    title: "First Runner-up",
    event: "Comedkares · Mangalore",
    subtitle: "Social Innovation Through Field Visit — recognized for practical problem-solving grounded in field research.",
    icon: "trophy",
  },
  {
    id: "greenmind",
    title: "First Runner-up",
    event: "GreenMind Hackathon · Bangalore",
    subtitle: "Pioneering Sustainable AI Innovation — built and pitched an AI-driven sustainability solution.",
    icon: "trophy",
  },
  {
    id: "ieee",
    title: "IEEE Member",
    event: "SMVITM · 2022",
    subtitle: "Active participation in technical events, engineering workshops, and student-led sessions.",
    icon: "globe",
  },
];

export const activities: Activity[] = [
  {
    id: "hackathons",
    label: "Hackathons & Innovation Competitions",
    detail: "Two First Runner-up finishes across regional and national-level engineering hackathons.",
  },
  {
    id: "tech-talks",
    label: "Technical Talks & Student-Led Sessions",
    detail: "Participated in and contributed to internal and inter-collegiate engineering events.",
  },
  {
    id: "ieee-member",
    label: "IEEE Student Member",
    detail: "2022 · SMVITM chapter technical programming and peer collaboration.",
  },
];
