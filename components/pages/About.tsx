"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, BrainCircuit, BriefcaseBusiness, Code2, Fingerprint, GraduationCap, MapPin, type LucideIcon } from "lucide-react";
import { animate, motion, useInView, useMotionValue, useTransform, type Variants } from "framer-motion";
import SpotlightCard from "@/components/skills/SpotlightCard";
import { PortraitParticleAnchor } from "@/components/hero/particles/ParticleAnchor";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { AgentNetwork, ServerStack } from "./AboutVisuals";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
};

const staticCardVariants: Variants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0, transition: { duration: 0 } },
};

function StatusDot({ pulse }: { pulse: boolean }) {
  return (
    <span aria-hidden="true" className="relative flex size-2 shrink-0">
      {pulse && <span className="absolute inline-flex size-full animate-ping rounded-full bg-chart-2 opacity-45 motion-reduce:animate-none" />}
      <span className="relative inline-flex size-full rounded-full bg-chart-2" />
    </span>
  );
}

function CardIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-chart-2/15 bg-chart-2/10 text-chart-3 dark:text-chart-1">
      <Icon aria-hidden="true" className="size-[17px]" strokeWidth={1.75} />
    </span>
  );
}

function AnimatedNumber({ target, digits = 1, suffix = "", entered, reduceMotion, delay = 0 }: {
  target: number;
  digits?: number;
  suffix?: string;
  entered: boolean;
  reduceMotion: boolean;
  delay?: number;
}) {
  const count = useMotionValue(target);
  const display = useTransform(count, value => `${Math.round(value).toString().padStart(digits, "0")}${suffix}`);
  const finalText = `${target.toString().padStart(digits, "0")}${suffix}`;

  useEffect(() => {
    if (reduceMotion || !entered) {
      count.set(target);
      return;
    }
    count.set(0);
    const animation = animate(count, target, { duration: 0.95, delay, ease: "easeOut" });
    return () => animation.stop();
  }, [count, delay, entered, reduceMotion, target]);

  return (
    <span className="text-2xl font-extrabold leading-none tracking-tight text-chart-4 tabular-nums dark:text-chart-1">
      <motion.span aria-hidden="true">{display}</motion.span>
      <span className="sr-only">{finalText}</span>
    </span>
  );
}

function BentoCard({ children, wide = false, className, reduceMotion }: {
  children: ReactNode;
  wide?: boolean;
  className?: string;
  reduceMotion: boolean;
}) {
  return (
    <motion.article data-seo-reveal data-about-card className={cn("min-w-0", wide && "col-span-full")} variants={reduceMotion ? staticCardVariants : cardVariants}>
      <SpotlightCard className={cn(
        "flex h-full min-w-0 flex-col p-3 @min-[42rem]/about:p-3.5",
        "motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none",
        className,
      )}>
        {children}
      </SpotlightCard>
    </motion.article>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const sectionVisible = useInView(sectionRef);
  const gridVisible = useInView(gridRef, { amount: 0.12 });
  const entered = useInView(gridRef, { amount: 0.12, once: true });
  const active = gridVisible && !reduceMotion;

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="@container/about relative flex w-full scroll-mt-16 flex-col justify-center gap-6 py-10 lg:min-h-[100svh] lg:scroll-mt-0 lg:pt-20 lg:pb-10"
    >
      <header>
        <p className="mb-1.5 text-sm text-muted-foreground">Behind the code</p>
        <div className="flex items-center gap-2.5">
          <Fingerprint aria-hidden="true" className="size-6 text-chart-3 dark:text-chart-2" />
          <h2 id="about-heading" className="text-2xl font-semibold tracking-tight">About Yuvraj Singh</h2>
        </div>
        <div aria-hidden="true" className="mt-3 h-0.5 w-16 rounded-full bg-linear-to-r from-chart-4 via-chart-2 to-chart-1" />
      </header>

      <div className="grid min-w-0 items-center gap-6 @min-[30rem]/about:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] @min-[30rem]/about:gap-4 @min-[44rem]/about:gap-7">
        <div data-about-profile className="flex min-w-0 flex-col items-center text-center">
          <PortraitParticleAnchor />
          <h3 className="mt-3 text-lg font-bold tracking-tight">Yuvraj Singh</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">AI Engineer · <span className="whitespace-nowrap">Backend Developer</span></p>
          <p className="mt-2 flex items-center justify-center gap-1 text-xs text-muted-foreground">
            <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-chart-3 dark:text-chart-1" />
            Lucknow, India
          </p>

          <Link
            href="/contact"
            className="group mt-4 flex w-full max-w-[15rem] items-center gap-2 rounded-lg border border-chart-2/20 bg-chart-2/5 px-2 py-2.5 text-left transition-colors hover:border-chart-2/50 hover:bg-chart-2/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring @min-[38rem]/about:gap-2.5 @min-[38rem]/about:px-2.5"
          >
            <StatusDot pulse={sectionVisible && !reduceMotion} />
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold leading-snug text-chart-4 dark:text-chart-1">Available for freelance</span>
              <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">Open to new projects</span>
            </span>
            <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 text-chart-3 dark:text-chart-1 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
          </Link>
        </div>

        <motion.div
          data-about-grid
          ref={gridRef}
          className="grid min-w-0 grid-cols-2 items-stretch gap-2.5 @max-[16rem]/about:grid-cols-1 @min-[42rem]/about:gap-3"
          initial={reduceMotion ? false : "hidden"}
          animate={entered || reduceMotion ? "visible" : "hidden"}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.065 } } }}
        >
          <BentoCard wide reduceMotion={reduceMotion} className="bg-linear-to-br from-chart-2/12 via-chart-2/5 to-transparent dark:from-chart-4/25 dark:via-chart-3/10">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-chart-2/20 bg-chart-2/10 text-chart-3 dark:text-chart-1">
                <BrainCircuit aria-hidden="true" className="size-6" strokeWidth={1.6} />
              </span>
              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-1.5">
                  <StatusDot pulse={active} />
                  <span className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground">CURRENT ROLE</span>
                </div>
                <h3 className="text-xl font-bold leading-tight tracking-tight">AI Engineer</h3>
                <p className="mt-0.5 text-xs font-medium text-chart-4 dark:text-chart-1"><Link href="/experience">@ Tranzita Systems</Link></p>
              </div>
            </div>
          </BentoCard>

          <BentoCard reduceMotion={reduceMotion}>
            <div className="mb-2 flex min-w-0 items-center justify-between gap-1.5">
              <CardIcon icon={Code2} />
              <AnimatedNumber target={350} suffix="+" entered={entered} reduceMotion={reduceMotion} delay={0.12} />
            </div>
            <h3 className="text-sm font-semibold leading-snug tracking-tight">LeetCode Problems</h3>
            <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">DSA &amp; Problem Solving</p>
          </BentoCard>

          <BentoCard reduceMotion={reduceMotion}>
            <div className="mb-2 flex min-w-0 items-center justify-between gap-1.5">
              <CardIcon icon={BriefcaseBusiness} />
              <AnimatedNumber target={3} digits={2} entered={entered} reduceMotion={reduceMotion} delay={0.19} />
            </div>
            <h3 className="text-sm font-semibold leading-snug tracking-tight">Freelance Projects</h3>
            <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">Successfully delivered</p>
          </BentoCard>

          <BentoCard reduceMotion={reduceMotion}>
            <div className="mb-2 flex min-w-0 items-center justify-between gap-1.5">
              <CardIcon icon={GraduationCap} />
              <span className="text-2xl font-extrabold leading-none tracking-tight text-chart-4 tabular-nums dark:text-chart-1">2027</span>
            </div>
            <h3 className="text-sm font-semibold leading-snug tracking-tight">B.Tech CSE · <Link href="/experience#education">BBDNIIT</Link></h3>
            <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">2023–2027 · Lucknow</p>
            <p className="mt-1 text-[11px] font-medium leading-snug text-chart-4 dark:text-chart-1">Currently pursuing</p>
          </BentoCard>

          <BentoCard reduceMotion={reduceMotion}>
            <div className="mb-1.5"><AgentNetwork active={active} /></div>
            <h3 className="text-sm font-semibold leading-snug tracking-tight">Agentic AI Systems</h3>
            <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">AI agents · RAG · Orchestration</p>
          </BentoCard>

          <BentoCard wide reduceMotion={reduceMotion}>
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold tracking-tight @min-[38rem]/about:text-base">Backend Engineering</h3>
                <p className="mt-1 text-xs leading-snug text-muted-foreground">Building reliable backend services.</p>
              </div>
              <ServerStack active={active} />
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["Scalable APIs", "Microservices", "Distributed Systems"].map(skill => (
                <span key={skill} className="rounded-md border border-chart-2/15 bg-chart-2/5 px-1.5 py-1 text-[10px] font-medium leading-none text-foreground/80">
                  {skill}
                </span>
              ))}
            </div>
          </BentoCard>
        </motion.div>
      </div>
    </section>
  );
}
