import type { SkillCategory } from "@/types";

export const skills: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    icon: "code-2",
    color: "text-primary",
    items: ["Python", "JavaScript", "C", "Java"],
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: "monitor",
    color: "text-secondary",
    items: ["React", "Next.js", "HTML", "CSS"],
  },
  {
    id: "backend",
    label: "Backend",
    icon: "server",
    color: "text-accent",
    items: ["Node.js", "Express"],
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    icon: "cpu",
    color: "text-primary",
    items: ["Scikit-learn", "Pandas", "YOLO", "TensorFlow", "OpenCV"],
  },
  {
    id: "database",
    label: "Database",
    icon: "database",
    color: "text-secondary",
    items: ["MongoDB", "MySQL"],
  },
  {
    id: "embedded",
    label: "Hardware & Embedded",
    icon: "microchip",
    color: "text-accent",
    items: ["Arduino", "Raspberry Pi", "ESP32-CAM"],
  },
  {
    id: "tools",
    label: "Tools & Workflow",
    icon: "settings",
    color: "text-muted",
    items: ["Git", "Postman", "Figma", "Streamlit", "Pytest"],
  },
];

export const skillIntro =
  "A growing toolkit across application development, AI and machine learning, data, databases and embedded systems.";
