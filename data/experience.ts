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
      "Developing AI-powered applications and agentic AI workflows with LangChain and LangGraph.",
      "Building retrieval-augmented generation (RAG) pipelines and Python backend integrations with FastAPI.",
      "Working with large language models (LLMs), vector databases and AI tools.",
    ],
  },
  {
    id: 2,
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
      "Worked on frontend and backend integrations using React, Node.js and MongoDB.",
    ],
  },
];
