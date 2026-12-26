import Navbar from "@/components/pages/Navbar";
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import {
  Trophy,
  ArrowUpRight,
  BriefcaseBusiness,
  Users,
  Mic2,
  CheckCircle2,
} from "lucide-react";

import Link from "next/link";

import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/achievement");

const achievements = [
  {
    title: "Technical Lead",
    organization: "Google Developer Groups on Campus",
    description:
      "Organized and conducted technical workshops, mentored students, and led community-driven learning initiatives on modern web development and cloud technologies.",
    year: "2026",
    icon: Users,
    label: "Leadership",
    type: "leadership",
  },
  {
    title: "Top 10 Finalist",
    organization: "Samadhan Hackathon",
    description:
      "Built an AI-powered web testing automation solution and secured a Top 10 position among 150+ participating teams.",
    year: "2026",
    icon: Trophy,
    label: "Hackathon",
    type: "hackathon",
  },
  {
    title: "Technical Workshop Speaker",
    organization: "Developer Community",
    description:
      "Conducted hands-on workshops on React, JavaScript, Git/GitHub, and modern web development, helping students build real-world development skills.",
    year: "2026",
    icon: Mic2,
    label: "Community",
    type: "speaker",
  },
];

// Featured Freelance Projects Visual
function FreelanceVisual() {
  return (
    <svg
      viewBox="0 0 300 240"
      fill="none"
      aria-hidden="true"
      className="w-full max-w-[300px]"
    >
      {/* Orbital Rings */}
      <g className="origin-center transition-transform duration-1000 group-hover:rotate-45">
        {[75, 95, 115].map((radius) => (
          <circle
            key={radius}
            cx="150"
            cy="120"
            r={radius}
            stroke="var(--chart-2)"
            strokeOpacity=".18"
            strokeDasharray="4 7"
          />
        ))}

        <circle cx="150" cy="25" r="3" fill="var(--chart-1)" />
        <circle cx="245" cy="120" r="3" fill="var(--chart-2)" />
        <circle cx="75" cy="178" r="3" fill="var(--chart-1)" />
      </g>

      {/* Left Project Window */}
      <g className="transition-transform duration-500 group-hover:-translate-x-3 group-hover:-translate-y-2">
        <rect
          x="18"
          y="65"
          width="108"
          height="85"
          rx="8"
          fill="var(--background)"
          stroke="var(--chart-2)"
          strokeOpacity=".6"
        />

        <path
          d="M18 83 H126"
          stroke="var(--chart-2)"
          strokeOpacity=".4"
        />

        {[29, 37, 45].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="74"
            r="2"
            fill="var(--chart-2)"
          />
        ))}

        <rect
          x="29"
          y="94"
          width="40"
          height="40"
          rx="4"
          fill="var(--chart-2)"
          fillOpacity=".12"
        />

        <path
          d="M79 98 H114 M79 108 H107 M79 118 H114"
          stroke="var(--chart-2)"
          strokeOpacity=".5"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Right Project Window */}
      <g className="transition-transform duration-500 group-hover:translate-x-3 group-hover:-translate-y-2">
        <rect
          x="174"
          y="65"
          width="108"
          height="85"
          rx="8"
          fill="var(--background)"
          stroke="var(--chart-2)"
          strokeOpacity=".6"
        />

        <path
          d="M174 83 H282"
          stroke="var(--chart-2)"
          strokeOpacity=".4"
        />

        {[185, 193, 201].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="74"
            r="2"
            fill="var(--chart-2)"
          />
        ))}

        <path
          d="M187 130 L205 112 L221 121 L265 95"
          stroke="var(--chart-2)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <circle
          cx="265"
          cy="95"
          r="4"
          fill="var(--chart-1)"
        />
      </g>

      {/* Main Project Window */}
      <g className="transition-transform duration-500 group-hover:-translate-y-3">
        <rect
          x="83"
          y="91"
          width="134"
          height="103"
          rx="9"
          fill="var(--background)"
          stroke="var(--chart-2)"
          strokeWidth="1.5"
        />

        <path
          d="M83 111 H217"
          stroke="var(--chart-2)"
          strokeOpacity=".4"
        />

        {[95, 104, 113].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="101"
            r="2.5"
            fill="var(--chart-2)"
          />
        ))}

        <rect
          x="95"
          y="122"
          width="110"
          height="59"
          rx="5"
          fill="var(--chart-2)"
          fillOpacity=".08"
        />

        <circle
          cx="150"
          cy="151"
          r="20"
          fill="var(--chart-2)"
          fillOpacity=".12"
          stroke="var(--chart-2)"
        />

        <path
          d="M140 151 L147 158 L161 143"
          stroke="var(--chart-2)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Successful Delivery Label */}
      <text
        x="150"
        y="222"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        letterSpacing="3"
        fill="var(--chart-2)"
      >
        PROJECTS DELIVERED
      </text>
    </svg>
  );
}

// Individual Achievement Illustrations
function AchievementVisual({
  type,
}: {
  type: string;
}) {
  return (
    <svg
      viewBox="0 0 240 150"
      fill="none"
      aria-hidden="true"
      className="w-full max-w-[240px]"
    >
      {/* Ambient Rings */}
      <circle
        cx="120"
        cy="75"
        r="65"
        stroke="var(--chart-2)"
        strokeOpacity=".12"
        strokeDasharray="3 6"
      />

      <circle
        cx="120"
        cy="75"
        r="48"
        stroke="var(--chart-2)"
        strokeOpacity=".1"
      />

      {/* Leadership */}
      {type === "leadership" && (
        <>
          <g
            stroke="var(--chart-2)"
            strokeDasharray="4 5"
            strokeWidth="1.5"
          >
            <path d="M120 75 L45 105" />
            <path d="M120 75 L195 105" />
            <path d="M120 75 V25" />
          </g>

          {[
            [45, 105],
            [195, 105],
            [120, 25],
          ].map(([x, y], index) => (
            <g
              key={index}
              className="
                origin-center transition-transform
                duration-500 group-hover:scale-110
              "
              style={{ transformBox: "fill-box" }}
            >
              <circle
                cx={x}
                cy={y}
                r="19"
                fill="var(--background)"
                stroke="var(--chart-2)"
                strokeWidth="1.5"
              />

              <circle
                cx={x}
                cy={y - 5}
                r="4.5"
                fill="var(--chart-2)"
              />

              <path
                d={`M${x - 8} ${y + 8} Q${x} ${y - 5} ${x + 8} ${y + 8}`}
                stroke="var(--chart-2)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>
          ))}

          <circle
            cx="120"
            cy="75"
            r="27"
            fill="var(--background)"
            stroke="var(--chart-2)"
            strokeWidth="2"
          />

          <circle
            cx="120"
            cy="75"
            r="26"
            fill="var(--chart-2)"
            fillOpacity=".1"
          />

          <path
            d="M107 75 L116 84 L134 64"
            stroke="var(--chart-2)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {/* Hackathon Trophy */}
      {type === "hackathon" && (
        <g
          className="
            origin-center transition-transform
            duration-500 group-hover:-translate-y-2
            group-hover:scale-105
          "
        >
          <path
            d="M88 25 H152 V63 Q152 92 120 100 Q88 92 88 63Z"
            fill="var(--chart-2)"
            fillOpacity=".12"
            stroke="var(--chart-2)"
            strokeWidth="2"
          />

          <path
            d="
              M88 36 H66 V48 Q66 75 91 75
              M152 36 H174 V48 Q174 75 149 75
              M120 100 V121
              M96 126 H144
            "
            stroke="var(--chart-2)"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <text
            x="120"
            y="66"
            fontSize="28"
            fontWeight="bold"
            textAnchor="middle"
            fill="var(--chart-2)"
          >
            10
          </text>

          <circle cx="50" cy="35" r="3" fill="var(--chart-1)" />
          <circle cx="190" cy="90" r="3" fill="var(--chart-1)" />
        </g>
      )}

      {/* Workshop Speaker */}
      {type === "speaker" && (
        <>
          <g
            className="
              origin-center transition-transform
              duration-500 group-hover:scale-110
            "
          >
            <rect
              x="103"
              y="27"
              width="34"
              height="63"
              rx="17"
              fill="var(--chart-2)"
              fillOpacity=".12"
              stroke="var(--chart-2)"
              strokeWidth="2"
            />

            <path
              d="
                M91 72 V78
                A29 29 0 0 0 149 78
                V72
                M120 107 V126
                M101 126 H139
              "
              stroke="var(--chart-2)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>

          <g
            className="
              opacity-50 transition-all duration-500
              group-hover:opacity-100
            "
            stroke="var(--chart-2)"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M77 48 Q57 75 77 102" />
            <path d="M60 35 Q28 75 60 115" />
            <path d="M163 48 Q183 75 163 102" />
            <path d="M180 35 Q212 75 180 115" />
          </g>
        </>
      )}
    </svg>
  );
}

// Featured Achievement Card
function FeaturedAchievement() {
  return (
    <Card
      className="
        group relative isolate overflow-hidden
        rounded-xl border-chart-2/25 p-0
        bg-linear-to-br
        from-chart-1/15 via-chart-2/5 to-card
        dark:from-chart-5/25
        dark:via-chart-4/10
        dark:to-card
        transition-all duration-500
        hover:border-chart-2/50
        hover:shadow-xl
        hover:shadow-chart-3/10
      "
    >
      {/* Background Glow */}
      <div
        className="
          pointer-events-none absolute
          -right-16 top-0 -z-10
          size-64 rounded-full
          bg-chart-2/10 blur-3xl
          transition-all duration-700
          group-hover:scale-150
          group-hover:bg-chart-2/20
        "
      />

      <CardContent
        className="
          grid items-center gap-5 p-5
          sm:grid-cols-[1.2fr_0.8fr]
          sm:p-7
        "
      >
        {/* Featured Content */}
        <div>
          <div
            className="
              mb-5 flex items-center gap-2
              text-xs font-medium
              uppercase tracking-wider
              text-chart-3 dark:text-chart-1
            "
          >
            <BriefcaseBusiness size={14} />
            Featured Achievement
          </div>

          <div className="flex items-end gap-3">
            <span
              className="
                text-6xl font-extrabold
                tracking-tighter
                text-chart-3 dark:text-chart-1
                transition-transform duration-500
                group-hover:-translate-y-1
                sm:text-7xl
              "
            >
              03
            </span>

            <CheckCircle2
              size={24}
              className="mb-2 text-chart-2"
            />
          </div>

          <h2 className="mt-3 text-xl font-bold tracking-tight sm:text-2xl">
            Successful Freelance Projects
          </h2>

          <p
            className="
              mt-3 max-w-md text-sm
              leading-6 text-muted-foreground
            "
          >
            Successfully delivered three freelance projects,
            building real-world digital solutions focused on
            performance, modern UI/UX and client requirements.
          </p>

          {/* Project Categories */}
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              "Web Development",
              "Client Delivery",
              "UI/UX",
            ].map((tag) => (
              <span
                key={tag}
                className="
                  rounded-md border border-chart-2/20
                  bg-chart-2/5 px-2.5 py-1
                  text-xs text-chart-4
                  dark:text-chart-1
                "
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            href="/projects"
            className="
              group/link mt-6 inline-flex
              items-center gap-2 text-sm font-medium
              text-chart-3 dark:text-chart-1
            "
          >
            Explore client projects

            <ArrowUpRight
              size={15}
              className="
                transition-transform duration-300
                group-hover/link:-translate-y-0.5
                group-hover/link:translate-x-0.5
              "
            />
          </Link>
        </div>

        {/* Featured Illustration */}
        <div className="relative flex items-center justify-center">
          <FreelanceVisual />
        </div>
      </CardContent>
    </Card>
  );
}

// Achievement Card
function AchievementCard({
  achievement,
  index,
}: {
  achievement: (typeof achievements)[number];
  index: number;
}) {
  const Icon = achievement.icon;

  return (
    <Card
      className="
        group relative isolate flex h-full
        flex-col gap-0 overflow-hidden
        rounded-xl border-border bg-card p-0
        transition-all duration-300
        hover:-translate-y-1
        hover:border-chart-2/40
        hover:shadow-lg
        hover:shadow-chart-3/10
        animate-in fade-in slide-in-from-bottom-3
      "
      style={{
        animationDelay: `${index * 100}ms`,
        animationFillMode: "both",
      }}
    >
      {/* Hover Background */}
      <div
        className="
          pointer-events-none absolute inset-0
          -z-10 bg-linear-to-br
          from-chart-2/10 to-transparent
          opacity-0 transition-opacity duration-500
          group-hover:opacity-100
        "
      />

      {/* Illustration */}
      <div
        className="
          relative flex items-center justify-center
          overflow-hidden px-5 pb-2 pt-5
        "
      >
        <div
          className="
            absolute size-28 rounded-full
            bg-chart-2/5 blur-3xl
            transition-all duration-500
            group-hover:scale-150
            group-hover:bg-chart-2/15
          "
        />

        <AchievementVisual type={achievement.type} />
      </div>

      <CardContent className="flex flex-1 flex-col p-5">
        {/* Category and Year */}
        <div className="flex items-center justify-between gap-2">
          <div
            className="
              flex items-center gap-1.5
              text-[10px] font-semibold
              uppercase tracking-wider
              text-chart-3 dark:text-chart-1
            "
          >
            <Icon size={13} />
            {achievement.label}
          </div>

          <span className="text-xs text-muted-foreground">
            {achievement.year}
          </span>
        </div>

        <CardTitle as="h2"
          className="
            mt-3 text-lg font-bold tracking-tight
            transition-colors duration-300
            group-hover:text-chart-3
            dark:group-hover:text-chart-1
          "
        >
          {achievement.title}
        </CardTitle>

        <p className="mt-1.5 text-xs font-medium text-muted-foreground">
          {achievement.organization}
        </p>

        <CardDescription className="mt-4 text-sm leading-6">
          {achievement.description}
        </CardDescription>

        {/* Footer */}
        <div className="mt-auto pt-5">
          <div
            className="
              flex items-center gap-2
              border-t border-border pt-3
              text-xs font-medium
              text-chart-3 dark:text-chart-1
            "
          >
            <CheckCircle2 size={14} />
            Milestone achieved
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Main Achievement Page
export default function Achievements() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main id="main-content"
        className="
          mx-auto w-full max-w-3xl
          px-4 pb-16 pt-24
          sm:px-6 lg:pt-30
        "
      >
        {/* Page Heading */}
        <header
          className="
            mb-8 animate-in fade-in
            slide-in-from-bottom-2 duration-500
          "
        >
          <p
            className="
              text-xs font-semibold uppercase
              tracking-[0.2em] text-muted-foreground
            "
          >
            Beyond the code
          </p>

          <h1
            className="
              mt-3 flex items-center gap-3
              text-2xl font-extrabold
              tracking-tight sm:text-3xl
            "
          >
            <Trophy
              className="
                size-7 shrink-0
                text-chart-3 dark:text-chart-1
              "
            />

            Achievements & Recognition
          </h1>

          {/* Gradient Underline */}
          <div
            className="
              mt-3 h-0.5 w-16 rounded-full
              bg-linear-to-r
              from-chart-4 via-chart-2 to-chart-1
            "
          />

          <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
            Highlights from my software development, technical leadership and hackathon experience.
          </p>
        </header>

        {/* Featured Achievement */}
        <section>
          <FeaturedAchievement />
        </section>

        {/* Remaining Achievements */}
        <section className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {achievements.map((achievement, index) => (
            <AchievementCard
              key={achievement.title}
              achievement={achievement}
              index={index}
            />
          ))}
        </section>
      </main>
    </div>
  );
}
