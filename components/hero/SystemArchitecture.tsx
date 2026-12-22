"use client";

import {
  useEffect,
  useRef,
  type RefObject,
} from "react";

import {
  useScroll,
  useSpring,
  useTransform,
  useAnimationFrame,
  useReducedMotion,
} from "framer-motion";

import {
  architectureNodes,
  architectureConnections,
} from "./architecture-data";

import { cn } from "@/lib/utils";

type SystemArchitectureProps = {
  heroRef: RefObject<HTMLElement | null>;
};

export default function SystemArchitecture({
  heroRef,
}: SystemArchitectureProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);

  const activeNode = useRef<number>(-1);

  const dimensions = useRef({
    width: 0,
    height: 0,
  });

  const pointer = useRef({
    x: 0,
    y: 0,
    hover: 0,
  });

  const animation = useRef({
    rotateX: 0,
    rotateY: 0,
    scatter: 0,
  });

  const nodeScales = useRef(
    architectureNodes.map(() => 1)
  );

  const prefersReducedMotion = useReducedMotion();

  // Scroll-based scattering
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const scrollScatter = useTransform(
    scrollYProgress,
    [0, 0.65, 1],
    [0, 0.12, 0.16]
  );

  const smoothScrollScatter = useSpring(scrollScatter, {
    stiffness: 100,
    damping: 25,
    mass: 0.5,
  });

  // Track architecture dimensions
  useEffect(() => {
    const scene = sceneRef.current;

    if (!scene) return;

    const updateDimensions = () => {
      dimensions.current = {
        width: scene.clientWidth,
        height: scene.clientHeight,
      };
    };

    updateDimensions();

    const observer = new ResizeObserver(updateDimensions);

    observer.observe(scene);

    return () => observer.disconnect();
  }, []);

  // Track mouse movement across the hero
  useEffect(() => {
    const hero = heroRef.current;
    const scene = sceneRef.current;

    if (!hero || !scene) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const rect = scene.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      // Avoid scattering while interacting with mobile text.
      const insideScene =
        x >= 0 && x <= 1 && y >= 0 && y <= 1;

      if (!insideScene) {
        pointer.current = { x: 0, y: 0, hover: 0 };
        return;
      }

      pointer.current = {
        x: (x - 0.5) * 48,
        y: (0.5 - y) * 42,
        hover: 1,
      };
    };

    const handlePointerLeave = () => {
      pointer.current = {
        x: 0,
        y: 0,
        hover: 0,
      };

      activeNode.current = -1;
    };

    hero.addEventListener(
      "pointermove",
      handlePointerMove
    );

    hero.addEventListener(
      "pointerleave",
      handlePointerLeave
    );

    return () => {
      hero.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      hero.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );
    };
  }, [heroRef]);

  // Main animation loop
  useAnimationFrame((_, delta) => {
    const { width, height } = dimensions.current;

    if (!width || !height) return;

    const isDesktop = window.matchMedia(
      "(min-width: 768px)"
    ).matches;

    const current = animation.current;
    const mouse = pointer.current;

    // Frame-rate independent interpolation
    const ease = 1 - Math.exp(-delta / 140);

    const targetHover = prefersReducedMotion
      ? 0
      : mouse.hover;

    current.scatter +=
      (targetHover - current.scatter) * ease;

    current.rotateX +=
      ((prefersReducedMotion ? 0 : mouse.y) -
        current.rotateX) *
      ease;

    current.rotateY +=
      ((prefersReducedMotion ? 0 : mouse.x) -
        current.rotateY) *
      ease;

    const hoverScatter = current.scatter;

    const scroll = prefersReducedMotion
      ? 0
      : smoothScrollScatter.get();

    // Responsive center position
    const centerX = width * (isDesktop ? 0.74 : 0.5);
    const centerY = height * 0.5;

    // Responsive model scaling
    const responsiveScale = isDesktop
      ? Math.min(1.05, width / 780, height / 380)
      : Math.min(0.95, width / 390, height / 360);

    // Update SVG dimensions
    svgRef.current?.setAttribute(
      "viewBox",
      `0 0 ${width} ${height}`
    );

    const positions = architectureNodes.map(
      (node, index) => {
        const isActive = activeNode.current === index;

        // Mobile par excessive scattering avoid karna
        const scatterMultiplier = isDesktop ? 1 : 0.45;

        let x =
          centerX +
          (
            node.x * (1 + scroll) +
            node.scatterX *
              hoverScatter *
              scatterMultiplier
          ) *
            responsiveScale;

        let y =
          centerY +
          (
            node.y * (1 + scroll) +
            node.scatterY *
              hoverScatter *
              scatterMultiplier
          ) *
            responsiveScale;

        // Different parallax movement for every node
        x +=
          current.rotateY *
          (node.y / 100) *
          0.25;

        y +=
          current.rotateX *
          (node.x / 100) *
          0.25;

        const targetScale =
          1 +
          (node.hoverScale - 1) * hoverScatter +
          (isActive && !prefersReducedMotion ? 0.1 : 0);

        nodeScales.current[index] +=
          (targetScale - nodeScales.current[index]) *
          ease;

        const size =
          node.size *
          responsiveScale *
          nodeScales.current[index];

        // Prevent blocks from moving outside the hero
        const padding = 12;

        x = Math.max(
          size / 2 + padding,
          Math.min(width - size / 2 - padding, x)
        );

        y = Math.max(
          size / 2 + padding,
          Math.min(height - size / 2 - padding, y)
        );

        const element = nodeRefs.current[index];

        if (element) {
          element.style.width = `${size}px`;
          element.style.height = `${size}px`;

          element.style.transform = `
            translate3d(
              ${x - size / 2}px,
              ${y - size / 2}px,
              0
            )
            perspective(500px)
            rotateX(${current.rotateX}deg)
            rotateY(${current.rotateY}deg)
          `;

          element.style.zIndex = isActive
            ? "5"
            : node.id === "core"
              ? "3"
              : "2";

          element.style.opacity = "1";
        }

        return { x, y };
      }
    );

    // Update all 28 dotted connections
    architectureConnections.forEach(
      (connection, index) => {
        const line = lineRefs.current[index];

        if (!line) return;

        const from = positions[connection.from];
        const to = positions[connection.to];

        const highlighted =
          connection.from === activeNode.current ||
          connection.to === activeNode.current;

        const connectedToCore =
          connection.from === 0 ||
          connection.to === 0;

        line.setAttribute("x1", String(from.x));
        line.setAttribute("y1", String(from.y));
        line.setAttribute("x2", String(to.x));
        line.setAttribute("y2", String(to.y));

        const opacity =
          hoverScatter *
          (
            highlighted
              ? 0.95
              : connectedToCore
                ? 0.75
                : 0.4
          );

        line.setAttribute("opacity", String(opacity));

        line.setAttribute(
          "stroke-width",
          highlighted ? "1.8" : "1.2"
        );

        // Animated data flow
        line.setAttribute(
          "stroke-dashoffset",
          prefersReducedMotion
            ? "0"
            : String(-(_ / 65) % 40)
        );
      }
    );
  });

  return (
    <div
      ref={sceneRef}
      aria-hidden="true"
      className={cn(
        "relative isolate h-85 w-full",
        "md:absolute md:inset-0 md:h-full",
        "pointer-events-none"
      )}
    >
      {/* Ambient blue glow */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0",
          "bg-[radial-gradient(ellipse_at_50%_50%,var(--chart-3),transparent_65%)]",
          "opacity-[0.045] dark:opacity-[0.08]",
          "md:bg-[radial-gradient(ellipse_at_74%_50%,var(--chart-3),transparent_48%)]"
        )}
      />

      {/* Dotted connections */}
      <svg
        ref={svgRef}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        {architectureConnections.map(
          ({ from, to }, index) => (
            <line
              key={`${from}-${to}`}
              ref={(element) => {
                lineRefs.current[index] = element;
              }}
              stroke="var(--chart-2)"
              strokeWidth={1.2}
              strokeDasharray="2 6"
              strokeLinecap="round"
              opacity={0}
            />
          )
        )}
      </svg>

      {/* 3D architecture blocks */}
      {architectureNodes.map((node, index) => {
        const Icon = node.icon;
        const isCore = node.id === "core";

        return (
          <div
            key={node.id}
            ref={(element) => {
              nodeRefs.current[index] = element;
            }}
            onPointerEnter={() => {
              activeNode.current = index;
            }}
            onPointerLeave={() => {
              activeNode.current = -1;
            }}
            className={cn(
              "group/node absolute left-0 top-0",
              "pointer-events-auto cursor-default",
              "flex flex-col items-center justify-center",
              "gap-1.5 rounded-xl border p-1",
              "opacity-0 will-change-transform",
              "transform-3d",
              "transition-[background-color,border-color,box-shadow] duration-300",

              // Existing theme colors
              "border-chart-2/30",
              "bg-linear-to-br from-chart-1/20 to-card",
              "dark:from-chart-4/30 dark:to-card",
              "text-chart-5 dark:text-chart-1",

              // 3D depth
              "shadow-[4px_5px_0_0_var(--card),5px_6px_0_0_color-mix(in_oklch,var(--chart-2)_25%,transparent)]",

              // Hover effects
              "hover:border-chart-2/80",
              "hover:from-chart-2/30",
              "hover:shadow-[4px_5px_0_0_var(--card),0_0_25px_color-mix(in_oklch,var(--chart-2)_30%,transparent)]",

              isCore &&
                "border-chart-2/60 from-chart-2/30 dark:from-chart-3/40"
            )}
          >
            <Icon
              strokeWidth={1.6}
              className={cn(
                "shrink-0 transition-colors duration-300",
                "group-hover/node:text-chart-3",
                "dark:group-hover/node:text-chart-1",
                isCore ? "size-7" : "size-5"
              )}
            />

            <span
              className={cn(
                "max-w-full text-center",
                "text-[9px] font-medium leading-tight",
                isCore && "text-[11px]"
              )}
            >
              {node.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}