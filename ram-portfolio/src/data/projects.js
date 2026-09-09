/**
 * ====================================================================
 * PROJECTS DATA REPOSITORY
 * ====================================================================
 * To add a new project, simply add a new object to this array.
 * The portfolio will automatically render it in the Projects section
 * and generate an interactive case study modal.
 *
 * Each project object supports:
 * - id: unique string identifier
 * - title: project name
 * - category: "AI & Machine Learning" | "Full-Stack Development" | "Security & Research"
 * - tagline: punchy 1-sentence hook
 * - description: clear high-level description
 * - problem: the core challenge or problem addressed
 * - solution: the technical solution implemented
 * - technologies: array of technology/tool strings
 * - features: array of notable features
 * - learning: key knowledge gained while building
 * - github: repository link or placeholder
 * - demo: live demo link (null if not deployed)
 * - featured: boolean (featured projects get prominent badges)
 * - image: optional screenshot path (can use null for elegant fallback graphic)
 */

export const projects = [
  {
    id: "password-analyzer",
    title: "Password Strength Analyzer",
    category: "Security & Python",
    tagline: "Python-based credential evaluation and security entropy analyzer.",
    description:
      "A focused Python project designed to analyze password complexity, compute information entropy, detect vulnerable patterns, and provide clear security recommendations.",
    problem:
      "Weak and predictable passwords are among the top causes of unauthorized access. Most users lack understanding of entropy, dictionary patterns, and real-world brute-force resistance.",
    solution:
      "Engineered a Python utility that calculates password entropy bits, inspects character diversity, checks against common predictable patterns, and suggests specific steps to strengthen credentials.",
    technologies: ["Python", "Regex", "Entropy Calculation", "CLI Scripting", "Security Best Practices"],
    features: [
      "Mathematical entropy bit calculation",
      "Detection of repetitive characters, sequential runs, and common patterns",
      "Dynamic strength classification (Weak, Moderate, Strong, Resilient)",
      "Actionable security guidance for credential hardening",
    ],
    learning:
      "Deepened practical understanding of cybersecurity fundamentals, algorithmic text processing with regular expressions, and designing clear user feedback for security tools.",
    github: "https://github.com/ramkumar/password-strength-analyzer", // Update with your repo
    demo: null,
    featured: true,
    image: null,
  },
  {
    id: "employee-management",
    title: "Employee Management System",
    category: "Full-Stack Development",
    tagline: "Centralized full-stack web portal for digital employee records and workflow management.",
    description:
      "A complete full-stack web application developed during an internship to digitize organizational employee records, streamline administrative operations, and eliminate manual paperwork.",
    problem:
      "Traditional manual record-keeping causes departmental bottlenecks, data inconsistencies, and slow retrieval during administrative auditing.",
    solution:
      "Constructed a responsive full-stack platform featuring role-based records management, fast database search, department categorization, and status tracking through clean REST APIs.",
    technologies: ["React", "JavaScript", "Node.js", "Express", "RESTful APIs", "CSS3 / Modern UI"],
    features: [
      "Full CRUD operations for managing employee profiles and roles",
      "Department-wise filtering and fast indexed search",
      "Clean, modern responsive user interface with intuitive tables",
      "Structured API endpoints with request validation",
    ],
    learning:
      "Gained hands-on experience in real-world software delivery during an internship, designing robust REST APIs, managing state in React, and architecting scalable component structures.",
    github: "https://github.com/ramkumar/employee-management-system", // Update with your repo
    demo: null,
    featured: true,
    image: null,
  },
  {
    id: "campus-ai",
    title: "CampusAI — Smart Assistant",
    category: "AI & Machine Learning",
    tagline: "Intelligent campus assistant concept streamlining college queries and student workflows.",
    description:
      "A modern AI assistant concept developed to assist college students and faculty with academic notices, course timetables, syllabus questions, and campus resources.",
    problem:
      "Students often struggle with scattered academic notices, delayed syllabus clarifications, and disjointed departmental websites across the campus ecosystem.",
    solution:
      "Designed a domain-tailored AI assistant that indexes campus FAQ knowledge, interprets natural language inquiries, and delivers immediate, contextual guidance to students.",
    technologies: ["Python", "Generative AI", "Prompt Engineering", "NLP Fundamentals", "REST APIs"],
    features: [
      "Context-aware query handling for academic timetables and syllabus",
      "Structured intent classification for college administrative inquiries",
      "Clean conversational interface prototype with responsive layout",
      "Expandable modular knowledge base for departmental notices",
    ],
    learning:
      "Learned the fundamentals of applied generative AI, crafting effective system prompts, handling conversational context windows, and testing edge cases in AI responses.",
    github: "https://github.com/ramkumar/campus-ai", // Update with your repo
    demo: null,
    featured: true,
    image: null,
  },
  {
    id: "privacy-social-media",
    title: "Privacy & Security in Online Social Media",
    category: "Security & Research",
    tagline: "Academic research evaluating user data vulnerability patterns in modern social networks.",
    description:
      "An academic research and analytical project investigating privacy exposure risks, tracking vectors, and defensive architectural patterns across modern social platforms.",
    problem:
      "Social media architectures frequently gather massive telemetry and user interaction data, leaving non-technical users exposed to correlation attacks and profiling.",
    solution:
      "Formulated an academic study analyzing data-flow vectors, privacy policy gaps, permission creep, and architectural counter-measures to safeguard user data.",
    technologies: ["Python", "Data Analysis", "Cybersecurity Research", "Threat Modeling", "Technical Writing"],
    features: [
      "Comprehensive threat modeling of social platform data pipelines",
      "Privacy leakage taxonomy and risk classification",
      "Comparative audit of modern social network privacy configurations",
      "Actionable recommendations for user-side defensive privacy habits",
    ],
    learning:
      "Enhanced academic research rigor, learned systematic threat modeling methodologies, and sharpened analytical reporting skills on real-world cybersecurity problems.",
    github: "https://github.com/ramkumar/social-media-privacy-analysis", // Update with your repo
    demo: null,
    featured: false,
    image: null,
  },
  {
    id: "social-network-analysis",
    title: "Social Network Analysis",
    category: "AI & Data Science",
    tagline: "Graph-based structural analysis exploring centrality metrics and community clustering.",
    description:
      "An academic network analysis project examining graph topologies, influencer identification, and community structures in complex interconnected datasets.",
    problem:
      "Extracting meaningful relationship patterns and key influencers from large graph-structured interaction data requires rigorous mathematical network metrics.",
    solution:
      "Implemented graph computational algorithms to calculate degree, closeness, and betweenness centrality, detecting isolated clusters and visualizing relationship graphs.",
    technologies: ["Python", "NetworkX", "Graph Theory", "Data Visualization", "Matplotlib"],
    features: [
      "Computation of key network centrality metrics (degree, betweenness, eigenvector)",
      "Community detection and modularity clustering",
      "Visual network graph representations with node density mappings",
      "Structural connectivity and bridge edge analysis",
    ],
    learning:
      "Mastered graph theory algorithms, gained proficiency in Python's NetworkX library, and developed strong intuition for transforming abstract topological data into visual insights.",
    github: "https://github.com/ramkumar/social-network-analysis", // Update with your repo
    demo: null,
    featured: false,
    image: null,
  },
];

export const projectCategories = [
  "All",
  "AI & Machine Learning",
  "Full-Stack Development",
  "Security & Python",
  "Security & Research",
];

