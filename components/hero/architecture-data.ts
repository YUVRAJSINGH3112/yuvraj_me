import {
  Cpu,
  Server,
  Bot,
  Network,
  Database,
  Cloud,
  Layers3,
  Monitor,
  type LucideIcon,
} from "lucide-react";

export type ArchitectureNode = {
  id: string;
  label: string;
  icon: LucideIcon;
  x: number;
  y: number;
  size: number;
  scatterX: number;
  scatterY: number;
  hoverScale: number;
};

export const architectureNodes: ArchitectureNode[] = [
  {
    id: "core",
    label: "Core",
    icon: Cpu,
    x: 0,
    y: 0,
    size: 82,
    scatterX: 0,
    scatterY: 0,
    hoverScale: 1.13,
  },
  {
    id: "api",
    label: "API",
    icon: Server,
    x: -5,
    y: -102,
    size: 59,
    scatterX: -25,
    scatterY: -28,
    hoverScale: 1.18,
  },
  {
    id: "agent",
    label: "AI Agent",
    icon: Bot,
    x: 87,
    y: -62,
    size: 67,
    scatterX: 40,
    scatterY: -28,
    hoverScale: 0.93,
  },
  {
    id: "distributed",
    label: "Distributed Systems",
    icon: Network,
    x: 105,
    y: 27,
    size: 78,
    scatterX: 32,
    scatterY: 8,
    hoverScale: 1.18,
  },
  {
    id: "database",
    label: "Database",
    icon: Database,
    x: 43,
    y: 105,
    size: 63,
    scatterX: 30,
    scatterY: 40,
    hoverScale: 0.93,
  },
  {
    id: "cloud",
    label: "Cloud",
    icon: Cloud,
    x: -48,
    y: 104,
    size: 56,
    scatterX: -35,
    scatterY: 43,
    hoverScale: 1.18,
  },
  {
    id: "queue",
    label: "Queue",
    icon: Layers3,
    x: -108,
    y: 28,
    size: 52,
    scatterX: -88,
    scatterY: 16,
    hoverScale: 0.93,
  },
  {
    id: "client",
    label: "Client",
    icon: Monitor,
    x: -98,
    y: -66,
    size: 57,
    scatterX: -105,
    scatterY: -35,
    hoverScale: 1.18,
  },
];

// Connect every node with every other node.
export const architectureConnections =
  architectureNodes.flatMap((_, i) =>
    architectureNodes.slice(i + 1).map((_, j) => ({
      from: i,
      to: i + j + 1,
    }))
  );