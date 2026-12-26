import ExperienceCard from "@/components/pages/ExperienceCard";
import EducationSection from "@/components/pages/Education";
import Link from "next/link";
import { experiences } from "@/data/experience";

import { staticPageMetadata } from "@/lib/seo";
import Navbar from "@/components/pages/Navbar";

export const metadata = staticPageMetadata("/experience");

export default function ExperiencePage() {
  return (
    <main id="main-content" className="mx-auto w-full max-w-3xl px-4 pb-16 pt-12 sm:px-6">
      <Navbar/>
      {/* Page Heading */}
      <header className="border-b border-border pb-8 text-center">

        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          Work Experience &amp; Education
        </h1>

        <p className="mt-4 text-sm text-muted-foreground sm:text-base">
          <Link href="/" className="hover:underline">Yuvraj Singh</Link>&apos;s AI engineering and software development experience, alongside B.Tech CSE studies in Lucknow.
        </p>

      </header>

      {/* All Experiences */}
      <section className="mt-8">

        <div className="mb-8 flex flex-wrap items-baseline gap-2">

          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Professional Experience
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
