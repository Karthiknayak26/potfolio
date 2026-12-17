import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "autonomous-arecanut-harvesting-robot",
    title: "Autonomous Arecanut Harvesting Robot",
    category: "Agricultural Robotics",
    status: "Ongoing Initiative",
    description:
      "An ongoing engineering initiative focused on developing an autonomous robot capable of climbing arecanut trees and automating harvesting operations.",
    problemStatement:
      "Arecanut harvesting currently depends on dangerous manual climbing. Workers scale tall trees by hand, risking serious injury, while agricultural labour remains physically demanding and inconsistent. There is a need for a safer, automated alternative.",
    longDescription:
      "This initiative explores an autonomous, battery-powered system that can climb arecanut trees, detect nut bunches using computer vision, and assist with harvesting. It is presented as an active engineering research effort — not a finished commercial product — with development targeted toward real-world field trials by 2028.",
    image: "/images/projects/arecanut-robot.jpg",
    imageAlt: "Autonomous arecanut harvesting robot concept",
    tech: ["Raspberry Pi 4", "ESP32-CAM", "Python", "OpenCV", "Embedded C", "Motor Control"],
    highlights: [
      "Agricultural automation for safer harvesting",
      "Computer vision-based arecanut and pest detection",
      "Raspberry Pi 4 and ESP32-CAM embedded sensing",
      "Sensor-driven motor control",
      "Robotic harvesting arm research",
    ],
    featured: true,
  },
  {
    slug: "government-scheme-recommender",
    title: "Personalized Government Scheme Recommender for Farmers",
    category: "AI/ML Recommendation System",
    status: "Completed",
    description:
      "An intelligent recommendation platform designed to help Karnataka farmers identify potentially relevant government subsidy schemes.",
    problemStatement:
      "Karnataka farmers often miss out on government subsidy schemes because eligibility rules are fragmented, documents are hard to track, and application guidance is difficult to discover.",
    longDescription:
      "A personalized subsidy recommender with an eligibility engine covering a registry of 16 Karnataka government schemes and 31 farmer attributes. A gradient-boosted ranking model scores and ranks schemes for each farmer profile, evaluated against a rule-based baseline.",
    image: "/images/projects/scheme-recommender.jpg",
    imageAlt: "Government scheme recommender interface",
    tech: ["Python", "Scikit-learn", "Pandas", "Streamlit", "Pytest"],
    highlights: [
      "16-scheme registry with 31 attributes",
      "Eligibility engine for Karnataka subsidy schemes",
      "Gradient-boosted ranking model — NDCG@3: 0.899",
      "Rule-based baseline NDCG@3: 0.780",
      "Streamlit interface with Pytest coverage",
    ],
    github: undefined,
    live: undefined,
    featured: true,
  },
  {
    slug: "fingerprint-blood-group-cnn",
    title: "Blood Group Prediction from Fingerprints using CNN",
    category: "Deep Learning · Computer Vision",
    status: "Experimental Academic Prototype",
    description:
      "An experimental CNN-based academic prototype exploring fingerprint image classification into four blood-group labels.",
    problemStatement:
      "Can fingerprint ridge patterns correlate with blood group? This research prototype investigates the hypothesis using image classification, without making any clinical claims.",
    longDescription:
      "IMPORTANT: This is an experimental academic prototype. It is NOT a clinically validated diagnostic method and must not be presented as a medical tool or relied upon for any health-related decisions. Built with a custom fingerprint dataset, image preprocessing, data augmentation, and a CNN classifier with a Flask interface.",
    image: "/images/projects/fingerprint-cnn.jpg",
    imageAlt: "Fingerprint CNN classification interface",
    tech: ["Python", "TensorFlow", "OpenCV", "Flask"],
    highlights: [
      "CNN-based fingerprint image classification",
      "Four blood-group labels",
      "Custom dataset with preprocessing and augmentation",
      "Flask-based web interface",
      "Experimental research prototype — not clinically validated",
    ],
    github: undefined,
    live: undefined,
    featured: false,
  },
  {
    slug: "online-voting-system",
    title: "Online Voting System",
    category: "Full-Stack Development",
    status: "Completed",
    description:
      "A web-based voting platform with OTP-based authentication, vote casting and administrative result management.",
    problemStatement:
      "Conducting small-scale elections securely requires verified voter authentication, reliable vote capture, and transparent result tracking for administrators.",
    longDescription:
      "A web-based voting platform featuring OTP-based voter authentication, vote casting, and an administrative dashboard for managing elections and tracking results.",
    image: "/images/projects/voting-system.jpg",
    imageAlt: "Online voting system interface",
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    highlights: [
      "OTP-based authentication",
      "Vote casting workflow",
      "Admin dashboard for election management",
      "Result tracking and reporting",
    ],
    github: undefined,
    live: undefined,
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
