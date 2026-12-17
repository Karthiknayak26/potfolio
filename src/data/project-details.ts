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
  "ecommerce-shop-platform": {
    objectives: [
      "Provide customers with a responsive storefront to browse products, search the catalog, manage a cart, and place COD orders.",
      "Give administrators a dedicated dashboard to manage products, orders, inventory, analytics, and customer feedback.",
      "Separate storefront and admin workflows cleanly while sharing a unified backend and database.",
    ],
    architecture: [
      "Customer Storefront: React frontend for catalog browsing, search, cart state, and COD checkout.",
      "Admin Dashboard: dedicated React interface for inventory, order fulfillment, analytics, and feedback moderation.",
      "Backend API: Node.js and Express REST services handling auth, products, orders, and reporting.",
      "Database: MongoDB storing catalog items, user accounts, orders, and feedback.",
    ],
    hardware: ["Cloud web hosting for storefront, admin dashboard, and API services"],
    software: ["MongoDB", "Express", "React", "Node.js", "Razorpay"],
    dataset: ["Product catalog and inventory records", "Customer cart and order histories", "Sales analytics and feedback entries"],
    challenges: [
      "Keeping inventory counts consistent across concurrent cart checkouts and admin edits.",
      "Designing clear workflows for both customers and store administrators.",
      "Handling cold starts and responsive feedback on free-tier cloud hosting.",
    ],
    roadmap: [
      "Expand analytics charts and low-stock alerting in the admin dashboard.",
      "Add order status notifications for customers.",
    ],
    future: [
      "Role-based multi-admin permissions.",
      "Automated invoice generation for completed orders.",
    ],
    note: "Live demos available for both the Customer Storefront and Admin Dashboard.",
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
      "Model: PyTorch CNN classifier with four output classes (blood-group labels).",
      "Interface: Flask web app (/predict_blood_group) for uploading and classifying images.",
    ],
    hardware: ["CPU/GPU workstation for training; any device for Flask inference"],
    software: ["Python", "PyTorch", "OpenCV", "Flask"],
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
      "Enable verified voter authentication for student council and campus elections.",
      "Provide a simple vote-casting workflow with one-vote-per-voter enforcement.",
      "Give administrators a dashboard to manage elections and track results.",
    ],
    architecture: [
      "Frontend: HTML/CSS/JavaScript client interface.",
      "Backend: Framework-free PHP 8.2 on Apache handling authentication, voting, and admin logic.",
      "Database: MariaDB storing voters, candidates, votes, and election metadata.",
    ],
    hardware: ["Apache web server running PHP 8.2 and MariaDB"],
    software: ["PHP 8.2", "Apache", "MariaDB", "HTML", "CSS", "JavaScript"],
    dataset: ["Voter registration records", "Candidate and election metadata", "Cast votes with audit trail"],
    challenges: [
      "Preventing double voting and session tampering.",
      "Securing voter verification and session handling without a framework.",
      "Maintaining vote secrecy while ensuring transparent result tallies.",
    ],
    roadmap: [
      "Add end-to-end verifiability for cast votes.",
      "Improve admin election-management features.",
      "Harden authentication and session security.",
    ],
    future: [
      "Audit log export for election observers.",
      "Mobile-friendly responsive interface.",
    ],
    note: "A prototype voting platform designed for student council / campus election demonstrations — not a production election system.",
  },
};
