import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { educations } from "@/data/education";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="mt-12 border-t border-border pt-8"
    >
      {/* Section Heading */}
      <div className="mb-8">
        <div className="flex items-center gap-2.5">
          <GraduationCap
            className="size-6 text-chart-3 dark:text-chart-2"
          />

          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Computer Science Education
          </h2>
        </div>

        {/* Gradient Underline */}
        <div className="mt-3 h-0.5 w-16 rounded-full bg-gradient-to-r from-chart-4 via-chart-2 to-chart-1" />
      </div>

      {/* Timeline */}
      <div className="relative ml-2 space-y-8">

        {/* Gradient Timeline Line */}
        <div
          aria-hidden="true"
          className="
            absolute bottom-0 left-0 top-0 w-px
            bg-gradient-to-b
            from-chart-2/80
            via-chart-3/40
            to-chart-5/10
          "
        />

        {educations.map((education) => (
          <article
            key={education.id}
            className="group relative pl-6 sm:pl-8"
          >
            {/* Timeline Node */}
            <span
              aria-hidden="true"
              className="
                absolute -left-[5.5px] top-5
                size-3 rounded-full
                border-2 border-chart-3
                bg-background
                transition-all duration-300
                dark:border-chart-2
                group-hover:scale-125
                group-hover:border-chart-2
                group-hover:bg-chart-2
                group-hover:shadow-[0_0_12px_var(--chart-2)]
              "
            />

            {/* Education Content */}
            <div
              className="
                relative isolate rounded-xl
                px-3 py-3 sm:px-4
                transition-all duration-300
              "
            >
              {/* Subtle Hover Background */}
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

              {/* Institution Header */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

                <div className="flex items-center gap-3">

                  {/* Institution Logo */}
                  <div
                    className="
                      relative size-12 shrink-0
                      overflow-hidden rounded-lg
                      border border-border bg-card
                      transition-all duration-300
                      group-hover:-translate-y-0.5
                      group-hover:border-chart-2/50
                      group-hover:shadow-lg
                      group-hover:shadow-chart-3/15
                    "
                  >
                    <Image
                      src={education.logo}
                      alt={`${education.institution} logo`}
                      fill
                      sizes="48px"
                      className="
                        object-contain p-1
                        transition-transform duration-300
                        group-hover:scale-105
                      "
                    />
                  </div>

                  {/* Institution Details */}
                  <div className="min-w-0">
                    <h3
                      className="
                        text-base font-semibold
                        tracking-tight sm:text-lg
                        transition-colors duration-300
                        group-hover:text-chart-3
                        dark:group-hover:text-chart-1
                      "
                    >
                      {education.institution}
                    </h3>

                    <p className="mt-0.5 text-sm font-medium text-foreground sm:text-base">
                      {education.degree}
                    </p>
                  </div>
                </div>

                {/* Duration and Location */}
                <div className="shrink-0 pl-15 text-sm leading-relaxed sm:pl-0 sm:text-right">
                  <p
                    className="
                      font-medium
                      text-chart-4
                      dark:text-chart-1
                    "
                  >
                    {education.duration}
                  </p>

                  <p className="text-muted-foreground">
                    {education.location}
                  </p>
                </div>

              </div>

              {/* Description */}
              <ul className="mt-4 space-y-1.5">
                {education.description.map((point, index) => (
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
        ))}
      </div>
    </section>
  );
}
