export type SkillCategory =
  | "languages"
  | "frontend"
  | "backend"
  | "ai"
  | "database"
  | "devops";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  icon: string;
  description: string;
  featured: boolean;
}

export interface Category {
  id: SkillCategory;
  name: string;
  description: string;
  icon: string;
}

export const skillCategories: Category[] = [
  {
    id: "ai",
    name: "AI & Agentic Engineering",
    description: "Intelligent applications, agents and LLM workflows.",
    icon: "brain-circuit",
  },
  {
    id: "languages",
    name: "Languages",
    description: "The foundation of my engineering toolkit.",
    icon: "braces",
  },
  {
    id: "frontend",
    name: "Frontend",
    description: "Modern, responsive and interactive web experiences.",
    icon: "layout",
  },
  {
    id: "backend",
    name: "Backend",
    description: "Scalable APIs, services and application architecture.",
    icon: "server",
  },
  {
    id: "database",
    name: "Databases",
    description: "Data storage, caching and semantic retrieval.",
    icon: "database",
  },
  {
    id: "devops",
    name: "Cloud & DevOps",
    description: "Infrastructure, deployment and developer tooling.",
    icon: "cloud",
  },
];

export const skills: Skill[] = [
  // =========================
  // Languages
  // =========================

  {
    id: "java",
    name: "Java",
    category: "languages",
    icon: "java",
    description:
      "Data structures, algorithms, object-oriented programming and backend fundamentals.",
    featured: true,
  },
  {
    id: "python",
    name: "Python",
    category: "languages",
    icon: "python",
    description:
      "AI applications, automation, data processing and backend development.",
    featured: true,
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "languages",
    icon: "javascript",
    description:
      "Interactive web applications and server-side development.",
    featured: false,
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "languages",
    icon: "typescript",
    description:
      "Type-safe and maintainable frontend and backend applications.",
    featured: true,
  },
  {
    id: "sql",
    name: "SQL",
    category: "languages",
    icon: "sql",
    description:
      "Relational data querying, joins and database operations.",
    featured: false,
  },

  // =========================
  // AI & Agentic Engineering
  // =========================

  {
    id: "langchain",
    name: "LangChain",
    category: "ai",
    icon: "langchain",
    description:
      "Building LLM-powered applications, agents, tools and RAG pipelines.",
    featured: true,
  },
  {
    id: "langgraph",
    name: "LangGraph",
    category: "ai",
    icon: "langgraph",
    description:
      "Building stateful agentic workflows and orchestrating multi-step AI systems.",
    featured: true,
  },
  {
    id: "rag",
    name: "RAG",
    category: "ai",
    icon: "rag",
    description:
      "Retrieval-augmented generation using document processing, embeddings and semantic search.",
    featured: true,
  },
  {
    id: "mcp",
    name: "MCP",
    category: "ai",
    icon: "mcp",
    description:
      "Integrating external tools and resources with AI agents through Model Context Protocol.",
    featured: true,
  },
  {
    id: "gemini",
    name: "Google Gemini",
    category: "ai",
    icon: "gemini",
    description:
      "LLM integration, structured outputs, embeddings and tool calling.",
    featured: false,
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    category: "ai",
    icon: "openrouter",
    description:
      "Integrating multiple language models through a unified API.",
    featured: false,
  },

  // =========================
  // Frontend
  // =========================

  {
    id: "react",
    name: "React",
    category: "frontend",
    icon: "react",
    description:
      "Building reusable components and interactive user interfaces.",
    featured: true,
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    icon: "nextjs",
    description:
      "Building full-stack React applications with App Router and server components.",
    featured: true,
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "frontend",
    icon: "tailwind",
    description:
      "Responsive interfaces, design systems and utility-first styling.",
    featured: true,
  },
  {
    id: "html",
    name: "HTML5",
    category: "frontend",
    icon: "html",
    description:
      "Semantic and accessible web page structure.",
    featured: false,
  },
  {
    id: "css",
    name: "CSS3",
    category: "frontend",
    icon: "css",
    description:
      "Responsive layouts, transitions and web animations.",
    featured: false,
  },
  {
    id: "shadcn",
    name: "shadcn/ui",
    category: "frontend",
    icon: "shadcn",
    description:
      "Building accessible and customizable UI components.",
    featured: false,
  },
  {
    id: "framer-motion",
    name: "Framer Motion",
    category: "frontend",
    icon: "framer-motion",
    description:
      "Creating interactive animations and smooth UI transitions.",
    featured: false,
  },

  // =========================
  // Backend
  // =========================

  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    icon: "nodejs",
    description:
      "Building asynchronous backend applications and scalable services.",
    featured: true,
  },
  {
    id: "express",
    name: "Express.js",
    category: "backend",
    icon: "express",
    description:
      "REST APIs, middleware, authentication and backend services.",
    featured: true,
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "backend",
    icon: "fastapi",
    description:
      "Building asynchronous Python APIs and AI backend services.",
    featured: true,
  },
  {
    id: "django",
    name: "Django",
    category: "backend",
    icon: "django",
    description:
      "Database-driven web applications and backend administration.",
    featured: false,
  },
  {
    id: "springboot",
    name: "Spring Boot",
    category: "backend",
    icon: "springboot",
    description:
      "Java-based REST APIs and backend development fundamentals.",
    featured: false,
  },
  {
    id: "bullmq",
    name: "BullMQ",
    category: "backend",
    icon: "bullmq",
    description:
      "Background job processing, queues, retries and asynchronous workflows.",
    featured: false,
  },

  // =========================
  // Databases
  // =========================

  {
    id: "mongodb",
    name: "MongoDB",
    category: "database",
    icon: "mongodb",
    description:
      "Document-oriented storage, schema design and aggregation.",
    featured: true,
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "database",
    icon: "postgresql",
    description:
      "Relational database design and structured data management.",
    featured: true,
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "database",
    icon: "mysql",
    description:
      "Relational data storage and SQL-based application development.",
    featured: false,
  },
  {
    id: "redis",
    name: "Redis",
    category: "database",
    icon: "redis",
    description:
      "Caching, session management and background job infrastructure.",
    featured: true,
  },
  {
    id: "pinecone",
    name: "Pinecone",
    category: "database",
    icon: "pinecone",
    description:
      "Vector embeddings, similarity search and RAG knowledge retrieval.",
    featured: false,
  },
  {
    id: "prisma",
    name: "Prisma",
    category: "database",
    icon: "prisma",
    description:
      "Type-safe database access, schema modeling and migrations.",
    featured: false,
  },

  // =========================
  // Cloud & DevOps
  // =========================

  {
    id: "aws",
    name: "AWS",
    category: "devops",
    icon: "aws",
    description:
      "Cloud deployment and infrastructure using EC2, S3 and CloudFront.",
    featured: true,
  },
  {
    id: "docker",
    name: "Docker",
    category: "devops",
    icon: "docker",
    description:
      "Application containerization and consistent development environments.",
    featured: true,
  },
  {
    id: "linux",
    name: "Linux",
    category: "devops",
    icon: "linux",
    description:
      "Command-line tooling and server environments.",
    featured: true,
  },
  {
    id: "git",
    name: "Git",
    category: "devops",
    icon: "git",
    description:
      "Version control, branching and collaborative development.",
    featured: false,
  },
  {
    id: "github",
    name: "GitHub",
    category: "devops",
    icon: "github",
    description:
      "Source code management and project collaboration.",
    featured: false,
  },
  {
    id: "postman",
    name: "Postman",
    category: "devops",
    icon: "postman",
    description:
      "API testing, debugging and documentation.",
    featured: false,
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "devops",
    icon: "vercel",
    description:
      "Web application deployment and hosting.",
    featured: false,
  },
];

// =========================
// Helper Functions
// =========================

export const getSkillsByCategory = (
  category: SkillCategory
): Skill[] => {
  return skills.filter(
    (skill) => skill.category === category
  );
};

export const getFeaturedSkills = (): Skill[] => {
  return skills.filter((skill) => skill.featured);
};

export const getSkillById = (
  id: string
): Skill | undefined => {
  return skills.find((skill) => skill.id === id);
};

export const getFeaturedSkillsByCategory = (
  category: SkillCategory
): Skill[] => {
  return skills.filter(
    (skill) =>
      skill.category === category && skill.featured
  );
};

export const totalSkills = skills.length;

export const totalCategories = skillCategories.length;