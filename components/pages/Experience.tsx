import Link from "next/link";
import { BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import ExperienceCard from "./ExperienceCard";
import { experiences } from "@/data/experience";

export default function ExperienceSection() {
  return (
    <section id="experience" className="w-full py-12">

      {/* Section Heading */}
      <div data-experience-heading className="mb-8">
        <p className="mb-1.5 text-sm text-muted-foreground">
          Featured
        </p>

        <div className="flex items-center gap-2.5">
          <BriefcaseBusiness
            className="size-6 text-chart-3 dark:text-chart-2"
          />

          <h2 className="text-2xl font-semibold tracking-tight">
            AI Engineering Experience
          </h2>
        </div>

        {/* Gradient Underline */}
        <div data-experience-underline className="mt-3 h-0.5 w-16 rounded-full bg-gradient-to-r from-chart-4 via-chart-2 to-chart-1" />
      </div>

      {/* Timeline */}
      <div className="relative ml-2">

        {/* Gradient Timeline Line */}
        <div
          data-experience-line
          aria-hidden="true"
          className="
            absolute bottom-0 left-0 top-0 w-px
            bg-gradient-to-b
            from-chart-2/80
            via-chart-3/40
            to-chart-5/10
          "
        />

        {experiences.slice(0, 1).map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
          />
        ))}
      </div>

      {/* Show All Experiences */}
      <div className="mt-8 flex justify-center">
        <Link
          href="/experience"
          className="
            group relative isolate
            inline-flex items-center justify-center gap-2
            overflow-hidden rounded-lg
            border border-chart-3/20
            bg-chart-3/5
            px-4 py-2.5
            text-sm font-medium text-foreground
            transition-all duration-300
            hover:-translate-y-0.5
            hover:border-chart-2/50
            hover:shadow-lg hover:shadow-chart-3/10
            active:scale-[0.98]
            dark:border-chart-2/20
            dark:bg-chart-5/10
          "
        >
          {/* Hover Gradient */}
          <span
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0 -z-10
              bg-gradient-to-r
              from-chart-4/10
              via-chart-2/10
              to-chart-1/10
              opacity-0
              transition-opacity duration-300
              group-hover:opacity-100
            "
          />

         View experience &amp; education

          <ArrowUpRight
            className="
              size-4 text-chart-3
              transition-transform duration-300
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
              dark:text-chart-1
            "
          />
        </Link>
      </div>

    </section>
  );
}
