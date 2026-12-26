"use client";

import Navbar from "@/components/pages/Navbar";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import Link from "next/link";

import {
  Award,
  BadgeCheck,
  CalendarDays,
  ExternalLink,
  Hash,
  ShieldCheck,
} from "lucide-react";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { useRef } from "react";
import type { MouseEvent } from "react";

import certificates from "@/data/certificate";

type Certificate = (typeof certificates)[number];

// Certificate SVG Illustration
function CertificateVisual({
  certificate,
}: {
  certificate: Certificate;
}) {
  return (
    <div
      aria-hidden="true"
      className="
        relative flex w-full items-center
        justify-center py-5
      "
    >
      {/* Ambient Blue Glow */}
      <div
        className="
          absolute size-36 rounded-full
          bg-chart-2/15 blur-3xl
          transition-all duration-500
          group-hover:scale-150
          group-hover:bg-chart-2/25
        "
      />

      <svg
        viewBox="0 0 320 200"
        fill="none"
        className="relative w-full max-w-[320px]"
      >
        {/* Background Certificate */}
        <g
          className="
            origin-center transition-transform
            duration-500
            group-hover:translate-x-3
            group-hover:rotate-6
          "
          style={{ transformBox: "fill-box" }}
        >
          <rect
            x="49"
            y="24"
            width="230"
            height="150"
            rx="6"
            transform="rotate(6 164 99)"
            fill="var(--chart-2)"
            fillOpacity=".08"
            stroke="var(--chart-2)"
            strokeOpacity=".35"
          />
        </g>

        {/* Main Certificate */}
        <g
          className="
            origin-center transition-transform
            duration-500
            group-hover:-translate-y-1
            group-hover:-rotate-2
          "
          style={{ transformBox: "fill-box" }}
        >
          <rect
            x="36"
            y="20"
            width="248"
            height="160"
            rx="5"
            fill="var(--background)"
            stroke="var(--chart-2)"
            strokeOpacity=".6"
          />

          {/* Inner Border */}
          <rect
            x="43"
            y="27"
            width="234"
            height="146"
            rx="2"
            stroke="var(--chart-2)"
            strokeOpacity=".25"
          />

          {/* Decorative Corners */}
          <path
            d="
              M49 46 V33 H62
              M258 33 H271 V46
              M49 154 V167 H62
              M258 167 H271 V154
            "
            stroke="var(--chart-2)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Issuer */}
          <text
            x="160"
            y="43"
            textAnchor="middle"
            fontSize="8"
            fontWeight="600"
            letterSpacing="1.5"
            fill="var(--chart-2)"
          >
            {certificate.issuer.toUpperCase()}
          </text>

          {/* Certificate Heading */}
          <text
            x="160"
            y="60"
            textAnchor="middle"
            fontSize="7"
            letterSpacing="2"
            fill="var(--muted-foreground)"
          >
            CERTIFICATE OF COMPLETION
          </text>

          <text
            x="160"
            y="76"
            textAnchor="middle"
            fontSize="6.5"
            fill="var(--muted-foreground)"
          >
            This recognizes
          </text>

          {/* Name */}
          <text
            x="160"
            y="96"
            textAnchor="middle"
            fontSize="17"
            fontWeight="600"
            fontFamily="Georgia, serif"
            fill="var(--foreground)"
          >
            Yuvraj Singh
          </text>

          {/* Divider */}
          <path
            d="M100 103 H220"
            stroke="var(--chart-2)"
            strokeOpacity=".4"
          />

          {/* Dynamic Certificate Title */}
          <foreignObject
            x="55"
            y="108"
            width="210"
            height="32"
          >
            <div
              className="
                flex h-full items-center justify-center
                text-center text-[9px] font-semibold
                leading-tight text-chart-3
                dark:text-chart-1
              "
            >
              {certificate.title}
            </div>
          </foreignObject>

          {/* Decorative Signature Lines */}
          <path
            d="M62 151 H106 M214 151 H258"
            stroke="var(--muted-foreground)"
            strokeOpacity=".45"
          />

          <text
            x="84"
            y="160"
            textAnchor="middle"
            fontSize="6"
            fill="var(--muted-foreground)"
          >
            {certificate.date}
          </text>

          <text
            x="236"
            y="160"
            textAnchor="middle"
            fontSize="6"
            fill="var(--muted-foreground)"
          >
            {certificate.issuer}
          </text>

          {/* Verification Seal */}
          <g
            className="
              origin-center transition-transform
              duration-500
              group-hover:scale-110
              group-hover:rotate-12
            "
            style={{ transformBox: "fill-box" }}
          >
            {/* Ribbon */}
            <path
              d="
                M150 154 L147 176
                L160 169 L173 176
                L170 154
              "
              fill="var(--chart-4)"
            />

            {/* Outer Seal */}
            <circle
              cx="160"
              cy="151"
              r="17"
              fill="var(--background)"
              stroke="var(--chart-2)"
              strokeWidth="1.5"
            />

            {/* Inner Seal */}
            <circle
              cx="160"
              cy="151"
              r="13"
              fill="var(--chart-2)"
              fillOpacity=".12"
              stroke="var(--chart-2)"
              strokeOpacity=".4"
              strokeDasharray="2 2"
            />

            {/* Checkmark */}
            <path
              d="M153 151 L158 156 L168 145"
              stroke="var(--chart-2)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Individual Certificate Card
function CertificateCard({
  certificate,
  index,
}: {
  certificate: Certificate;
  index: number;
}) {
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

    // Mouse-following spotlight
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    // 3D tilt
    const rotateX = (0.5 - y / rect.height) * 16;
    const rotateY = (x / rect.width - 0.5) * 16;

    visual.style.transform = `
      perspective(800px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.03)
    `;
  };

  const handleMouseLeave = () => {
    if (visualRef.current) {
      visualRef.current.style.transform = `
        perspective(800px)
        rotateX(0deg)
        rotateY(0deg)
        scale(1)
      `;
    }
  };

  return (
    <motion.div
      data-seo-reveal
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 20 }
      }
      animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: reduceMotion ? 0 : 0.4,
        delay: reduceMotion ? 0 : (index % 2) * 0.1,
      }}
      className="h-full min-w-0"
    >
      <Card
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="
          group relative isolate flex h-full
          flex-col gap-0 overflow-hidden
          rounded-xl border-border bg-card p-0
          transition-all duration-300
          hover:-translate-y-1
          hover:border-chart-2/50
          hover:shadow-xl
          hover:shadow-chart-3/10
          motion-reduce:transform-none
        "
      >
        {/* Mouse Spotlight */}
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
                300px circle at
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

        {/* Certificate Preview */}
        <div
          className="
            relative overflow-hidden
            border-b border-chart-2/10
            bg-linear-to-br
            from-chart-1/15
            via-chart-2/5
            to-transparent
            dark:from-chart-5/20
            dark:via-chart-4/5
          "
        >
          {/* Background Grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(
                  to right,
                  color-mix(
                    in oklch,
                    var(--chart-2) 12%,
                    transparent
                  ) 1px,
                  transparent 1px
                ),
                linear-gradient(
                  to bottom,
                  color-mix(
                    in oklch,
                    var(--chart-2) 12%,
                    transparent
                  ) 1px,
                  transparent 1px
                )
              `,
              backgroundSize: "24px 24px",
            }}
          />

          <div
            ref={visualRef}
            className="
              relative px-4
              transition-transform duration-300
              ease-out
              motion-reduce:transition-none
            "
          >
            <CertificateVisual
              certificate={certificate}
            />
          </div>

          {/* Preview Label */}
          <div
            className="
              absolute left-3 top-3
              flex items-center gap-1.5
              rounded-md border border-chart-2/15
              bg-background/80 px-2 py-1
              text-[10px] font-medium
              text-chart-3 backdrop-blur-sm
              dark:text-chart-1
            "
          >
            <BadgeCheck size={12} />
            Credential preview
          </div>
        </div>

        {/* Certificate Information */}
        <CardContent className="flex flex-1 flex-col p-4 sm:p-5">

          {/* Title and Issuer */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <CardTitle role="heading" aria-level={2}
                className="
                  text-lg font-bold tracking-tight
                  transition-colors duration-300
                  group-hover:text-chart-3
                  dark:group-hover:text-chart-1
                  sm:text-xl
                "
              >
                {certificate.title}
              </CardTitle>

              <CardDescription
                className="
                  mt-2 flex items-center gap-1.5
                  text-sm
                "
              >
                <BadgeCheck
                  size={15}
                  className="shrink-0 text-chart-2"
                />

                {certificate.issuer}
              </CardDescription>
            </div>

            <div
              className="
                grid size-9 shrink-0 place-items-center
                rounded-lg border border-chart-2/15
                bg-chart-2/5
                text-chart-3 dark:text-chart-1
                transition-all duration-300
                group-hover:rotate-6
                group-hover:bg-chart-2/15
              "
            >
              <Award size={18} />
            </div>
          </div>

          {/* Metadata */}
          <div
            className="
              mt-5 grid grid-cols-2 gap-3
              rounded-lg border border-border
              bg-secondary/30 p-3
            "
          >
            {/* Issued Date */}
            <div className="min-w-0">
              <div
                className="
                  flex items-center gap-1.5
                  text-[10px] font-semibold
                  uppercase tracking-wider
                  text-muted-foreground
                "
              >
                <CalendarDays
                  size={13}
                  className="shrink-0 text-chart-2"
                />
                Issued
              </div>

              <p className="mt-1.5 text-xs font-medium sm:text-sm">
                {certificate.date}
              </p>
            </div>

            {/* Credential ID */}
            <div className="min-w-0">
              <div
                className="
                  flex items-center gap-1.5
                  text-[10px] font-semibold
                  uppercase tracking-wider
                  text-muted-foreground
                "
              >
                <Hash
                  size={13}
                  className="shrink-0 text-chart-2"
                />
                Credential ID
              </div>

              <p
                className="
                  mt-1.5 break-all
                  font-mono text-xs font-medium
                "
              >
                {certificate.credId}
              </p>
            </div>
          </div>

          {/* Credential Button */}
          <div className="mt-auto pt-5">
            <Button
              asChild={certificate.credentialLink.startsWith("https://")}
              disabled={!certificate.credentialLink.startsWith("https://")}
              variant="outline"
              className="
                group/button h-10 w-full
                justify-between rounded-lg
                border-chart-2/20
                bg-chart-2/5
                text-chart-4
                transition-all duration-300
                hover:border-chart-2/50
                hover:bg-chart-2/10
                hover:text-chart-3
                dark:text-chart-1
                dark:hover:text-chart-1
              "
            >
              {certificate.credentialLink.startsWith("https://") ? <Link
                href={certificate.credentialLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Show Credential

                <ExternalLink
                  size={15}
                  className="
                    transition-transform duration-300
                    group-hover/button:translate-x-0.5
                    group-hover/button:-translate-y-0.5
                  "
                />
              </Link> : <>Show Credential <ExternalLink size={15} /></>}
            </Button>
          </div>

        </CardContent>
      </Card>
    </motion.div>
  );
}

// Main Certificates Page
export default function CertificatesPage() {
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
        <div className="mb-8">

          <p
            className="
              text-xs font-semibold uppercase
              tracking-[0.2em] text-muted-foreground
            "
          >
            Verified learning
          </p>

          <h1
            className="
              mt-3 flex items-center gap-3
              text-2xl font-extrabold tracking-tight
              sm:text-3xl
            "
          >
            <Award
              className="
                size-7 shrink-0
                text-chart-3 dark:text-chart-1
              "
            />

            Licenses & Certifications
          </h1>

          {/* Gradient Underline */}
          <div
            className="
              mt-3 h-0.5 w-16 rounded-full
              bg-linear-to-r
              from-chart-4 via-chart-2 to-chart-1
            "
          />

          <p
            className="
              mt-4 max-w-2xl text-sm
              leading-6 text-muted-foreground
              sm:text-base
            "
          >
            A curated record of certifications that back
            up hands-on skills with verified proof.
          </p>

          {/* Certificate Count */}
          <div
            className="
              mt-5 flex w-fit items-center gap-2
              rounded-lg border border-chart-2/20
              bg-chart-2/5 px-3 py-2
              text-xs font-medium
              text-chart-4 dark:text-chart-1
            "
          >
            <ShieldCheck size={16} />

            {certificates.length} verified entries
          </div>
        </div>

        {/* All Certificates */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {certificates.map((certificate, index) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              index={index}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
