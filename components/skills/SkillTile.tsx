"use client";

import { motion } from "framer-motion";
import type { Skill } from "@/data/skills";
import { getSkillIcon } from "@/lib/skill-icons";
import SpotlightCard from "./SpotlightCard";

interface SkillTileProps {
  skill: Skill;
  selected: boolean;
  onSelect: (skill: Skill) => void;
}

export default function SkillTile({
  skill,
  selected,
  onSelect,
}: SkillTileProps) {
  const Icon = getSkillIcon(skill.icon);

  return (
    <motion.div
      data-seo-reveal
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      <SpotlightCard
        className={`
          h-full
          ${
            selected
              ? `
                border-chart-3/70
                bg-chart-3/10
                dark:border-chart-2/70
                dark:bg-chart-5/15
              `
              : ""
          }
        `}
      >
        <button
          type="button"
          aria-pressed={selected}
          onClick={() => onSelect(skill)}
          className="
            group flex h-full min-h-26 w-full
            cursor-pointer flex-col
            items-center justify-center
            gap-3 px-2 py-5
            outline-none
            focus-visible:ring-2
            focus-visible:ring-inset
            focus-visible:ring-chart-2
          "
        >
          <Icon
            className={`
              size-7
              transition-all duration-300
              motion-safe:group-hover:scale-110
              ${
                selected
                  ? "text-chart-3 dark:text-chart-1"
                  : `
                    text-muted-foreground
                    group-hover:text-chart-3
                    dark:group-hover:text-chart-2
                  `
              }
            `}
          />

          <span
            className={`
              text-center text-xs font-medium
              transition-colors duration-300
              sm:text-sm
              ${
                selected
                  ? "text-chart-3 dark:text-chart-1"
                  : "text-foreground"
              }
            `}
          >
            {skill.name}
          </span>
        </button>
      </SpotlightCard>
    </motion.div>
  );
}