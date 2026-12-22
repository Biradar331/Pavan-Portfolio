export const personal = {
  name: "Pavan Biradar",
  title: "Entry-Level Software Engineer",
  subtitle: "Python · Django · REST APIs · SQL",
  email: "biradarpavan843@gmail.com",
  location: "Bengaluru, India",
  relocation: "Open to relocation",
  workModes: "On-site · Hybrid · Remote",
  rolesOpenTo:
    "Entry-Level Software Engineer · Python Developer · Backend Developer · Full Stack Developer",
  resumePath: "/resume/Resume.pdf",
  photoPath: "/images/profile.jpg",
};

/** Concise, recruiter-scannable about content */
export const aboutSummary =
  "Recent ETE graduate (2026, BIT Bengaluru) focused on Python backend development, Django, REST API integrations, and SQL-backed applications.";

export const bio = [
  `I'm Pavan Biradar, a recent B.E. graduate in Electronics and Telecommunication Engineering from Bangalore Institute of Technology (2026). My work centers on Python development, Django, REST API integrations, and SQL.`,
  `At EnsoMate Technologies, I contributed to Python API client integrations, asset mapping and normalization for HBOM inventory, Hugging Face repository integration for AI-BOM, certificate discovery components, and debugging Docker, Linux, and TLS issues. At KodNest Technologies, I built and shipped MealBuddy end to end using Django, MySQL, and REST-style views alongside AI-assisted tools (GitHub Copilot, Cursor).`,
  `Beyond internships, I maintain public GitHub repositories including Meal Buddy and a CNN/RNN Handwritten Mathematical Expression Recognition (HMER) system, and I'm seeking entry-level Software Engineer or Python Backend roles.`,
];

export const careerObjective = `To join an engineering team as an entry-level Software Engineer or Python Backend Developer where I can build reliable backend integrations and web services, debug production issues effectively, and keep growing through collaborative code reviews.`;

export const aboutHighlights = [
  { label: "Core stack", value: "Python · Django · REST APIs · MySQL" },
  { label: "Experience", value: "2 internships · 3 projects" },
  { label: "Education", value: "B.E. ETE · 2026 · 7.8 / 10" },
  { label: "Availability", value: "Immediate · Full-time" },
];

export const aboutFocusAreas = [
  "Python & Django backend development",
  "REST API integrations & authentication",
  "Docker, Linux & TLS troubleshooting",
  "SBOM, HBOM & AI-BOM workflows",
];

export const applyingFor =
  "Full-time · Entry-Level Software Engineer · Immediate availability";

export const softSkills = [
  "Communication",
  "Teamwork / Collaboration",
  "Problem solving",
  "Quick learner",
  "Time management",
  "Adaptability",
  "Critical thinking",
];

/** Categorized skills for the portfolio skills section */
export const skillCategories = [
  {
    id: "languages",
    title: "Languages & Libraries",
    icon: "code",
    accent: "blue",
    skills: ["Python", "SQL", "JavaScript", "HTML5", "CSS3", "Pandas", "NumPy"],
  },
  {
    id: "backend",
    title: "Backend & Frameworks",
    icon: "server",
    accent: "indigo",
    skills: ["Django", "REST APIs", "API Authentication", "React.js"],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "database",
    accent: "teal",
    skills: ["MySQL", "Oracle Database (basic)"],
  },
  {
    id: "dev-tools",
    title: "Tools & DevOps",
    icon: "tool",
    accent: "slate",
    skills: ["Git", "GitHub", "Docker", "Linux", "Postman"],
  },
  {
    id: "cloud",
    title: "Cloud & Deployment",
    icon: "cloud",
    accent: "sky",
    skills: ["AWS EC2", "AWS S3", "AWS IAM", "Amazon Lex", "Render"],
  },
  {
    id: "concepts",
    title: "Core Concepts",
    icon: "layout",
    accent: "violet",
    skills: [
      "OOP",
      "HTTP / HTTPS",
      "TLS/SSL Verification",
      "SBOM",
      "HBOM",
      "AI-BOM",
    ],
  },
  {
    id: "ai-tools",
    title: "AI / ML & GenAI",
    icon: "ai",
    accent: "purple",
    variant: "detailed",
    skills: [
      { name: "OpenAI API", description: "API-assisted workflows & integration" },
      { name: "Hugging Face", description: "Repository integration & model artifacts" },
      { name: "Prompt Engineering", description: "Structured prompts for AI workflows" },
      { name: "Generative AI", description: "Fundamentals & practical usage" },
      { name: "GitHub Copilot", description: "AI-assisted debugging & code review" },
      { name: "Cursor", description: "AI-powered development workflow" },
    ],
  },
];

/** @deprecated Use skillCategories — kept for backward compatibility if needed */
export const programmingLanguages = skillCategories[0].skills;
export const frameworks = {
  backend: skillCategories[1].skills,
  cloud: skillCategories[4].skills,
  concepts: skillCategories[5].skills,
};
export const tools = skillCategories[3].skills;
export const aiTools = skillCategories[6].skills;

export const education = {
  degree: {
    title: "Bachelor of Engineering (B.E.)",
    branch: "Electronics and Telecommunication Engineering (ETE)",
    college: "Bangalore Institute of Technology, Bengaluru",
    duration: "2022 – 2026",
    cgpa: "7.8 / 10",
    graduation: "June 2026",
    coursework: [
      "Object-Oriented Programming (OOP)",
      "Database Management Systems (DBMS)",
      "Web Technologies / Internet Programming",
      "Python Programming",
      "Machine Learning / AI",
      "Cloud Computing (Corizo EdTech)",
      "Software Engineering",
    ],
  },
  puc: {
    board: "Department of Pre-University Education, Karnataka",
    college: "Diamond Independent PU Science College, Bhalki, Bidar",
    stream: "PCMB",
    year: "2022",
    percentage: "76.5%",
  },
  tenth: {
    board: "Karnataka Secondary Education Examination Board (SSLC)",
    school: "Sri Khadkeshwar Vidhya Mandir, Bhalki, Bidar",
    year: "2020",
    percentage: "87.5%",
  },
};

export const internships = [
  {
    id: "ensomate",
    company: "EnsoMate Technologies Pvt. Ltd.",
    role: "Software Engineer Intern",
    type: "Internship",
    focus: "Backend & API Integrations",
    location: "Bengaluru, India",
    duration: "Sep 2026 – Dec 2026",
    period: "Sep 2026 – Dec 2026",
    description:
      "Worked on backend integrations for HBOM and AI-BOM workflows, certificate discovery components, and debugging TLS and Docker deployment issues.",
    highlights: [
      "Contributed to the Zoho ManageEngine AssetExplorer integration with EnsoMate's HBOM inventory by developing Python API client components, normalizing data, mapping assets, and supporting backend ingestion and testing",
      "Worked on Hugging Face repository integration for AI-BOM support, including token-based access and selective model artifact downloads, and contributed to backend components for GlobalSign Atlas CLM certificate discovery",
      "Investigated TLS certificate verification issues and troubleshot Docker deployment problems using application logs, configuration checks, and Linux networking commands",
    ],
    skills: [
      "Python",
      "REST APIs",
      "Docker",
      "Linux",
      "TLS/SSL",
      "HBOM",
      "AI-BOM",
      "Hugging Face",
    ],
  },
  {
    id: "kodnest",
    company: "KodNest Technologies Pvt. Ltd.",
    role: "Python Full Stack Development Intern",
    type: "Internship",
    focus: "Full-Stack Development",
    location: "Bengaluru, India",
    duration: "Feb 2026 – May 2026",
    period: "Feb 2026 – May 2026",
    description:
      "Built and shipped MealBuddy end to end using Python, Django, HTML, and CSS, with SQL-backed data models and REST-style views.",
    highlights: [
      "Built and shipped MealBuddy, a full stack web application (Python, Django, HTML, CSS), covering user authentication, product browsing, and cart management end to end",
      "Implemented SQL-backed data models and connected frontend-backend workflows via REST-style views, strengthening full request/response cycle understanding",
      "Used AI-assisted development tools (GitHub Copilot, Cursor) within an Agile-style workflow to speed up debugging, code review, and iterative feature delivery",
    ],
    skills: [
      "Python",
      "Django",
      "SQL",
      "HTML",
      "CSS",
      "REST APIs",
      "GitHub Copilot",
      "Cursor",
    ],
  },
];

export const projects = [
  {
    id: "hmer",
    category: "Machine Learning",
    featured: true,
    period: "Apr 2025 – Nov 2025",
    title: "Handwritten Mathematical Expression Recognition (HMER)",
    summary:
      "Production-style ML pipeline that converts handwritten math images into structured LaTeX using deep learning.",
    description:
      "Built an end-to-end HMER system for digitizing handwritten mathematical expressions. Designed preprocessing (normalization, denoising), CNN-based feature extraction (DenseNet-121), and attention-based sequence decoding to output LaTeX. Validated on the CROHME benchmark with focus on complex layouts including fractions and superscripts.",
    impact: [
      "End-to-end pipeline: image ingestion → model inference → LaTeX output",
      "Evaluated on CROHME — industry-standard handwritten math dataset",
      "Demonstrates strong ML engineering & computer vision fundamentals",
    ],
    techStack: [
      "Python",
      "DenseNet-121",
      "Attention RNN",
      "OpenCV",
      "LaTeX",
      "CROHME",
    ],
    features: [
      "Image preprocessing & noise normalization pipeline",
      "CNN feature extraction for spatial math structure",
      "Sequence modeling for symbols and expression layout",
      "LaTeX export for digital publishing workflows",
    ],
    challenges: [
      "Handwriting variance across users and scan quality",
      "Multi-line and nested expression structures",
      "Balancing model accuracy with inference pipeline stability",
    ],
    github: "https://github.com/Biradar331/HMER",
    liveDemo: null,
    imageFolder: "hmer",
  },
  {
    id: "meal-buddy",
    category: "Full-Stack Web",
    featured: false,
    period: "Apr 2026 – May 2026",
    title: "Meal Buddy — Food Ordering Platform",
    summary:
      "Deployed full-stack food ordering web app with admin operations, cart/checkout, and Razorpay payments.",
    description:
      "Engineered a Django-based food ordering platform backed by MySQL, with separate customer and admin experiences. Built a responsive UI using Django templates, HTML, and CSS, with relational data models, session-based flows, cart management, order management, and Razorpay checkout. Deployed to production on Render with Gunicorn and static asset optimization.",
    impact: [
      "Live production deployment — recruiter-verifiable demo",
      "Real payment flow integration (Razorpay)",
      "Multi-role architecture (customer + admin CRUD)",
    ],
    techStack: [
      "Python",
      "Django",
      "MySQL",
      "HTML",
      "CSS",
      "Razorpay",
      "Gunicorn",
      "WhiteNoise",
      "Render",
    ],
    features: [
      "Auth, restaurant discovery, and menu browsing",
      "Cart persistence with dynamic pricing",
      "Admin dashboard for restaurants & menu items",
      "Payment gateway checkout & order confirmation",
    ],
    challenges: [
      "Designing scalable Django models for cart M2M relations",
      "Secure payment order creation (INR/paise handling)",
      "Production config: static files, hosting, and environment setup",
    ],
    github: "https://github.com/Biradar331/meal-buddy",
    liveDemo: "https://meal-buddy-app.onrender.com",
    imageFolder: "meal-buddy",
  },
  {
    id: "gesture-vehicle",
    category: "Embedded Systems",
    featured: false,
    title: "Gesture-Controlled Vehicle (Research Project)",
    summary:
      "IoT system mapping real-time hand gestures to wireless vehicle control — presented at an international conference.",
    description:
      "Developed a gesture-driven control system using Arduino Nano, MPU6050 motion sensing, L298N motor control, and HC-05 Bluetooth. Translated hand motion patterns into reliable movement commands with applications in assistive tech and HCI prototyping.",
    impact: [
      "International conference paper presentation (Dec 2024)",
      "Real-time embedded control under hardware constraints",
      "Cross-disciplinary hardware + software integration",
    ],
    techStack: ["Arduino", "MPU6050", "L298N", "Bluetooth HC-05", "Embedded C"],
    features: [
      "Live gesture-to-motion command mapping",
      "Wireless Bluetooth-based control channel",
      "Motor driver integration for stable locomotion",
      "Research-backed prototype for HCI / assistive use cases",
    ],
    challenges: [
      "Sensor noise calibration and gesture classification",
      "Latency-sensitive control loop on embedded hardware",
      "Power and motor driver stability during continuous use",
    ],
    github: null,
    liveDemo: null,
    imageFolder: "gesture-vehicle",
    note: "International conference · Dec 2024",
  },
];

export const certifications = [
  {
    id: "hsbc-mern",
    title: "MERN Full Stack with AI",
    issuer: "HSBC / Yuva Unstoppable",
    provider: "Full Stack & AI Program",
    issueDate: "March 2026",
    status: "completed",
    logo: "hsbc",
    description:
      "Completed the MERN Full Stack with AI certification program covering full-stack web development with AI fundamentals.",
    tags: ["MERN Stack", "Full Stack", "AI"],
  },
  {
    id: "corizo-cloud",
    title: "Cloud Computing Training",
    issuer: "Corizo EdTech",
    provider: "AWS Training Program",
    issueDate: "October – December 2025",
    status: "completed",
    logo: "aws",
    description:
      "Trained on AWS EC2, S3, IAM, and Amazon Lex chatbot development.",
    tags: ["AWS EC2", "S3", "IAM", "Amazon Lex"],
  },
  {
    id: "tcs-ion",
    title: "Career Edge – Young Professional",
    issuer: "TCS iON",
    provider: "Tata Consultancy Services",
    issueDate: "August 2025",
    status: "completed",
    logo: "tcs",
    credentialId: "240640-28062778-1016",
    description:
      "Certified in workplace readiness, communication skills, business etiquette, IT fundamentals, and AI overview.",
    tags: ["Communication", "IT Fundamentals", "AI Overview"],
  },
  {
    id: "udemy-web",
    title: "Web Development Course",
    issuer: "Udemy",
    provider: "Colt Steele",
    issueDate: "Completed",
    status: "completed",
    logo: "udemy",
    description:
      "Completed full stack web development coursework covering frontend, backend, APIs, databases, and deployment.",
    tags: ["React", "Node.js", "APIs", "Deployment"],
  },
];

export const achievements = [
  "Built and maintain multiple public GitHub repositories showcasing Python and full-stack web development projects",
  "Presented a paper on an Arduino-based hand-gesture-controlled vehicle at an international conference (Dec 2024)",
  "INCEPTRA 2025 poster presentation at Bangalore Institute of Technology (Apr 2025)",
];

export const profiles = {
  leetcode: "https://leetcode.com/u/Pavan8073/",
  github: "https://github.com/Biradar331",
  linkedin: "https://www.linkedin.com/in/pavan-biradar-a69444262",
};

/** Matches rendered section order in App.jsx */
export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certs" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const navSectionIds = navLinks.map((l) => l.id);
