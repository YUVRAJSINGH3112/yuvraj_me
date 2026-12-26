"use client";

import {
  Card,
  CardHeader,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";

import {
  ArrowUpRight,
  Route,
} from "lucide-react";

import Link from "next/link";

import { useRef } from "react";
import type { MouseEvent } from "react";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const journeyLinks = [
  {
    href: "/certificates",
    title: "Certifications",
    description:
      "Verified credentials, learning streaks, and domain specializations.",
    meta: "Courses and licenses",
    action: "Explore certifications",
    type: "certificates",
  },
  {
    href: "/achievement",
    title: "Achievements",
    description:
      "Leadership, hackathon highlights, workshops, and standout milestones.",
    meta: "Impact and milestones",
    action: "View achievements",
    type: "achievements",
  },
  {
    href: "/coding-stats",
    title: "Coding Profiles",
    description:
      "Competitive programming, problem-solving consistency, and public profiles.",
    meta: "Practice and rankings",
    action: "Explore profiles",
    type: "coding",
  },
] as const;

type JourneyItem = (typeof journeyLinks)[number];

// Custom illustrations
function JourneyVisual({
  type,
}: {
  type: JourneyItem["type"];
}) {
  return (
    <div
      aria-hidden="true"
      className="
        relative flex h-32 w-full
        items-center justify-center
        overflow-hidden
      "
    >
      {/* Ambient glow */}
      <div
        className="
          absolute size-24 rounded-full
          bg-chart-2/10 blur-3xl
          transition-all duration-500
          group-hover:scale-150
          group-hover:bg-chart-2/25
        "
      />

      <svg
        viewBox="0 0 180 120"
        className="relative h-full w-full max-w-[180px]"
        fill="none"
      >
        {/* Certifications */}
        {type === "certificates" && (
          <>
            {/* Back certificate */}
            <g
              className="
                origin-center
                transition-transform duration-500
                group-hover:translate-x-3
                group-hover:rotate-12
                motion-reduce:transition-none
              "
            >
              <rect
                x="59"
                y="22"
                width="76"
                height="77"
                rx="6"
                transform="rotate(9 97 60)"
                fill="var(--card)"
                stroke="var(--chart-2)"
                strokeOpacity=".4"
              />
            </g>

            {/* Front certificate */}
            <g
              className="
                origin-center
                transition-transform duration-500
                group-hover:-translate-x-2
                group-hover:-translate-y-2
                group-hover:-rotate-6
                motion-reduce:transition-none
              "
            >
              <rect
                x="40"
                y="18"
                width="78"
                height="78"
                rx="6"
                fill="var(--card)"
                stroke="var(--chart-2)"
                strokeOpacity=".8"
              />

              <rect
                x="49"
                y="27"
                width="60"
                height="60"
                rx="3"
                stroke="var(--chart-2)"
                strokeOpacity=".15"
              />

              <path
                d="M57 38 H100 M57 48 H93 M57 58 H81"
                stroke="var(--chart-2)"
                strokeWidth="3"
                strokeLinecap="round"
                opacity=".45"
              />

              {/* Certificate seal */}
              <path
                d="M88 78 L85 94 L95 89 L104 94 L101 78"
                fill="var(--chart-3)"
                opacity=".7"
              />

              <circle
                cx="95"
                cy="74"
                r="13"
                fill="var(--card)"
                stroke="var(--chart-2)"
                strokeWidth="1.5"
              />

              <path
                d="M89 74 L93 78 L101 70"
                stroke="var(--chart-2)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </>
        )}

        {/* Achievements */}
        {type === "achievements" && (
          <>
            {/* Trophy */}
            <g
              className="
                origin-center
                transition-transform duration-500
                group-hover:-translate-y-2
                group-hover:rotate-6
                group-hover:scale-110
                motion-reduce:transition-none
              "
            >
              <path
                d="M63 24 H117 V48
                   Q117 75 90 77
                   Q63 75 63 48 Z"
                fill="var(--chart-2)"
                fillOpacity=".12"
                stroke="var(--chart-2)"
                strokeWidth="1.5"
              />

              {/* Handles */}
              <path
                d="M63 32 H46 V43
                   Q46 61 66 61
                   M117 32 H134 V43
                   Q134 61 114 61"
                stroke="var(--chart-2)"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Trophy stand */}
              <path
                d="M90 77 V94 M72 97 H108"
                stroke="var(--chart-2)"
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Star */}
              <path
                d="M90 33 L95 45 L108 46
                   L98 55 L101 68 L90 61
                   L79 68 L82 55 L72 46
                   L85 45 Z"
                fill="var(--chart-2)"
                className="
                  opacity-70 transition-opacity
                  group-hover:opacity-100
                "
              />
            </g>

            {/* Floating particles */}
            {[
              [35, 24],
              [145, 30],
              [40, 83],
              [140, 87],
              [90, 10],
            ].map(([x, y], index) => (
              <circle
                key={index}
                cx={x}
                cy={y}
                r={index % 2 === 0 ? 2 : 1.5}
                fill="var(--chart-2)"
                className="
                  opacity-20
                  transition-all duration-500
                  group-hover:opacity-100
                  group-hover:-translate-y-2
                "
                style={{
                  transitionDelay: `${index * 60}ms`,
                }}
              />
            ))}
          </>
        )}

        {/* Coding Profiles */}
        {type === "coding" && (
          <g
            className="
              origin-center
              transition-transform duration-500
              group-hover:-translate-y-1
              group-hover:scale-105
              motion-reduce:transition-none
            "
          >
            {/* Dashboard frame */}
            <rect
              x="14"
              y="20"
              width="152"
              height="82"
              rx="7"
              fill="var(--card)"
              stroke="var(--chart-2)"
              strokeOpacity=".5"
            />

            <path
              d="M14 36 H166"
              stroke="var(--chart-2)"
              strokeOpacity=".2"
            />

            {/* Window dots */}
            {[24, 31, 38].map((x) => (
              <circle
                key={x}
                cx={x}
                cy="28"
                r="1.8"
                fill="var(--chart-2)"
                opacity=".6"
              />
            ))}

            {/* Contribution grid */}
            {Array.from({ length: 65 }, (_, index) => {
              const column = index % 13;
              const row = Math.floor(index / 13);

              const opacity = [
                0.12, 0.3, 0.6, 0.85, 0.2,
              ][(index * 7 + row) % 5];

              return (
                <rect
                  key={index}
                  x={24 + column * 10.3}
                  y={44 + row * 10}
                  width="7.5"
                  height="7.5"
                  rx="1.5"
                  fill="var(--chart-2)"
                  fillOpacity={opacity}
                  className="
                    transition-all duration-300
                    group-hover:fill-opacity-100
                  "
                  style={{
                    transitionDelay: `${column * 25}ms`,
                  }}
                />
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
}

// Individual journey card
function JourneyCard({ item }: { item: JourneyItem }) {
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

    const rotateX = (0.5 - y / rect.height) * 18;
    const rotateY = (x / rect.width - 0.5) * 18;

    visual.style.transform = `
      perspective(600px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
    `;
  };

  const handleMouseLeave = () => {
    if (visualRef.current) {
      visualRef.current.style.transform = `
        perspective(600px)
        rotateX(0deg)
        rotateY(0deg)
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
      <Link
        href={item.href}
        className="
          block h-full rounded-xl
          focus-visible:outline-2
          focus-visible:outline-chart-2
          focus-visible:outline-offset-4
        "
      >
        <Card
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="
            group relative isolate
            flex h-full flex-col gap-0
            overflow-hidden rounded-xl p-0
            border-border bg-card
            transition-all duration-300
            hover:-translate-y-1
            hover:border-chart-2/50
            hover:shadow-xl
            hover:shadow-chart-3/10
            motion-reduce:transform-none
          "
        >
          {/* Mouse-following spotlight */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute inset-0
              -z-10 opacity-0
              transition-opacity duration-300
              group-hover:opacity-100
            "
            style={{
              background: `
                radial-gradient(
                  280px circle at
                  var(--mouse-x, 50%)
                  var(--mouse-y, 50%),
                  color-mix(
                    in oklch,
                    var(--chart-2) 15%,
                    transparent
                  ),
                  transparent 80%
                )
              `,
            }}
          />

          {/* Illustration */}
          <div
            className="
              relative overflow-hidden
              bg-linear-to-b
              from-chart-1/5 to-transparent
              dark:from-chart-5/10
              px-4 pt-3
            "
          >
            <div
              ref={visualRef}
              className="
                transition-transform
                duration-300 ease-out
                motion-reduce:transition-none
              "
            >
              <JourneyVisual type={item.type} />
            </div>
          </div>

          {/* Original content */}
          <CardHeader className="flex flex-1 flex-col px-4 pt-3 pb-4">
            <p
              className="
                text-[10px] font-semibold uppercase
                tracking-wider
                text-chart-4 dark:text-chart-1
              "
            >
              {item.meta}
            </p>

            <CardTitle role="heading" aria-level={3}
              className="
                mt-1 text-xl font-bold tracking-tight
                transition-colors duration-300
                group-hover:text-chart-3
                dark:group-hover:text-chart-1
              "
            >
              {item.title}
            </CardTitle>

            <CardDescription className="mt-2 text-sm leading-relaxed">
              {item.description}
            </CardDescription>
          </CardHeader>

          {/* Card action */}
          <div className="mt-auto px-4 pb-4">
            <div className="border-t border-chart-2/15 pt-3">
              <div
                className="
                  flex items-center justify-between gap-2
                  text-xs font-medium
                  text-chart-4 dark:text-chart-1
                "
              >
                <span>{item.action}</span>

                <ArrowUpRight
                  size={16}
                  className="
                    shrink-0
                    transition-transform duration-300
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                  "
                />
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}

// Main section
export default function Others() {
  return (
    <section className="my-20">

      {/* Section heading */}
      <div className="mb-6">
        <p className="leading-none text-muted-foreground">
          Beyond projects
        </p>

        <h2 className="mt-2 flex items-center gap-2 text-2xl font-bold">
          <Route className="size-6 text-chart-3 dark:text-chart-1" />
          My Journey
        </h2>

        <div
          className="
            mt-3 h-0.5 w-16 rounded-full
            bg-linear-to-r
            from-chart-4 via-chart-2 to-chart-1
          "
        />

        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Not just shipped work, but the proof around it too:
          certifications, recognitions, and coding consistency.
        </p>
      </div>

      {/* Compact Bento Grid */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {journeyLinks.map((item) => (
          <JourneyCard
            key={item.href}
            item={item}
          />
        ))}
      </div>

    </section>
  );
}
