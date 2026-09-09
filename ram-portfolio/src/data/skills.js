/**
 * ====================================================================
 * SKILLS DATA REPOSITORY
 * ====================================================================
 * Honest, categorized skills without fake percentage bars.
 * To add or remove skills, simply update the arrays below.
 */

export const skillCategories = [
  {
    id: "programming",
    title: "PROGRAMMING LANGUAGES",
    description: "Core languages used for algorithms, problem solving, and application logic.",
    skills: [
      { name: "Python", highlight: true, note: "Primary language for AI/ML & scripting" },
      { name: "JavaScript", highlight: true, note: "Modern ES6+ for web development" },
      { name: "C / C++", highlight: false, note: "Foundations of data structures & memory" },
      { name: "SQL", highlight: false, note: "Relational database queries" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & MACHINE LEARNING",
    description: "Core specialization in artificial intelligence, model fundamentals, and generative workflows.",
    skills: [
      { name: "Artificial Intelligence", highlight: true, note: "Core concepts & intelligent agents" },
      { name: "Machine Learning", highlight: true, note: "Supervised & unsupervised techniques" },
      { name: "Deep Learning Fundamentals", highlight: false, note: "Neural networks & architectures" },
      { name: "Generative AI", highlight: true, note: "LLMs & modern generative tooling" },
      { name: "Prompt Engineering", highlight: true, note: "Context structuring & system prompts" },
    ],
  },
  {
    id: "web-dev",
    title: "WEB DEVELOPMENT",
    description: "Building responsive, modern user interfaces and connecting frontend to backend services.",
    skills: [
      { name: "React", highlight: true, note: "Component architecture & state hooks" },
      { name: "HTML5", highlight: false, note: "Semantic structure & accessibility" },
      { name: "CSS3 / Modern Styling", highlight: true, note: "Flexbox, Grid, animations & glassmorphism" },
      { name: "REST APIs", highlight: false, note: "Client-server data communication" },
      { name: "Responsive UI", highlight: false, note: "Mobile-first design principles" },
    ],
  },
  {
    id: "tools",
    title: "DEVELOPER TOOLS & WORKFLOWS",
    description: "Essential toolchain used daily for version control, experimentation, and debugging.",
    skills: [
      { name: "Git", highlight: true, note: "Branching, committing & version control" },
      { name: "GitHub", highlight: true, note: "Code hosting & portfolio collaboration" },
      { name: "VS Code", highlight: false, note: "Primary development environment" },
      { name: "Google Colab", highlight: true, note: "Cloud GPU environment for AI notebooks" },
      { name: "Jupyter Notebooks", highlight: false, note: "Interactive data science workflows" },
    ],
  },
  {
    id: "creative-core",
    title: "CORE & CREATIVE COMPETENCIES",
    description: "Personal strengths and creative skills that enhance technical execution.",
    skills: [
      { name: "Problem Solving", highlight: true, note: "Algorithmic thinking & analytical reasoning" },
      { name: "Photo Editing", highlight: false, note: "Visual composition, color grading & lighting" },
      { name: "Video Editing", highlight: false, note: "Pacing, storytelling & motion aesthetics" },
      { name: "Continuous Learning", highlight: true, note: "Self-driven exploration of new technologies" },
    ],
  },
];

