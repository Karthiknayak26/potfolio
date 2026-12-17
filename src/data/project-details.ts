export type ProjectDetail = {
  objectives: string[];
  architecture: string[];
  hardware: string[];
  software: string[];
  dataset: string[];
  challenges: string[];
  roadmap: string[];
  future: string[];
  note?: string;
};

export const projectDetails: Record<string, ProjectDetail> = {
  "autonomous-arecanut-harvesting-robot": {
    objectives: [
      "Reduce dangerous manual climbing in arecanut plantations.",
      "Explore autonomous navigation and bunch detection using computer vision.",
      "Develop sensor-driven motor control for stable climbing and positioning.",
      "Research a harvesting-arm concept that avoids damaging the tree and nearby crops.",
    ],
    architecture: [
      "Edge sensing layer: ESP32-CAM captures visual data from the climbing platform.",
      "Control layer: Raspberry Pi 4 runs detection and motor-control logic.",
      "Actuation layer: sensor-driven motors drive climbing and harvesting mechanisms.",
      "Power layer: battery-powered system for field deployment.",
    ],
    hardware: ["Raspberry Pi 4", "ESP32-CAM", "DC/servo motors", "Motor drivers", "Power distribution board", "Structural climbing frame"],
    software: ["Python", "OpenCV for image processing", "Object-detection workflow", "Embedded C for motor control"],
    dataset: ["Custom arecanut bunch imagery collected from plantations", "Pest/disease reference images", "Preprocessing: resize, normalize, augment"],
    challenges: [
      "Navigating uneven tree trunks and avoiding pepper vines.",
      "Real-time detection under varying outdoor lighting.",
      "Designing a harvesting mechanism that doesn't damage nuts or tree.",
      "Power and thermal constraints on embedded hardware in the field.",
    ],
    roadmap: [
      "Complete vision dataset and baseline detection model.",
      "Integrate ESP32-CAM with Raspberry Pi control loop.",
      "Prototype and test motor-driven climbing on sample structures.",
      "Iterate harvesting-arm design around field constraints.",
      "Plan field-ready trials targeting 2028.",
    ],
    future: [
      "Field trials with planters and growers.",
      "Autonomous path planning and obstacle avoidance.",
      "Multi-robot coordination for larger plantations.",
      "Solar-assisted power for extended field operation.",
    ],
    note: "Presented as an ongoing engineering research initiative — not a completed commercial product. No completed testing results are claimed.",
  },
  "government-scheme-recommender": {
    objectives: [
      "Help Karnataka farmers discover potentially relevant government subsidy schemes.",
      "Reduce the gap between scheme eligibility and farmer awareness.",
      "Provide a transparent, rule-and-ML hybrid ranking of schemes.",
    ],
    architecture: [
      "Registry layer: 16 Karnataka schemes encoded with 31 attributes each.",
      "Eligibility engine: rule-based filtering against farmer profile attributes.",
      "Ranking layer: gradient-boosted model scores eligible schemes per farmer.",
      "Interface: Streamlit frontend for farmer-facing queries.",
    ],
    hardware: ["CPU / laptop or cloud instance for training and inference"],
    software: ["Python", "Scikit-learn", "Pandas", "Streamlit", "Pytest"],
    dataset: ["Farmer profile attributes (landholding, caste, crops, income, etc.)", "Scheme eligibility rules from Karnataka government sources"],
    challenges: [
      "Encoding heterogeneous scheme rules into a uniform attribute schema.",
      "Balancing rule-based eligibility with ML ranking.",
      "Handling missing or incomplete farmer profile data.",
    ],
    roadmap: [
      "Expand scheme registry beyond Karnataka.",
      "Add document-checklist and application-guidance generation.",
      "Deploy as a mobile-friendly farmer tool.",
    ],
    future: [
      "Multi-language interface for farmers.",
      "Integration with e-governance portals.",
      "Continuous retraining as scheme rules change.",
    ],
    note: "Evaluation: gradient-boosted ranker compared against a rule-based eligibility baseline across the 16-scheme Karnataka registry.",
  },
  "fingerprint-blood-group-cnn": {
    objectives: [
      "Explore whether fingerprint ridge patterns correlate with blood group labels.",
      "Build an end-to-end image classification pipeline (preprocessing → augmentation → CNN).",
      "Provide a Flask interface for inference on sample images.",
    ],
    architecture: [
      "Input layer: fingerprint images resized and normalized.",
      "Preprocessing: contrast enhancement, noise reduction, segmentation.",
      "Augmentation: rotation, scaling, flipping to expand the dataset.",
      "Model: CNN classifier with four output classes (blood-group labels).",
      "Interface: Flask web app for uploading and classifying images.",
    ],
    hardware: ["CPU/GPU workstation for training; any device for Flask inference"],
    software: ["Python", "TensorFlow", "OpenCV", "Flask"],
    dataset: ["Custom fingerprint image dataset (academic/research use)", "Blood-group label annotations per sample"],
    challenges: [
      "Limited dataset size for a medical-related classification task.",
      "Fingerprint image quality variation affecting features.",
      "Avoiding overfitting with augmentation and regularization.",
    ],
    roadmap: [
      "Expand and annotate a larger fingerprint dataset.",
      "Experiment with deeper architectures (ResNet-style).",
      "Publish methodology and reproducibility notes.",
    ],
    future: [
      "Cross-validation on independent datasets.",
      "Explainability via saliency maps.",
    ],
    note: "IMPORTANT: This is an experimental academic prototype. It is NOT a clinically validated diagnostic method and must not be used for any medical or health-related decisions.",
  },
  "online-voting-system": {
    objectives: [
      "Enable secure OTP-based voter authentication for small-scale elections.",
      "Provide a simple vote-casting workflow with one-vote-per-voter enforcement.",
      "Give administrators a dashboard to manage elections and track results.",
    ],
    architecture: [
      "Frontend: HTML/CSS/JavaScript client interface.",
      "Backend: PHP server handling authentication, voting and admin logic.",
      "Database: MySQL storing voters, candidates, votes and election metadata.",
      "Auth layer: OTP-based verification via phone/email.",
    ],
    hardware: ["Web server (Apache/Nginx) with PHP and MySQL"],
    software: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    dataset: ["Voter registration records", "Candidate and election metadata", "Cast votes with audit trail"],
    challenges: [
      "Preventing double voting and session tampering.",
      "Securing OTP delivery and verification.",
      "Maintaining vote secrecy while ensuring auditability.",
    ],
    roadmap: [
      "Add end-to-end verifiability for cast votes.",
      "Improve admin election-management features.",
      "Harden authentication and session security.",
    ],
    future: [
      "Blockchain-backed audit trail (exploratory).",
      "Mobile-friendly responsive interface.",
    ],
    note: "A prototype voting platform for educational/demonstration purposes — not a production election system.",
  },
};
