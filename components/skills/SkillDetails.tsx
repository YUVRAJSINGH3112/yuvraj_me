"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import type { Skill } from "@/data/skills";
import { getSkillIcon } from "@/lib/skill-icons";
import SpotlightCard from "./SpotlightCard";

interface SkillDetailsProps {
  skill: Skill;
  onClose: () => void;
}

export default function SkillDetails({
  skill,
  onClose,
}: SkillDetailsProps) {
  const Icon = getSkillIcon(skill.icon);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      <SpotlightCard
        className="
          relative p-5 sm:p-6
          border-chart-3/30
          bg-chart-3/5
          dark:border-chart-2/30
          dark:bg-chart-5/10
        "
      >
        {/* Close Button */}
        <button
          type="button"
          aria-label="Close skill details"
          onClick={onClose}
          className="
            absolute right-4 top-4
            cursor-pointer rounded-md p-1.5
            text-muted-foreground
            transition-colors
            hover:bg-muted
            hover:text-foreground
          "
        >
          <X className="size-4" />
        </button>

        {/* Skill Header */}
        <div className="flex items-center gap-3 pr-8">
          <div className="rounded-xl bg-chart-3/10 p-3 dark:bg-chart-5/20">
            <Icon className="size-7 text-chart-3 dark:text-chart-1" />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {skill.name}
            </h3>

            <p className="text-xs capitalize text-muted-foreground">
              {skill.category}
            </p>
          </div>
        </div>

        {/* Skill Description */}
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {skill.description}
        </p>
      </SpotlightCard>
    </motion.div>
  );
}