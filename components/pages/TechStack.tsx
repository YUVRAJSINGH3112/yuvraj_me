"use client";

import Link from "next/link";

import {
  ArrowUpRight,
  BrainCircuit,
  Database,
  Layers,
  PanelsTopLeft,
  Server,
} from "lucide-react";

import { skills } from "@/data/skills";
import { getSkillIcon } from "@/lib/skill-icons";
import SpotlightCard from "@/components/skills/SpotlightCard";


// Homepage par dikhne wale skill groups

const skillGroups = [
  {
    id: "ai",
    title: "AI & Agentic Engineering",
    description:
      "Building intelligent systems, autonomous agents and RAG applications.",
    icon: BrainCircuit,
    skills: [
      "python",
      "langchain",
      "langgraph",
      "fastapi",
      "rag",
    ],
    featured: true,
  },
  {
    id: "backend",
    title: "Backend",
    icon: Server,
    skills: [
      "nodejs",
      "express",
      "java",
      "springboot",
    ],
    featured: false,
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: PanelsTopLeft,
    skills: [
      "react",
      "nextjs",
      "typescript",
      "tailwind",
    ],
    featured: false,
  },
  {
    id: "infrastructure",
    title: "Databases & Infrastructure",
    icon: Database,
    skills: [
      "mongodb",
      "postgresql",
      "redis",
      "aws",
      "docker",
      "linux",
    ],
    featured: false,
  },
];


// Reusable technology badge

function SkillBadge({ skillId }: { skillId: string }) {
  const skill = skills.find((item) => item.id === skillId);

  if (!skill) return null;

  const Icon = getSkillIcon(skill.icon);

  return (
    <span
      className="
        group/skill inline-flex items-center gap-1.5
        rounded-md border border-chart-2/15
        bg-chart-2/5 px-2 py-1
        text-xs font-medium text-foreground/80
        transition-all duration-300
        hover:-translate-y-0.5
        hover:border-chart-2/50
        hover:bg-chart-2/10
        hover:text-chart-3
        dark:hover:text-chart-1
      "
    >
      <Icon
        className="
          size-3.5 text-muted-foreground
          transition-all duration-300
          group-hover/skill:scale-110
          group-hover/skill:text-chart-2
        "
      />

      {skill.name}
    </span>
  );
}


// Main homepage skills section

export default function Skills() {
  return (
    <section id="skills" className="w-full space-y-5">

      {/* Section heading */}

      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">
          Technical
        </p>

        <div className="flex items-center gap-2">
          <Layers
            className="size-5 text-chart-3 dark:text-chart-1"
          />

          <h2 className="text-2xl font-semibold tracking-tight">
            AI &amp; Software Development Skills
          </h2>
        </div>

        <div
          className="
            mt-2 h-[3px] w-16 rounded-full
            bg-gradient-to-r
            from-chart-4 via-chart-2 to-chart-1
          "
        />
      </div>


      {/* Bento grid */}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

        {skillGroups.map((group) => {
          const GroupIcon = group.icon;

          const isFullWidth =
            group.featured || group.id === "infrastructure";

          return (
            <SpotlightCard
              key={group.id}
              className={`
                group/bento
                ${isFullWidth ? "sm:col-span-2" : ""}
                ${
                  group.featured
                    ? `
                      border-chart-2/25
                      bg-gradient-to-br
                      from-chart-2/10 via-card to-card
                      dark:from-chart-5/20
                      p-4 sm:p-5
                    `
                    : "p-3.5 sm:p-4"
                }
              `}
            >

              {/* Category icon and title */}

              <div
                className={`
                  flex
                  ${
                    group.id === "infrastructure"
                      ? "flex-row items-center gap-2"
                      : "flex-col items-start gap-3"
                  }
                `}
              >
                <div className="flex w-full items-center justify-between">

                  <div
                    className={`
                      text-chart-3 dark:text-chart-1
                      transition-transform duration-300
                      group-hover/bento:scale-110
                      ${
                        group.featured
                          ? "rounded-xl bg-chart-2/10 p-2.5"
                          : ""
                      }
                      ${
                        group.id === "infrastructure"
                          ? "hidden"
                          : ""
                      }
                    `}
                  >
                    <GroupIcon
                      className={group.featured ? "size-6" : "size-5"}
                    />
                  </div>

                  {group.featured && (
                    <span
                      className="
                        text-xs font-medium
                        text-chart-3 dark:text-chart-1
                      "
                    >
                      Current focus
                    </span>
                  )}
                </div>

                {group.id !== "infrastructure" && (
                  <h3
                    className={`
                      font-semibold tracking-tight
                      transition-colors duration-300
                      group-hover/bento:text-chart-3
                      dark:group-hover/bento:text-chart-1
                      ${group.featured ? "text-lg" : "text-base"}
                    `}
                  >
                    {group.title}
                  </h3>
                )}
              </div>


              {/* Infrastructure heading */}

              {group.id === "infrastructure" && (
                <div className="flex items-center gap-2">
                  <GroupIcon
                    className="size-5 text-chart-3 dark:text-chart-1"
                  />

                  <h3 className="text-base font-semibold tracking-tight">
                    {group.title}
                  </h3>
                </div>
              )}


              {/* Description */}

              {group.description && (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {group.description}
                </p>
              )}


              {/* Technology badges */}

              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.skills.map((skillId) => (
                  <SkillBadge
                    key={skillId}
                    skillId={skillId}
                  />
                ))}
              </div>

            </SpotlightCard>
          );
        })}
      </div>


      {/* Explore skills button */}

      <div className="flex justify-center pt-1">
        <Link
          href="/skills"
          className="
            group/button inline-flex items-center gap-2
            rounded-xl border border-chart-2/25
            bg-chart-2/5 px-5 py-3
            text-sm font-medium
            transition-all duration-300
            hover:-translate-y-0.5
            hover:border-chart-2/50
            hover:bg-chart-2/10
            hover:shadow-lg hover:shadow-chart-2/10
            active:scale-95
          "
        >
          Explore my tech stack

          <ArrowUpRight
            className="
              size-4 text-chart-3 dark:text-chart-1
              transition-transform duration-300
              group-hover/button:-translate-y-0.5
              group-hover/button:translate-x-0.5
            "
          />
        </Link>
      </div>

    </section>
  );
}
