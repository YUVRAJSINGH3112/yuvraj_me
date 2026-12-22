export interface Experience {
  id: number;
  company: string;
  role: string;
  logo: string;
  website?: string;
  duration: string;
  location: string;
  technologies: string[];
  description: string[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    company: "Tranzita Systems",
    role: "AI Engineer",
    logo: "/experience/tranzita.png",
    duration: "Dec 2026 - Present",
    location: "",
    technologies: [
      "Python",
      "FastAPI",
      "LangChain",
      "LangGraph",
      "MongoDB",
    ],
    description: [
      "Developing AI-powered applications and agentic workflows.",
      "Building RAG pipelines and backend integrations.",
      "Working with LLMs, vector databases and AI tools.",
    ],
  },
  {
    id: 2,
    company: "Even Great Solutions",
    role: "Software Engineer",
    logo: "/experience/even-great.png",
    duration: "Jun 2025 - Present",
    location: "Hybrid",
    technologies: [
      "React",
      "Node.js",
      "TypeScript",
      "MongoDB",
    ],
    description: [
      "Developing scalable full-stack web applications.",
      "Building REST APIs and database integrations.",
      "Working on real-world software development projects.",
    ],
  },
  {
    id: 3,
    company: "Unessa Foundation",
    role: "Full Stack Developer Intern",
    logo: "/experience/unessa.png",
    duration: "Mar 2026 - May 2026",
    location: "Remote",
    technologies: [
      "React",
      "Node.js",
      "Tailwind CSS",
      "MongoDB",
    ],
    description: [
      "Developed responsive full-stack web applications.",
      "Worked on frontend and backend integrations.",
    ],
  },
];