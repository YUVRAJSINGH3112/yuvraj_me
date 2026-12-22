"use client";

import { useRef } from "react";

import {
  MapPin,
  Send,
  FileText,
  Linkedin,
  Github,
  Instagram,
  ArrowDown,
} from "lucide-react";

import { Button } from "../ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

import SystemArchitecture from "../hero/SystemArchitecture";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="hero relative mt-10 sm:mt-14"
    >
      {/* Main hero area */}
      <div
        className={cn(
          "relative isolate",
          "flex flex-col",
          "md:min-h-105 md:justify-center"
        )}
      >
        {/* Text content */}
        <div
          className={cn(
            "relative z-10",
            "w-full md:w-[52%]",
            "pointer-events-none"
          )}
        >
          {/* Designation */}
          <div className="mb-5 flex items-center gap-2">
            <span className="relative flex size-2">
              <span
                className={cn(
                  "absolute inline-flex size-full",
                  "animate-ping rounded-full",
                  "bg-chart-2 opacity-60",
                  "motion-reduce:animate-none"
                )}
              />

              <span className="relative inline-flex size-2 rounded-full bg-chart-2" />
            </span>

            <span
              className={cn(
                "text-xs font-medium uppercase",
                "tracking-[0.18em]",
                "text-chart-4 dark:text-chart-1"
              )}
            >
              Software Engineer
            </span>
          </div>

          {/* Name */}
          <h1
            className={cn(
              "text-[clamp(2.6rem,6vw,4rem)]",
              "font-extrabold leading-[1.08]",
              "tracking-[-0.045em]"
            )}
          >
            Hi, I&apos;m
            <br />

            Yuvraj Singh
            <span className="text-chart-2">.</span>
          </h1>

          {/* Tagline */}
          <h2
            className={cn(
              "mt-5 text-lg font-semibold",
              "text-chart-4 dark:text-chart-1",
              "sm:text-xl"
            )}
          >
            Building intelligent systems.
          </h2>

          {/* Short introduction */}
          <p
            className={cn(
              "mt-3 max-w-sm",
              "text-sm leading-relaxed",
              "text-muted-foreground",
              "sm:text-base"
            )}
          >
            I build scalable backends, autonomous agents
            and AI-powered applications.
          </p>

          {/* Location and current role */}
          <div
            className={cn(
              "mt-5 flex flex-wrap items-center",
              "gap-x-2 gap-y-2",
              "text-xs text-muted-foreground"
            )}
          >
            <span className="flex items-center gap-1">
              <MapPin size={13} />
              Lucknow, India
            </span>

            <span className="text-chart-2">·</span>

            <span>AI Engineer @ Tranzita</span>
          </div>

          {/* Original Shadcn buttons */}
          <div
            className={cn(
              "pointer-events-auto",
              "badge mt-7 flex max-w-sm",
              "gap-2 sm:gap-4"
            )}
          >
            <Button
              asChild
              variant="outline"
              className="mb-2 grow cursor-pointer border border-neutral-600 py-5 text-md"
            >
              <a
                href="/new_resume_yuvraj.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText />
                View CV
              </a>
            </Button>

            <Button
              asChild
              className="mb-2 grow py-5 text-md dark:bg-white"
            >
              <Link href="/contact">
                <Send />
                Get in Touch
              </Link>
            </Button>
          </div>

          {/* Social links */}
          <div className="socials pointer-events-auto mt-5 flex gap-3">
            <a
              href="https://www.linkedin.com/in/your-username"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={cn(
                "rounded-full border border-border p-2.5",
                "text-muted-foreground",
                "transition-all duration-300",
                "hover:-translate-y-1",
                "hover:border-chart-2/50",
                "hover:bg-chart-2/10",
                "hover:text-chart-3",
                "dark:hover:text-chart-1",
                "motion-reduce:hover:translate-y-0"
              )}
            >
              <Linkedin size={18} />
            </a>

            <a
              href="https://www.instagram.com/your-username"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={cn(
                "rounded-full border border-border p-2.5",
                "text-muted-foreground",
                "transition-all duration-300",
                "hover:-translate-y-1",
                "hover:border-chart-2/50",
                "hover:bg-chart-2/10",
                "hover:text-chart-3",
                "dark:hover:text-chart-1",
                "motion-reduce:hover:translate-y-0"
              )}
            >
              <Instagram size={18} />
            </a>

            <a
              href="https://github.com/your-username"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={cn(
                "rounded-full border border-border p-2.5",
                "text-muted-foreground",
                "transition-all duration-300",
                "hover:-translate-y-1",
                "hover:border-chart-2/50",
                "hover:bg-chart-2/10",
                "hover:text-chart-3",
                "dark:hover:text-chart-1",
                "motion-reduce:hover:translate-y-0"
              )}
            >
              <Github size={18} />
            </a>
          </div>
        </div>

        {/* Interactive architecture */}
        <SystemArchitecture heroRef={heroRef} />
      </div>

      {/* Hero footer */}
      <div
        className={cn(
          "mt-5 flex items-center justify-between",
          "border-t border-border/60",
          "py-4",
          "text-[9px] font-medium uppercase",
          "tracking-wider text-muted-foreground",
          "sm:text-[10px]"
        )}
      >
        <span>Design · Build · Scale</span>

        <span className="flex items-center gap-1.5">
          Scroll to explore

          <ArrowDown
            size={12}
            className="animate-bounce text-chart-2 motion-reduce:animate-none"
          />
        </span>
      </div>
    </section>
  );
}