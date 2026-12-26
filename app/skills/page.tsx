import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/pages/Navbar";

import SkillsExplorer from "@/components/skills/SkillsExplorer";

import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/skills");

export default function SkillsPage() {
  return (
    <main id="main-content"
      className="
        mx-auto w-full max-w-3xl
        px-4 pb-16 pt-12 sm:px-6
      "
    >
      <Navbar/>
      {/* Back Navigation */}
      <Link
        href="/"
        className="
          group mb-8 inline-flex
          items-center gap-2
          text-sm text-muted-foreground
          transition-colors
          hover:text-chart-3
          dark:hover:text-chart-1
        "
      >
        <ArrowLeft
          className="
            size-4 transition-transform
            duration-300
            group-hover:-translate-x-1
          "
        />

        Back to home
      </Link>

      {/* Page Header */}
      <header className="relative mb-8">

        {/* Ambient Blue Glow */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-4 -top-12 -z-10
            size-40 rounded-full
            bg-chart-3/10 blur-[90px]
            dark:bg-chart-4/20
          "
        />

        <p
          className="
            text-xs font-semibold uppercase
            tracking-[0.2em]
            text-chart-3 dark:text-chart-2
          "
        >
          Technical Toolkit
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          AI &amp; Backend Development Skills
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          My technical toolkit for agentic AI, RAG, backend engineering, full-stack development and cloud infrastructure.
        </p>

        {/* Gradient Underline */}
        <div
          className="
            mt-4 h-0.5 w-20 rounded-full
            bg-linear-to-r
            from-chart-4
            via-chart-2
            to-chart-1
          "
        />
      </header>

      <SkillsExplorer />
    </main>
  );
}
