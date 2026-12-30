import Image from "next/image";
import type { IconType } from "react-icons";

import {
  SiReact,
  SiNodedotjs,
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiPython,
  SiFastapi,
  SiLangchain,
  SiLanggraph,
  SiNextdotjs,
  SiPostgresql,
  SiRedis,
  SiDocker,
} from "react-icons/si";

import type { Experience } from "@/data/experience";

const technologyIcons: Record<string, IconType> = {
  React: SiReact,
  "Node.js": SiNodedotjs,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  MongoDB: SiMongodb,
  Python: SiPython,
  FastAPI: SiFastapi,
  LangChain: SiLangchain,
  LangGraph: SiLanggraph,
  "Next.js": SiNextdotjs,
  PostgreSQL: SiPostgresql,
  Redis: SiRedis,
  Docker: SiDocker,
};

export default function ExperienceCard({
  experience,
}: {
  experience: Experience;
}) {
  return (
    <article className="group relative pl-6 sm:pl-8">

      {/* Timeline Node */}
      <span
        data-experience-node
        aria-hidden="true"
        className="
          absolute -left-[5.5px] top-5
          size-3 rounded-full
          border-2 border-chart-3
          bg-background
          transition-[scale,border-color,background-color,box-shadow] duration-300
          dark:border-chart-2
          group-hover:scale-125
          group-hover:border-chart-2
          group-hover:bg-chart-2
          group-hover:shadow-[0_0_12px_var(--chart-2)]
        "
      />

      {/* Experience Content */}
      <div
        data-experience-body
        className="
          relative isolate rounded-xl
          px-3 py-3 sm:px-4
          transition-colors duration-300
        "
      >

        {/* Subtle Gradient Hover Background */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 -z-10
            rounded-xl
            bg-gradient-to-r
            from-chart-3/5
            via-chart-2/5
            to-transparent
            opacity-0
            transition-opacity duration-300
            group-hover:opacity-100
            dark:from-chart-5/15
            dark:via-chart-4/5
          "
        />

        {/* Company Header */}
        <div data-experience-company className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

          <div className="flex items-center gap-3">

            {/* Company Logo */}
            <div
              data-experience-detail
              className="
                relative size-12 shrink-0
                overflow-hidden rounded-lg
                border border-border bg-card
                transition-[translate,border-color,box-shadow] duration-300
                group-hover:-translate-y-0.5
                group-hover:border-chart-2/50
                group-hover:shadow-lg
                group-hover:shadow-chart-3/15
              "
            >
              <Image
                src={experience.logo}
                alt={`${experience.company} logo`}
                fill
                sizes="48px"
                className="
                  object-contain p-1
                  transition-transform duration-300
                  group-hover:scale-105
                "
              />
            </div>

            {/* Company Name and Role */}
            <div className="min-w-0">
              <h3
                data-experience-detail
                className="
                  text-base font-semibold
                  tracking-tight sm:text-lg
                  transition-colors duration-300
                  group-hover:text-chart-3
                  dark:group-hover:text-chart-1
                "
              >
                {experience.company}
              </h3>

              <p data-experience-detail className="mt-0.5 text-sm font-medium text-foreground sm:text-base">
                {experience.role}
              </p>
            </div>
          </div>

          {/* Duration and Location */}
          <div data-experience-detail className="shrink-0 pl-15 text-sm leading-relaxed sm:pl-0 sm:text-right">

            <p className="font-medium text-chart-4 dark:text-chart-1">
              {experience.duration}
            </p>

            <p className="text-muted-foreground">
              {experience.location}
            </p>

          </div>
        </div>

        {/* Technologies */}
        <div className="mt-6">

          <h4 className="mb-2.5 text-sm font-medium">
            Technologies
          </h4>

          <div className="flex flex-wrap gap-1.5">
            {experience.technologies.map((technology) => {
              const Icon = technologyIcons[technology];

              return (
                <span
                  key={technology}
                  className="
                    group/tech
                    inline-flex items-center gap-1.5
                    rounded-md border border-dashed
                    border-chart-3/20 bg-chart-3/5
                    px-2 py-1
                    text-xs font-medium text-foreground
                    transition-all duration-200
                    hover:-translate-y-0.5
                    hover:border-chart-2/60
                    hover:bg-chart-2/10
                    hover:text-chart-3
                    hover:shadow-sm
                    hover:shadow-chart-3/15
                    dark:border-chart-2/20
                    dark:bg-chart-5/10
                    dark:hover:border-chart-1/40
                    dark:hover:bg-chart-2/15
                    dark:hover:text-chart-1
                  "
                >
                  {Icon && (
                    <Icon
                      className="
                        size-3.5 shrink-0
                        text-chart-3/80
                        transition-all duration-200
                        group-hover/tech:scale-110
                        group-hover/tech:text-chart-3
                        dark:text-chart-2
                        dark:group-hover/tech:text-chart-1
                      "
                    />
                  )}

                  {technology}
                </span>
              );
            })}
          </div>
        </div>

        {/* Description */}
        <ul className="mt-4 space-y-1.5">
          {experience.description.map((point, index) => (
            <li
              key={index}
              className="
                flex items-start gap-2
                text-sm leading-relaxed
                text-muted-foreground
                transition-colors duration-300
                group-hover:text-foreground/80
              "
            >
              <span
                className="
                  mt-[9px] size-1 shrink-0
                  rounded-full
                  bg-chart-3/70
                  transition-all duration-300
                  dark:bg-chart-2/70
                  group-hover:scale-125
                  group-hover:bg-chart-2
                "
              />

              <span>{point}</span>
            </li>
          ))}
        </ul>

      </div>
    </article>
  );
}
