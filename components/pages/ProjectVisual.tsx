"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

interface ProjectVisualProps {
  slug: string;
  title: string;
  scrollDriven?: boolean;
}

const waveHeights = [
  14, 32, 48, 22, 40, 58, 30, 46,
  20, 52, 34, 62, 28, 44, 18, 48,
  32, 56, 24, 42, 16, 38, 52, 26,
];

export default function ProjectVisual({
  slug,
  title,
  scrollDriven = false,
}: ProjectVisualProps) {
  const reduceMotion = useReducedMotion();
  const visualRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(visualRef);
  const active = !scrollDriven && isInView && !reduceMotion;

  const renderVisual = () => {
    switch (slug.toLowerCase()) {
      case "siteforge":
        return (
          <g>
            {/* Sidebar */}
            <rect
              x="10" y="12" width="66" height="88"
              rx="4"
              fill="currentColor"
              opacity=".05"
            />

            {[24, 37, 50, 63].map((y) => (
              <rect
                key={y}
                x="18" y={y}
                width="46" height="4"
                rx="2"
                fill="currentColor"
                opacity=".25"
              />
            ))}

            {/* Website builder */}
            <rect
              x="88" y="12"
              width="222" height="88"
              rx="5"
              fill="var(--chart-2)"
              opacity=".15"
            />

            <text
              x="100" y="30"
              fontSize="9"
              fill="currentColor"
            >
              AI WEBSITE BUILDER
            </text>

            <rect
              x="100" y="42"
              width="150" height="5"
              rx="2"
              fill="currentColor"
              opacity=".35"
            />

            <rect
              x="100" y="54"
              width="100" height="4"
              rx="2"
              fill="currentColor"
              opacity=".2"
            />

            <motion.rect
              x="100" y="72"
              width="62" height="15"
              rx="3"
              fill="var(--chart-2)"
              animate={active ? { opacity: [0.4, 0.9, 0.4] } : { opacity: 1 }}
              transition={{
                duration: active ? 2 : 0,
                repeat: active ? Infinity : 0,
              }}
            />
          </g>
        );

      case "alertx":
        return (
          <g>
            {/* Digital map roads */}
            <g
              stroke="currentColor"
              strokeWidth="1.5"
              opacity=".3"
              fill="none"
            >
              <path d="M0 25 L320 90" />
              <path d="M0 95 L320 10" />
              <path d="M50 0 L115 110" />
              <path d="M230 0 L185 110" />
              <path d="M0 60 L75 45 L150 80 L320 45" />
              <path d="M285 0 L260 110" />
            </g>

            {/* Location pulse */}
            <motion.circle
              cx="160"
              cy="62"
              r="15"
              fill="none"
              stroke="var(--chart-2)"
              animate={
                active ? { r: [12, 30], opacity: [0.8, 0] } : { r: 15, opacity: 1 }
              }
              transition={{
                duration: active ? 2 : 0,
                repeat: active ? Infinity : 0,
              }}
            />

            {/* Location pin */}
            <motion.g
              animate={active ? { y: [0, -5, 0] } : { y: 0 }}
              transition={{
                duration: active ? 2.5 : 0,
                repeat: active ? Infinity : 0,
                ease: "easeInOut",
              }}
            >
              <path
                d="M160 29 C139 29 137 48 148 63
                   L160 79 L172 63
                   C183 48 181 29 160 29Z"
                fill="var(--chart-2)"
              />

              <circle
                cx="160"
                cy="45"
                r="8"
                fill="var(--chart-1)"
              />
            </motion.g>
          </g>
        );

      case "foodease": {
        const nodes = [
          { x: 35, y: 30, label: "Auth" },
          { x: 35, y: 80, label: "User" },
          { x: 160, y: 55, label: "Gateway" },
          { x: 285, y: 15, label: "Order" },
          { x: 285, y: 55, label: "Payment" },
          { x: 285, y: 95, label: "Notify" },
        ];

        return (
          <g>
            {/* Connections */}
            {nodes
              .filter((_, index) => index !== 2)
              .map((node) => (
                <motion.line
                  key={node.label}
                  x1="160"
                  y1="55"
                  x2={node.x}
                  y2={node.y}
                  stroke="var(--chart-2)"
                  strokeWidth="1.5"
                  strokeDasharray="4 5"
                  animate={active ? { strokeDashoffset: [0, -18] } : { strokeDashoffset: 0 }}
                  transition={{
                    duration: active ? 1.5 : 0,
                    repeat: active ? Infinity : 0,
                    ease: "linear",
                  }}
                />
              ))}

            {/* Microservice modules */}
            {nodes.map((node, index) => (
              <g key={node.label}>
                <rect
                  x={node.x - 30}
                  y={node.y - 12}
                  width="60"
                  height="24"
                  rx="5"
                  fill="var(--card)"
                  stroke="var(--chart-2)"
                  strokeOpacity={index === 2 ? 1 : 0.4}
                />

                <text
                  x={node.x}
                  y={node.y + 3}
                  textAnchor="middle"
                  fontSize="8"
                  fill="currentColor"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </g>
        );
      }

      case "voxera":
        return (
          <g>
            {/* Audio waveform */}
            {waveHeights.map((height, index) => (
              <motion.rect
                key={index}
                x={18 + index * 12}
                y={55 - height / 2}
                width="3.5"
                height={height}
                rx="2"
                fill="var(--chart-2)"
                style={{
                  transformOrigin: "center",
                  transformBox: "fill-box",
                }}
                animate={active ? { scaleY: [0.6, 1.3, 0.6] } : { scaleY: 1 }}
                transition={{
                  duration: active ? 0.8 + (index % 5) * 0.2 : 0,
                  delay: active ? index * 0.06 : 0,
                  repeat: active ? Infinity : 0,
                  ease: "easeInOut",
                }}
              />
            ))}
          </g>
        );

      default:
        return (
          <g>
            {/* Generic application interface */}
            <rect
              x="10" y="10"
              width="70" height="90"
              rx="4"
              fill="currentColor"
              opacity=".07"
            />

            {[25, 40, 55, 70].map((y) => (
              <rect
                key={y}
                x="20" y={y}
                width="45" height="4"
                rx="2"
                fill="currentColor"
                opacity=".25"
              />
            ))}

            <rect
              x="92" y="10"
              width="218" height="38"
              rx="5"
              fill="var(--chart-2)"
              opacity=".2"
            />

            {[92, 167, 242].map((x) => (
              <rect
                key={x}
                x={x} y="60"
                width="68" height="40"
                rx="4"
                fill="var(--chart-2)"
                opacity=".1"
                stroke="var(--chart-2)"
              />
            ))}
          </g>
        );
    }
  };

  return (
    <div
      ref={visualRef}
      aria-hidden="true"
      className="
        relative w-full overflow-hidden
        rounded-lg border border-chart-2/30
        bg-background/90
        shadow-xl shadow-chart-5/15
        text-chart-4 dark:text-chart-1
      "
    >
      {/* Window header */}
      <div
        className="
          flex items-center justify-between
          border-b border-chart-2/15
          px-3 py-2
        "
      >
        <span className="text-[10px] font-semibold">
          {title}
        </span>

        <div className="flex gap-1">
          {[0, 1, 2].map((item) => (
            <span
              key={item}
              className="size-1 rounded-full bg-chart-2/70"
            />
          ))}
        </div>
      </div>

      {/* Custom project illustration */}
      <svg
        viewBox="0 0 320 110"
        className="block w-full"
        fill="none"
      >
        {renderVisual()}
      </svg>
    </div>
  );
}
