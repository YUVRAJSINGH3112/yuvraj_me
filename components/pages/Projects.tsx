"use client";

import { useRef } from "react";
import type { MouseEvent } from "react";

import { projectList } from "@/data/projects";

import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import Link from "next/link";

import {
  ArrowRight,
  FolderKanban,
} from "lucide-react";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

import ProjectTechnologies from "./ProjectTechnologies";
import ProjectVisual from "./ProjectVisual";

type Project = (typeof projectList)[number];

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  const handleMouseMove = (
    event: MouseEvent<HTMLDivElement>
  ) => {
    const card = cardRef.current;
    const visual = visualRef.current;

    if (!card || !visual || reduceMotion) return;

    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    const rotateX = (0.5 - y / rect.height) * 14;
    const rotateY = (x / rect.width - 0.5) * 14;

    visual.style.transform = `
      perspective(800px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.06)
    `;
  };

  const handleMouseLeave = () => {
    if (visualRef.current) {
      visualRef.current.style.transform = `
        perspective(800px)
        rotateX(3deg)
        rotateY(-5deg)
        scale(1)
      `;
    }
  };

  return (
    <motion.div
      data-seo-reveal
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 15 }
      }
      animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reduceMotion ? 0 : 0.35 }}
      className="h-full min-w-0"
    >
      <Card
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="
          group relative isolate
          flex h-full w-full flex-col
          gap-0 overflow-hidden p-0
          rounded-xl border-border bg-card
          transition-all duration-300
          hover:border-chart-2/50
          hover:shadow-xl hover:shadow-chart-3/10
        "
      >
        {/* Mouse-following card glow */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 -z-10
            opacity-0 transition-opacity duration-300
            group-hover:opacity-100
          "
          style={{
            background: `
              radial-gradient(
                350px circle at
                var(--mouse-x, 50%)
                var(--mouse-y, 50%),
                color-mix(
                  in oklch,
                  var(--chart-2) 12%,
                  transparent
                ),
                transparent 75%
              )
            `,
          }}
        />

        {/* Project visual section */}
        <div
          className="
            relative flex aspect-[2.4/1]
            items-center justify-center
            overflow-hidden
            border-b border-border
            bg-linear-to-br
            from-chart-1/15 via-chart-2/5
            to-transparent
            dark:from-chart-5/25
            dark:via-chart-3/10
            px-8 py-5
          "
        >
          {/* Subtle background grid */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0
              opacity-30
            "
            style={{
              backgroundImage: `
                linear-gradient(
                  color-mix(
                    in oklch,
                    var(--chart-2) 15%,
                    transparent
                  ) 1px,
                  transparent 1px
                ),
                linear-gradient(
                  90deg,
                  color-mix(
                    in oklch,
                    var(--chart-2) 15%,
                    transparent
                  ) 1px,
                  transparent 1px
                )
              `,
              backgroundSize: "24px 24px",
              maskImage:
                "radial-gradient(ellipse, black, transparent 85%)",
            }}
          />

          {/* Ambient blue glow */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              h-32 w-48 rounded-full
              bg-chart-2/15 blur-3xl
              transition-all duration-500
              group-hover:bg-chart-2/30
              group-hover:scale-125
            "
          />

          {/* Interactive 3D illustration */}
          <div
            ref={visualRef}
            className="
              relative w-full max-w-[300px]
              transition-transform duration-300 ease-out
              motion-reduce:transition-none
            "
            style={{
              transform: reduceMotion
                ? "none"
                : `
                  perspective(800px)
                  rotateX(3deg)
                  rotateY(-5deg)
                `,
            }}
          >
            <ProjectVisual
              slug={project.slug}
              title={project.title}
            />
          </div>
        </div>

        {/* Original project content */}
        <CardHeader className="pt-5 pb-4">
          <CardAction>
            <Badge
              variant="secondary"
              className="
                border border-chart-2/20
                bg-chart-2/10
                text-chart-4 dark:text-chart-1
              "
            >
              Featured
            </Badge>
          </CardAction>

          <CardTitle as="h3"
            className="
              text-xl font-extrabold
              transition-colors duration-300
              group-hover:text-chart-3
              dark:group-hover:text-chart-1
            "
          >
            {project.title}
          </CardTitle>

          <CardDescription>
            {project.description}
          </CardDescription>
        </CardHeader>

        <ProjectTechnologies slug={project.slug} />

        {/* Original Shadcn button */}
        <CardFooter className="mt-auto pt-4 pb-5">
          <Button asChild className="w-full text-md py-4">
            <Link href={`/projects/${project.slug}`} aria-label={`View details about ${project.title}`}>
              View Details <ArrowRight />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

export default function Projects() {
  const projects = projectList.filter(
    (project) => project.isFeatured
  );

  return (
    <section id="projects" className="h-full">
      {/* Section heading */}
      <div className="mt-6">
        <p className="leading-none text-muted-foreground">
          Featured
        </p>

        <h2 className="mt-2 flex items-center gap-2 text-2xl font-bold">
          <FolderKanban
            className="size-6 text-chart-3 dark:text-chart-1"
          />
          AI &amp; Backend Projects
        </h2>

        <div
          className="
            mt-3 h-0.5 w-16 rounded-full
            bg-linear-to-r
            from-chart-4 via-chart-2 to-chart-1
          "
        />
      </div>

      {/* Equal-sized project cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
          />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center">
        <Button asChild className="py-5 px-4">
          <Link href="/projects">
            View All Projects <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
