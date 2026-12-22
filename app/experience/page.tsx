import type { Metadata } from "next";
import ExperienceCard from "@/components/pages/ExperienceCard";
import EducationSection from "@/components/pages/Education";
import { experiences } from "@/data/experience";

export const metadata: Metadata = {
  title: "Work Experience",
  description:
    "My work experiences across different companies and roles.",
};

export default function ExperiencePage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-12 sm:px-6">

      {/* Page Heading */}
      <header className="border-b border-border pb-8 text-center">

        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          Work Experience
        </h1>

        <p className="mt-4 text-sm text-muted-foreground sm:text-base">
          My work experiences across different companies and roles.
        </p>

      </header>

      {/* All Experiences */}
      <section className="mt-8">

        <div className="mb-8 flex flex-wrap items-baseline gap-2">

          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            All Experiences
          </h2>

          <span className="text-sm text-muted-foreground">
            ({experiences.length}{" "}
            {experiences.length === 1
              ? "experience"
              : "experiences"})
          </span>

        </div>

        {/* Timeline */}
        <div className="relative ml-2 space-y-12 border-l border-border">

          {experiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
            />
          ))}

        </div>

      </section>
          <EducationSection/>
    </main>
  );
}