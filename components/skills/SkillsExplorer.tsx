"use client";

import { useMemo, useState } from "react";

import {
  AnimatePresence,
  motion,
  MotionConfig,
} from "framer-motion";

import {
  Search,
  X,
  Layers3,
  Cpu,
  BrainCircuit,
  SearchX,
} from "lucide-react";

import {
  skills,
  skillCategories,
  totalSkills,
  totalCategories,
  type Skill,
  type SkillCategory,
} from "@/data/skills";

import SkillTile from "./SkillTile";
import SkillDetails from "./SkillDetails";
import SpotlightCard from "./SpotlightCard";

type FilterCategory = "all" | SkillCategory;

const filters: {
  id: FilterCategory;
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI / LLM" },
  { id: "languages", label: "Languages" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "devops", label: "DevOps" },
];

const stats = [
  {
    value: totalSkills,
    label: "Technologies",
    icon: Cpu,
  },
  {
    value: totalCategories,
    label: "Domains",
    icon: Layers3,
  },
  {
    value: "AI",
    label: "Current focus",
    icon: BrainCircuit,
  },
];

export default function SkillsExplorer() {
  const [query, setQuery] = useState("");

  const [category, setCategory] =
    useState<FilterCategory>("all");

  const [selectedSkill, setSelectedSkill] =
    useState<Skill | null>(null);

  const filteredSkills = useMemo(() => {
    const search = query.trim().toLowerCase();

    return skills.filter((skill) => {
      const matchesCategory =
        category === "all" ||
        skill.category === category;

      const matchesSearch =
        skill.name.toLowerCase().includes(search) ||
        skill.description.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [query, category]);

  const visibleSelectedSkill =
    selectedSkill &&
    filteredSkills.some(
      (skill) => skill.id === selectedSkill.id
    )
      ? selectedSkill
      : null;

  function handleSelect(skill: Skill) {
    setSelectedSkill((previous) =>
      previous?.id === skill.id ? null : skill
    );
  }

  function resetFilters() {
    setQuery("");
    setCategory("all");
    setSelectedSkill(null);
  }

  return (
    <MotionConfig reducedMotion="user">
      <section className="w-full">

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {stats.map((stat, index) => (
            <motion.div
              data-seo-reveal
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: index * 0.08,
              }}
            >
              <SpotlightCard
                className="
                  h-full border-chart-3/15
                  bg-gradient-to-br
                  from-chart-3/5
                  to-card/50
                  p-3 sm:p-5
                  dark:from-chart-5/15
                "
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-semibold tracking-tight text-chart-3 dark:text-chart-1 sm:text-3xl">
                    {stat.value}
                  </span>

                  <stat.icon className="hidden size-5 text-chart-2/60 sm:block" />
                </div>

                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  {stat.label}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Search and Filters */}
        <div className="mt-7 border-t border-border pt-6">

          {/* Search Input */}
          <div className="relative">
            <Search
              className="
                pointer-events-none absolute
                left-4 top-1/2 size-4
                -translate-y-1/2
                text-chart-3 dark:text-chart-2
              "
            />

            <input
              type="search"
              aria-label="Search technologies"
              value={query}
              onChange={(event) =>
                setQuery(event.target.value)
              }
              placeholder="Search technologies..."
              className="
                h-11 w-full rounded-xl
                border border-border bg-card/40
                pl-11 pr-11 text-sm
                text-foreground outline-none
                placeholder:text-muted-foreground
                transition-all duration-300
                focus:border-chart-2/60
                focus:ring-2 focus:ring-chart-2/10
                [&::-webkit-search-cancel-button]:hidden
              "
            />

            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="
                  absolute right-3 top-1/2
                  -translate-y-1/2
                  cursor-pointer rounded-md p-1
                  text-muted-foreground
                  hover:text-chart-2
                "
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* Category Filters */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {filters.map((filter) => {
              const isActive =
                category === filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setCategory(filter.id);
                    setSelectedSkill(null);
                  }}
                  className={`
                    relative isolate cursor-pointer
                    rounded-md border px-3 py-1.5
                    text-xs font-medium
                    transition-colors duration-200
                    ${
                      isActive
                        ? `
                          border-chart-3/50
                          text-chart-3
                          dark:border-chart-2/50
                          dark:text-chart-1
                        `
                        : `
                          border-border bg-card/50
                          text-muted-foreground
                          hover:border-chart-2/30
                          hover:text-foreground
                        `
                    }
                  `}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-skill-filter"
                      className="
                        absolute inset-0 -z-10
                        rounded-md bg-chart-3/10
                        dark:bg-chart-5/25
                      "
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}

                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count */}
        <div
          aria-live="polite"
          className="mb-4 mt-5 flex items-center justify-between"
        >
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-chart-3 dark:text-chart-1">
              {filteredSkills.length}
            </span>{" "}
            {filteredSkills.length === 1
              ? "technology"
              : "technologies"}{" "}
            found
          </p>

          {(query || category !== "all") && (
            <button
              type="button"
              onClick={resetFilters}
              className="cursor-pointer text-xs text-chart-3 hover:underline dark:text-chart-1"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Technology Grid */}
        {filteredSkills.length > 0 ? (
          <motion.div
            layout
            className="
              grid grid-cols-2 gap-2.5
              min-[420px]:grid-cols-3
              sm:grid-cols-4
            "
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => (
                <SkillTile
                  key={skill.id}
                  skill={skill}
                  selected={
                    visibleSelectedSkill?.id === skill.id
                  }
                  onSelect={handleSelect}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-border py-14">
            <SearchX className="mb-3 size-8 text-chart-2/60" />

            <h3 className="font-medium">
              No technologies found
            </h3>

            <p className="mt-1 text-sm text-muted-foreground">
              Try a different search or category.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 cursor-pointer text-sm text-chart-3 hover:underline dark:text-chart-1"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Selected Technology Details */}
        <div className="mt-5">
          <AnimatePresence mode="wait">
            {visibleSelectedSkill && (
              <SkillDetails
                key={visibleSelectedSkill.id}
                skill={visibleSelectedSkill}
                onClose={() => setSelectedSkill(null)}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-xs text-muted-foreground">
          Always learning, building and exploring new
          technologies.
        </p>

      </section>
    </MotionConfig>
  );
}