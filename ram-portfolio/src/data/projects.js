/**
 * ====================================================================
 * PROJECTS DATA REPOSITORY
 * ====================================================================
 * Verified against public repositories at:
 * https://github.com/tgnaneshwar007-cell
 *
 * Each project object supports:
 * - id: unique string identifier
 * - title: project name
 * - category: "AI & Machine Learning" | "Full-Stack & Web" | "Computer Vision & Python"
 * - tagline: punchy 1-sentence hook
 * - description: clear high-level description
 * - problem: the core challenge or problem addressed
 * - solution: the technical solution implemented
 * - technologies: array of technology/tool strings verified from source code
 * - features: array of notable implemented features
 * - learning: key knowledge gained while building
 * - status: current project status (e.g. "Deployed", "Active Development", "Completed")
 * - contribution: established role/achievement where applicable (optional)
 * - github: verified GitHub repository URL
 * - demo: verified live deployment URL (null if not deployed)
 * - featured: boolean (true = Featured Projects, false = Additional Projects)
 * - image: optional screenshot path (null for clean fallback)
 */

export const projects = [
  // ==================================================================
  // FEATURED PROJECTS
  // ==================================================================
  {
    id: "skillwatch-ai",
    title: "SkillWatch AI",
    category: "AI & Machine Learning",
    tagline:
      "AI-powered training centre monitoring, QR attendance, and infrastructure compliance platform.",
    description:
      "A centralized monitoring and compliance platform built for Smart India Hackathon 2026 (SIH26245) that combines real-time TensorFlow.js vision scanning, QR-based attendance workflows, and interactive 3D/chart analytics.",
    problem:
      "Training centres often rely on manual attendance logs and periodic physical inspections, making it difficult to track infrastructure compliance and detect operational irregularities early.",
    solution:
      "Built a React and TypeScript dashboard backed by Supabase, integrating client-side TensorFlow.js (COCO-SSD) object detection for visual infrastructure checks, QR code generation and scanning for attendance, and Recharts/Three.js analytics.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "TensorFlow.js (COCO-SSD)",
      "Three.js",
      "Supabase",
      "Recharts",
      "html5-qrcode",
    ],
    features: [
      "Centralized training centre monitoring dashboard with compliance & attendance charts",
      "Client-side AI Vision Scanner powered by TensorFlow.js COCO-SSD",
      "QR code generator and live scanner for digital attendance tracking",
      "3D Command Sphere visualization built with Three.js",
      "Rule-based alerts table and Supabase-backed data management",
    ],
    learning:
      "Gained hands-on experience integrating client-side computer vision models (TensorFlow.js) into a TypeScript React application, designing QR attendance workflows, and collaborating under hackathon constraints.",
    status: "Deployed · SIH 2026 (5th Place, Internal Hackathon)",
    contribution:
      "Team project developed for Smart India Hackathon 2026 (Problem Statement SIH26245), securing 5th place at the college-level internal hackathon.",
    github: "https://github.com/tgnaneshwar007-cell/skillwatch-ai",
    demo: "https://skillwatch-ai.vercel.app",
    featured: true,
    image: null,
  },
  {
    id: "vidyapath-ai",
    title: "VidyaPath AI",
    category: "AI & Machine Learning",
    tagline:
      "Multilingual Indian scholarship discovery, deterministic eligibility engine, and grounded RAG assistant.",
    description:
      "An AI-powered multilingual scholarship platform helping Indian students discover verified schemes, evaluate eligibility deterministically, track applications, and get cited guidance in English, Telugu, and Hindi.",
    problem:
      "Indian students face fragmented scholarship portals, complex statutory eligibility rules, and language barriers that frequently cause missed deadlines or rejected applications.",
    solution:
      "Engineered a React + TypeScript platform with Supabase PostgreSQL and Row Level Security, pairing a deterministic rule-based eligibility checker with a grounded RAG AI assistant and full English/Telugu/Hindi localization.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "TanStack Query",
      "Radix UI",
      "React Hook Form",
      "Zod",
      "Vitest",
    ],
    features: [
      "Verified directory covering NSP, AICTE, state portals (Jnanabhumi, ePASS), and foundations",
      "Deterministic eligibility engine comparing domicile, stream, category, and income",
      "Full multilingual UI & taxonomy support in English, Telugu, and Hindi",
      "Grounded RAG AI assistant with clickable ministry source citation pills",
      "Application lifecycle tracker and interactive document readiness checklists",
    ],
    learning:
      "Learned how to separate deterministic statutory logic from generative AI to prevent hallucinations, implement multilingual state management, and write component tests with Vitest.",
    status: "Deployed",
    github: "https://github.com/tgnaneshwar007-cell/vidyapath-ai",
    demo: "https://vidyapath-ai-mu.vercel.app",
    featured: true,
    image: null,
  },
  {
    id: "campus-ai",
    title: "Campus AI",
    category: "AI & Machine Learning",
    tagline:
      "Full-stack academic assistance platform with Gemini RAG, study planner, MCQ bank, and analytics.",
    description:
      "An AI-powered academic workspace built with React, TanStack Start/Router, and Supabase that lets students upload course documents for cited Q&A, generate study notes, practice timed quizzes, and track semester performance.",
    problem:
      "Students juggle scattered PDFs, lecture slides, exam prep materials, and GPA tracking across disconnected tools without instant, citation-backed answers.",
    solution:
      "Implemented a server-side Gemini RAG pipeline (`gemini-embedding-001` and `gemini-2.5-flash`) with client/server PDF, DOCX, and PPTX parsing (`unpdf`, `mammoth`, `jszip`), paired with modular study tools and Supabase persistence.",
    technologies: [
      "TypeScript",
      "React",
      "TanStack Start",
      "TanStack Router",
      "TanStack Query",
      "Google Gemini API",
      "Supabase",
      "Tailwind CSS",
      "Recharts",
    ],
    features: [
      "AI Study Assistant with Gemini RAG and inline page citations from uploaded PDFs/notes",
      "Notes Engine with structured summaries, flashcards, concept trees, and formula sheets",
      "Timed MCQ Question Bank for core CS subjects (DBMS, OS, Data Structures)",
      "Semester GPA & performance calculator with study analytics and CSV export",
      "Authenticated workspace with Supabase database migrations and study planner",
    ],
    learning:
      "Deepened full-stack TypeScript skills using TanStack Start/Router, document chunking and vector embeddings with Gemini APIs, and end-to-end Supabase auth middleware.",
    status: "Active Development",
    github: "https://github.com/tgnaneshwar007-cell/campus-ai",
    demo: null,
    featured: true,
    image: null,
  },
  {
    id: "hand-gesture-vfx",
    title: "Hand Gesture VFX",
    category: "Computer Vision & Python",
    tagline:
      "Real-time 3D hand-tracked visual effects engine powered by OpenCV, MediaPipe, and NumPy.",
    description:
      "A real-time computer vision and procedural VFX system that tracks 21 hand landmarks, classifies 10 distinct gestures using 3D geometric invariants, and anchors depth-scaled particle and shader-like effects inside a cyberpunk AR HUD.",
    problem:
      "Raw webcam hand tracking often suffers from landmark jitter and lacks responsive physics-driven visual feedback tied to hand depth and velocity.",
    solution:
      "Built a modular Python pipeline combining MediaPipe Hand Landmarker with an adaptive 1-Euro low-pass filter, 10 procedural VFX engines, kinetic velocity physics, and a synthetic hand simulation mode for testing without a camera.",
    technologies: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "NumPy",
      "Pillow",
    ],
    features: [
      "21-landmark 3D hand tracking with adaptive 1-Euro smoothing filter",
      "10 procedural VFX engines (Energy Sphere, Lightning, Fire, Ice, Magic Circle, Plasma, Cosmic Energy)",
      "Depth-aware anchor scaling and palm velocity/acceleration particle physics",
      "Cyberpunk AR HUD with toggleable debug skeleton and 3D palm normal vector",
      "Virtual synthetic hand demo mode for camera-free testing",
    ],
    learning:
      "Mastered real-time computer vision pipelines, signal smoothing with 1-Euro filters, 3D geometric gesture classification, and frame-rate-conscious procedural rendering in OpenCV.",
    status: "Completed",
    github: "https://github.com/tgnaneshwar007-cell/Hand-Gesture-VFX",
    demo: null,
    featured: true,
    image: null,
  },
  {
    id: "gen-pro",
    title: "GEN PRO",
    category: "AI & Machine Learning",
    tagline:
      "Client-side prompt engineering studio with semantic NLP analysis, 4-axis scoring, and Three.js 3D core.",
    description:
      "An interactive prompt generation workspace that decomposes rough ideas into structured, execution-ready AI prompts using rule-based semantic NLP, deterministic quality scoring, and an interactive Three.js 3D visual core.",
    problem:
      "Vague prompts force LLMs to guess intent, persona, and constraints, leading to inconsistent or low-quality outputs.",
    solution:
      "Engineered a zero-API-key React studio with a semantic NLP parser for domain/intent extraction, 3 synthesis modes (Comprehensive, Direct, Step-by-Step), a 4-axis quality scorer, and a refractive Three.js 3D centerpiece.",
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "Three.js",
      "Lucide React",
      "LocalStorage",
    ],
    features: [
      "Rule-based semantic NLP engine for intent, domain, and audience extraction",
      "Interactive Three.js 3D Kinetic Prompt Core with mouse parallax and reduced-motion support",
      "Deterministic 4-axis quality scoring (Clarity, Context, Specificity, Structure)",
      "Multi-variation synthesis with side-by-side original vs. improved comparison",
      "Persistent localStorage prompt history with category filtering and 1-click copy",
    ],
    learning:
      "Explored deterministic text-analysis heuristics, Three.js scene integration in React, and designing distraction-free developer productivity interfaces.",
    status: "Completed",
    github: "https://github.com/tgnaneshwar007-cell/gen-pro",
    demo: null,
    featured: true,
    image: null,
  },
  {
    id: "modern-ecommerce-app",
    title: "Modern E-Commerce App",
    category: "Full-Stack & Web",
    tagline:
      "Full-stack e-commerce monorepo with React storefront, Express REST API, SQLite database, and admin dashboard.",
    description:
      "A full-stack e-commerce web application structured as a client/server monorepo featuring user authentication, product discovery, cart and wishlist management, multi-step checkout, and an admin analytics dashboard.",
    problem:
      "Building a realistic online store requires coordinating persistent inventory, authenticated user sessions, order workflows, and administrative controls across frontend and backend.",
    solution:
      "Developed a TypeScript React frontend (with Framer Motion and Recharts) connected via Axios to an Express + TypeScript backend backed by SQLite (`sql.js`) and JWT/bcrypt authentication.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "Express",
      "SQLite (sql.js)",
      "JWT",
    ],
    features: [
      "JWT-based user registration, login, and role-protected admin routes",
      "Product catalog with quick-view modal, reviews, wishlist, and search",
      "Shopping cart, coupon application, address selector, and checkout flow",
      "Admin dashboard for product/order management and Recharts sales analytics",
      "Seeded SQLite database with structured Express controllers and routes",
    ],
    learning:
      "Practiced full-stack TypeScript monorepo architecture, REST API design with Express, password hashing with bcryptjs, and managing relational data with SQLite.",
    status: "In Progress",
    github: "https://github.com/tgnaneshwar007-cell/modern-ecommerce-app",
    demo: null,
    featured: true,
    image: null,
  },

  // ==================================================================
  // ADDITIONAL PROJECTS
  // ==================================================================
  {
    id: "chronosphere-watch-museum",
    title: "Chronosphere — Watch Museum",
    category: "Full-Stack & Web",
    tagline:
      "Interactive digital watch museum with real-time ticking timepieces, 3D rotation, and exploded anatomy.",
    description:
      "An educational and interactive web museum exploring iconic watch designs, horological history, live-ticking analog/digital dials, and an interactive exploded component anatomy viewer.",
    problem:
      "Static watch galleries rarely explain the mechanical engineering or internal architecture that makes mechanical and quartz timepieces work.",
    solution:
      "Built a React and TypeScript exhibition interface with live time synchronization, a custom 3D rotation viewer, an exploded anatomy breakdown of 12 watch components, and a complications lab.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Lucide React",
    ],
    features: [
      "Live-updating analog and digital watch renders synchronized to current time",
      "Interactive exploded anatomy view inspecting crystal, bezel, dial, movement, and escapement",
      "Mechanical simulator and horology knowledge hub",
      "Curated exhibition gallery with watch history and engineering modals",
    ],
    learning:
      "Strengthened component-driven UI architecture in TypeScript, custom React hooks for real-time ticks and 3D rotation, and interactive educational storytelling.",
    status: "Completed",
    github: "https://github.com/tgnaneshwar007-cell/chronosphere-interactive-watch-museum",
    demo: null,
    featured: false,
    image: null,
  },
  {
    id: "smart-study-timer",
    title: "FOCUS — Smart Study Timer",
    category: "Computer Vision & Python",
    tagline:
      "Desktop productivity timer with customizable study/break cycles, task tracking, and light/dark UI.",
    description:
      "A clean Python desktop application built with CustomTkinter to help students manage focused study sessions, automated break intervals, active tasks, and daily focus statistics.",
    problem:
      "Web-based timers can invite browser distractions during deep study sessions.",
    solution:
      "Created a lightweight native desktop timer using CustomTkinter and Tkinter featuring quick presets, automated study/break transitions, fullscreen focus mode, and light/dark themes.",
    technologies: [
      "Python",
      "CustomTkinter",
      "Tkinter",
    ],
    features: [
      "Customizable study and break durations with automated transitions",
      "Quick timer presets and current task label tracking",
      "Focus-time statistics and fullscreen distraction-free mode",
      "Light and dark theme switching",
    ],
    learning:
      "Practiced desktop GUI state management, non-blocking timer loops in Tkinter/CustomTkinter, and clean user-focused utility design.",
    status: "Completed",
    github: "https://github.com/tgnaneshwar007-cell/smart-study-timer",
    demo: null,
    featured: false,
    image: null,
  },
  {
    id: "student-expense-tracker",
    title: "Student Expense Tracker",
    category: "Full-Stack & Web",
    tagline:
      "Responsive client-side web app for tracking daily student expenses with localStorage persistence.",
    description:
      "A lightweight, responsive web application built with vanilla HTML, CSS, and JavaScript for logging categorized daily expenses, viewing totals, and persisting data locally.",
    problem:
      "Students need a fast, zero-setup way to log daily spending without creating accounts or installing heavy finance apps.",
    solution:
      "Implemented a clean DOM-driven interface with category tagging, automatic total and count calculation, individual/bulk deletion, and browser localStorage persistence.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "LocalStorage",
    ],
    features: [
      "Add and categorize daily student expenses",
      "Automatic calculation of total spending and entry count",
      "Delete individual items or clear all expenses",
      "Persistent storage via browser localStorage and responsive layout",
    ],
    learning:
      "Reinforced core DOM manipulation, state synchronization with browser localStorage, and responsive CSS layout fundamentals.",
    status: "Completed",
    github: "https://github.com/tgnaneshwar007-cell/student-expense-tracker",
    demo: null,
    featured: false,
    image: null,
  },
  {
    id: "krishna-particle-animation",
    title: "Krishna Particle Animation",
    category: "Computer Vision & Python",
    tagline:
      "Cinematic full-screen pixel-by-pixel particle formation animation built with Python and Pygame.",
    description:
      "A creative coding experiment in Python and Pygame that progressively reveals a high-resolution artwork through animated particle convergence over a dark cinematic canvas.",
    problem:
      "Exploring creative visual programming and smooth frame-based particle rendering in Python.",
    solution:
      "Built a Pygame rendering loop that samples image pixels and animates their formation into the final artwork over ~7 seconds with keyboard exit handling.",
    technologies: [
      "Python",
      "Pygame",
    ],
    features: [
      "Full-screen dark cinematic canvas",
      "Pixel-by-pixel particle formation reveal (~7-second sequence)",
      "Keyboard-controlled exit (ESC)",
    ],
    learning:
      "Learned pixel buffer sampling, frame-timed animation loops, and creative graphics programming with Pygame.",
    status: "Completed",
    github: "https://github.com/tgnaneshwar007-cell/Krishna-Particle-Animation",
    demo: null,
    featured: false,
    image: null,
  },
];

export const projectCategories = [
  "All",
  "AI & Machine Learning",
  "Full-Stack & Web",
  "Computer Vision & Python",
];
