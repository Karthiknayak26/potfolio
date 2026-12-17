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
    imageAlt: "Autonomous arecanut harvesting robot concept",
    tech: ["Raspberry Pi 4", "ESP32-CAM", "Python", "OpenCV", "Embedded C", "Motor Control"],
    highlights: [
      "Agricultural automation for safer harvesting",
      "Computer vision-based arecanut and pest detection",
      "Raspberry Pi 4 and ESP32-CAM embedded sensing",
      "Sensor-driven motor control and robotic arm research",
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
    imageAlt: "Government scheme recommender interface",
    tech: ["Python", "Scikit-learn", "Pandas", "Streamlit", "Pytest"],
    highlights: [
      "16-scheme registry modeled across 31 farmer attributes",
      "Rule-based eligibility engine for Karnataka subsidy schemes",
      "Gradient-boosted ranking model evaluated against a rule-based baseline",
      "Streamlit interface with Pytest test coverage",
    ],
    live: "https://karnataka-scheme-recommender.streamlit.app/",
    demoLinks: [
      {
        label: "Live Web App",
        url: "https://karnataka-scheme-recommender.streamlit.app/",
        description: "Karnataka Farmer Subsidy Recommender on Streamlit Community Cloud",
      },
    ],
    demoNote: "Hosted on Streamlit Community Cloud — may take ~20 seconds to wake after inactivity.",
    featured: true,
  },
  {
    slug: "ecommerce-shop-platform",
    title: "Full-Stack E-Commerce Storefront & Admin Dashboard",
    category: "Full-Stack Development",
    status: "Completed",
    description:
      "A full-stack e-commerce platform with a customer storefront for browsing, cart management, and COD orders alongside an admin dashboard for inventory and analytics.",
    problemStatement:
      "Small businesses need an end-to-end storefront for customers to browse products and place orders seamlessly, paired with an administrative dashboard to manage inventory, orders, and customer feedback in one place.",
    longDescription:
      "Built as a two-part web platform comprising a Customer Storefront (product browsing, catalog search, cart management, and COD order placement) and an Admin Dashboard (product, order, inventory, analytics, and customer feedback management).",
    imageAlt: "E-commerce storefront and admin dashboard",
    tech: ["MongoDB", "Express", "React", "Node.js", "Razorpay"],
    highlights: [
      "Customer storefront with catalog search, cart, and COD checkout",
      "Admin dashboard for products, orders, inventory, and analytics",
      "Customer feedback tracking and order lifecycle management",
    ],
    live: "https://shop-frontend-ns7z.onrender.com",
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
    demoNote: "Hosted on Render's free tier — initial load may take ~1 minute after inactivity.",
    featured: false,
  },
  {
    slug: "fingerprint-blood-group-cnn",
    title: "Blood Group Prediction from Fingerprints using CNN",
    category: "Deep Learning · Computer Vision",
    status: "Experimental Academic Prototype",
    description:
      "An experimental CNN-based academic prototype built with PyTorch and Flask exploring fingerprint image classification into four blood-group labels.",
    problemStatement:
      "Can fingerprint ridge patterns correlate with blood group? This research prototype investigates the hypothesis using image classification, without making any clinical claims.",
    longDescription:
      "IMPORTANT: This is an experimental academic prototype. It is NOT a clinically validated diagnostic method and must not be presented as a medical tool or relied upon for any health-related decisions. Built with a custom fingerprint dataset, image preprocessing, data augmentation, and a PyTorch CNN classifier served via a Flask interface.",
    imageAlt: "Fingerprint CNN classification interface",
    tech: ["Python", "PyTorch", "OpenCV", "Flask"],
    highlights: [
      "PyTorch CNN-based fingerprint image classification across four classes",
      "Custom dataset with preprocessing and augmentation pipeline",
      "Flask web app (/predict_blood_group) for sample image inference",
      "Experimental research prototype — not clinically validated",
    ],
    live: "https://blood-group-prediction-dh3r.onrender.com/predict_blood_group",
    demoLinks: [
      {
        label: "Live Demo",
        url: "https://blood-group-prediction-dh3r.onrender.com/predict_blood_group",
        description: "Upload a fingerprint image directly at /predict_blood_group",
      },
    ],
    demoNote:
      "Hosted on Render's free tier: sleeps after 15 minutes of inactivity and takes ~1 minute to wake on the first request; visit /predict_blood_group to upload an image directly.",
    featured: false,
  },
  {
    slug: "online-voting-system",
    title: "Online Voting System",
    category: "Full-Stack Development",
    status: "Completed",
    description:
      "A web-based online voting demo built with PHP 8.2, Apache, and MariaDB (no framework), designed for student council and campus elections.",
    problemStatement:
      "Conducting student council and campus elections requires verified voter authentication, single-vote enforcement, and transparent result tracking for administrators.",
    longDescription:
      "A framework-free web-based online voting demo built with PHP 8.2, Apache, and MariaDB, featuring voter authentication, vote casting, and an administrative dashboard for managing campus elections and tracking results.",
    imageAlt: "Online voting system interface",
    tech: ["PHP 8.2", "Apache", "MariaDB", "HTML", "CSS", "JavaScript"],
    highlights: [
      "Built with PHP 8.2, Apache, and MariaDB without a framework",
      "Designed for student council and campus elections",
      "Single-vote-per-voter casting workflow and admin result dashboard",
    ],
    live: "https://online-voting-syatem.onrender.com",
    demoLinks: [
      {
        label: "Live Demo",
        url: "https://online-voting-syatem.onrender.com",
        description: "Interactive campus election voting demo",
      },
    ],
    demoNote: "Hosted on Render's free tier — may take ~1 minute to wake after inactivity.",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
