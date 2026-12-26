"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { ThemeToggleButton } from "@/components/ui/ThemeToggleButton";

import {
  Menu,
  X,
  Home,
  BriefcaseBusiness,
  Layers3,
  Code2,
  Award,
  Trophy,
  Terminal,
  Mail,
  ArrowUpRight,
  LayoutGrid,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

const navLinks = [
  { label: "Home", href: "/", icon: Home },
  {
    label: "Experience",
    href: "/experience",
    icon: BriefcaseBusiness,
  },
  {
    label: "Projects",
    href: "/projects",
    icon: Layers3,
  },
  {
    label: "Tech Stack",
    href: "/skills",
    icon: Code2,
  },
  {
    label: "Certifications",
    href: "/certificates",
    icon: Award,
  },
  {
    label: "Achievements",
    href: "/achievement",
    icon: Trophy,
  },
  {
    label: "Coding Stats",
    href: "/coding-stats",
    icon: Terminal,
  },
  {
    label: "Contact",
    href: "/contact",
    icon: Mail,
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href ||
        pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [isOpen]);

  return (
    <nav
      aria-label="Main navigation"
      className="
        fixed inset-x-0 top-0 z-50
        bg-background/70 backdrop-blur-xl
      "
    >
      <noscript>
        <style>{'nav[aria-label="Main navigation"] { position: static !important; }'}</style>
        <div className="flex flex-wrap gap-3 bg-background p-3">
          {navLinks.map(({ label, href }) => <Link key={href} href={href}>{label}</Link>)}
        </div>
      </noscript>
      <div
        className="
          flex items-center justify-between
          p-3 lg:px-90
        "
      >
        {/* YS Logo */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          aria-label="Go to homepage"
          className="
            group relative grid size-10 shrink-0
            place-items-center rounded-lg
            transition-all duration-300
            hover:bg-chart-2/5 active:scale-95
          "
        >
          <Image
            src="/images/ys-logo.svg"
            alt="Yuvraj Singh Logo"
            width={40}
            height={40}
            loading="eager"
            className="
              object-contain
              transition-transform duration-300
              group-hover:scale-110
            "
          />
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggleButton className="h-10 w-10 p-2" />

          <div ref={menuRef} className="relative">
            {/* Hamburger Button */}
            <button
              ref={buttonRef}
              type="button"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls={isOpen ? "bento-navigation" : undefined}
              onClick={() => setIsOpen(!isOpen)}
              className={`
                grid size-10 cursor-pointer
                place-items-center rounded-lg
                border transition-all duration-300
                active:scale-95
                focus-visible:outline-2
                focus-visible:outline-chart-2
                ${
                  isOpen
                    ? "border-chart-2/30 bg-chart-2/10 text-chart-3 dark:text-chart-1"
                    : "border-border bg-secondary hover:bg-chart-2/5"
                }
              `}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={isOpen ? "close" : "menu"}
                  initial={
                    reduceMotion
                      ? false
                      : { rotate: -90, opacity: 0 }
                  }
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.15,
                  }}
                >
                  {isOpen ? <X size={22} /> : <Menu size={22} />}
                </motion.span>
              </AnimatePresence>
            </button>

            {/* Bento Navigation Panel */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  id="bento-navigation"
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: -10,
                          scale: 0.95,
                        }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: -8,
                    scale: 0.96,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.22,
                  }}
                  className="
                    absolute right-0 top-full mt-3
                    w-[calc(100vw-24px)] sm:w-[360px]
                    max-h-[calc(100dvh-90px)]
                    overflow-y-auto
                    origin-top-right rounded-2xl
                    border border-chart-2/20
                    bg-background/95 p-3
                    shadow-xl shadow-chart-3/10
                    backdrop-blur-2xl
                  "
                  data-lenis-prevent
                >
                  {/* Panel Heading */}
                  <div className="flex items-center justify-between px-1 pb-4 pt-1">
                    <p
                      className="
                        text-[10px] font-semibold
                        uppercase tracking-[0.18em]
                        text-muted-foreground
                      "
                    >
                      Explore my portfolio
                    </p>

                    <LayoutGrid
                      size={16}
                      className="text-chart-3 dark:text-chart-1"
                    />
                  </div>

                  {/* Bento Grid */}
                  <div className="grid grid-cols-2 gap-2">
                    {navLinks.map((item, index) => {
                      const Icon = item.icon;
                      const active = isActive(item.href);

                      return (
                        <motion.div
                          key={item.href}
                          initial={
                            reduceMotion
                              ? false
                              : { opacity: 0, y: 8 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: reduceMotion
                              ? 0
                              : index * 0.035,
                          }}
                        >
                          <Link
                            href={item.href}
                            aria-current={
                              active ? "page" : undefined
                            }
                            onClick={() => setIsOpen(false)}
                            className={`
                              group relative isolate flex
                              min-h-24 flex-col justify-between
                              gap-4 overflow-hidden
                              rounded-xl border p-3
                              transition-all duration-300
                              focus-visible:outline-2
                              focus-visible:outline-chart-2
                              active:scale-[0.97]
                              ${
                                active
                                  ? "border-chart-2/35 bg-chart-2/10"
                                  : "border-border bg-card hover:border-chart-2/40 hover:bg-chart-2/5"
                              }
                            `}
                          >
                            {/* Hover Glow */}
                            <div
                              className="
                                pointer-events-none
                                absolute -right-5 -top-5
                                -z-10 size-20 rounded-full
                                bg-chart-2/15 blur-2xl
                                opacity-0 transition-opacity
                                duration-500
                                group-hover:opacity-100
                              "
                            />

                            <div className="flex items-center justify-between">
                              <Icon
                                size={23}
                                strokeWidth={1.7}
                                className="
                                  text-chart-3
                                  dark:text-chart-1
                                  transition-transform
                                  duration-300
                                  group-hover:scale-110
                                  group-hover:-translate-y-0.5
                                "
                              />

                              <ArrowUpRight
                                size={14}
                                className="
                                  text-muted-foreground/50
                                  transition-all duration-300
                                  group-hover:-translate-y-0.5
                                  group-hover:translate-x-0.5
                                  group-hover:text-chart-2
                                "
                              />
                            </div>

                            <div className="flex items-center justify-between gap-1">
                              <span
                                className={`
                                  text-xs font-medium
                                  sm:text-sm
                                  ${
                                    active
                                      ? "text-chart-3 dark:text-chart-1"
                                      : "text-foreground"
                                  }
                                `}
                              >
                                {item.label}
                              </span>

                              {active && (
                                <span
                                  className="
                                    size-1.5 shrink-0
                                    rounded-full bg-chart-2
                                    shadow-sm shadow-chart-2/50
                                  "
                                />
                              )}
                            </div>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Panel Footer */}
                  <div
                    className="
                      mt-3 flex items-center
                      justify-between border-t
                      border-border px-1 pt-3
                    "
                  >
                    <p
                      className="
                        text-[10px] font-medium
                        tracking-[0.15em]
                        text-muted-foreground
                      "
                    >
                      DESIGN. BUILD. SCALE.
                    </p>

                    <span className="relative flex size-2">
                      <span
                        className="
                          absolute inline-flex size-full
                          animate-ping rounded-full
                          bg-chart-2 opacity-50
                          motion-reduce:animate-none
                        "
                      />
                      <span className="relative size-2 rounded-full bg-chart-2" />
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </nav>
  );
}
