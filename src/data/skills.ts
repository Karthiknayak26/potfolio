import type { SkillCategory } from "@/types";

export const skills: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    icon: "code-2",
    items: ["Python", "JavaScript", "C", "Java"],
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    icon: "cpu",
    items: ["Scikit-learn", "Pandas", "YOLO", "TensorFlow", "OpenCV"],
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: "monitor",
    items: ["React", "Next.js", "HTML", "CSS"],
  },
  {
    id: "backend",
    label: "Backend",
    icon: "server",
    items: ["Node.js", "Express"],
  },
  {
    id: "database",
    label: "Database",
    icon: "database",
    items: ["MongoDB", "MySQL"],
  },
  {
    id: "embedded",
    label: "Hardware & Embedded",
    icon: "microchip",
    items: ["Arduino", "Raspberry Pi", "ESP32-CAM"],
  },
  {
    id: "tools",
    label: "Tools & Workflow",
    icon: "settings",
    items: ["Git", "Postman", "Figma", "Streamlit", "Pytest"],
  },
];

export const skillIntro =
  "A practical toolkit across AI and machine learning, full-stack web engineering, databases, and embedded robotics.";
