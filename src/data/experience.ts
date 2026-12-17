import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    id: "freelance-fullstack",
    role: "Freelance Full-Stack Developer",
    type: "Freelance",
    location: "Remote",
    period: "May 2024 – Present",
    status: "Ongoing",
    description:
      "Developed a full-stack e-commerce platform for a small business, handling the complete user journey from authentication to payments and order management.",
    details: [
      "Built user authentication, product catalogue and cart functionality",
      "Integrated Razorpay payment processing",
      "Built an administrative panel for product and order management",
      "Used the MERN stack (MongoDB, Express, React, Node.js)",
    ],
    tags: ["MERN", "Razorpay", "Auth", "Admin Panel"],
    ongoing: true,
    demoLinks: [
      {
        label: "Customer Storefront",
        url: "https://shop-frontend-ns7z.onrender.com",
        description: "Browse products, search catalog, manage cart, and place COD orders",
      },
      {
        label: "Admin Dashboard",
        url: "https://shop-admin-har7.onrender.com",
        description: "Manage products, orders, inventory, analytics, and customer feedback",
      },
    ],
  },
  {
    id: "robotics-engineer",
    role: "Independent Robotics Engineer",
    type: "Independent Engineering Initiative",
    location: "Manipal, Karnataka, India",
    period: "June 2025 – Present",
    status: "Ongoing",
    description:
      "Working on an autonomous arecanut harvesting robot to reduce dangerous manual climbing in plantations. An ongoing engineering initiative, not a completed commercial product.",
    details: [
      "Exploring an autonomous arecanut harvesting robot",
      "Agricultural automation to reduce dangerous manual climbing",
      "Working with Raspberry Pi 4 and ESP32-CAM",
      "Exploring computer vision for arecanut and pest detection",
      "Developing sensor-driven motor control and robotic arm concepts",
    ],
    tags: ["Raspberry Pi 4", "ESP32-CAM", "Computer Vision", "Agricultural Automation"],
    ongoing: true,
  },
];
