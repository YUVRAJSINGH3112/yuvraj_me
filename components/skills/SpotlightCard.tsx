"use client";

import type {
  ReactNode,
  PointerEvent,
} from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export default function SpotlightCard({
  children,
  className = "",
}: SpotlightCardProps) {
  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>
  ) {
    const rect =
      event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    event.currentTarget.style.setProperty(
      "--mouse-x",
      `${x}px`
    );

    event.currentTarget.style.setProperty(
      "--mouse-y",
      `${y}px`
    );
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`
        group/spotlight relative isolate
        overflow-hidden rounded-xl
        border border-border bg-card/50
        transition-all duration-300
        hover:border-chart-2/50
        hover:shadow-lg
        hover:shadow-chart-3/10
        ${className}
      `}
    >
      {/* Mouse-following spotlight */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          -z-10 opacity-0
          transition-opacity duration-300
          group-hover/spotlight:opacity-100
        "
        style={{
          background: `
            radial-gradient(
              180px circle at
              var(--mouse-x, 50%)
              var(--mouse-y, 50%),
              color-mix(
                in oklch,
                var(--chart-2) 18%,
                transparent
              ),
              transparent 100%
            )
          `,
        }}
      />

      {children}
    </div>
  );
}