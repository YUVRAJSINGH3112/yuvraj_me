import type { IconType } from "react-icons";

import { FaJava, FaAws } from "react-icons/fa";

import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiShadcnui,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiDjango,
  SiSpringboot,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiPrisma,
  SiDocker,
  SiLinux,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiLangchain,
  SiLanggraph,
  SiGooglegemini,
} from "react-icons/si";

import {
  TbDatabase,
  TbNetwork,
  TbPlugConnected,
  TbBrain,
  TbRoute,
  TbListDetails,
  TbVector,
  TbCode,
} from "react-icons/tb";

export const skillIcons: Record<string, IconType> = {
  java: FaJava,
  python: SiPython,
  javascript: SiJavascript,
  typescript: SiTypescript,
  sql: TbDatabase,

  langchain: SiLangchain,
  langgraph: SiLanggraph,
  rag: TbBrain,
  mcp: TbPlugConnected,
  gemini: SiGooglegemini,
  openrouter: TbRoute,

  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  html: SiHtml5,
  css: SiCss,
  shadcn: SiShadcnui,
  "framer-motion": SiFramer,

  nodejs: SiNodedotjs,
  express: SiExpress,
  fastapi: SiFastapi,
  django: SiDjango,
  springboot: SiSpringboot,
  bullmq: TbListDetails,

  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  redis: SiRedis,
  pinecone: TbVector,
  prisma: SiPrisma,

  aws: FaAws,
  docker: SiDocker,
  linux: SiLinux,
  git: SiGit,
  github: SiGithub,
  postman: SiPostman,
  vercel: SiVercel,
};

export function getSkillIcon(icon: string): IconType {
  return skillIcons[icon] ?? TbCode;
}