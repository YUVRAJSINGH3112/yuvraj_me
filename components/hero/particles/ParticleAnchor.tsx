"use client";

import { createContext, useContext, useEffect, useRef } from "react";
import Image from "next/image";
import { createRobot, PROFILE_IMAGE } from "./particle-data";

export const ParticleReadyContext = createContext(false);

function RobotFallback() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const robot = createRobot(5000);
    const order = Array.from(robot.tones.keys()).sort((a, b) => robot.positions[a * 3 + 2] - robot.positions[b * 3 + 2]);
    let previousPalette = "";
    const draw = () => {
      const style = getComputedStyle(document.documentElement);
      const palette = [5, 4, 3, 2, 1].map(index => style.getPropertyValue(`--chart-${index}`).trim());
      const paletteKey = palette.join(",");
      // Lenis also updates the root class while scrolling. Redraw only for color changes.
      if (paletteKey === previousPalette) return;
      previousPalette = paletteKey;
      context.clearRect(0, 0, canvas.width, canvas.height);
      for (const i of order) {
        const x = robot.positions[i * 3];
        const y = robot.positions[i * 3 + 1];
        const z = robot.positions[i * 3 + 2];
        context.fillStyle = palette[Math.min(4, Math.floor(robot.tones[i] * 5))];
        context.globalAlpha = z > 0 ? 0.86 : 0.26;
        context.beginPath();
        context.arc(240 + x * 146, 240 - y * 146, 0.8 + robot.tones[i] * 0.8, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    };
    draw();
    const observer = new MutationObserver(draw);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });
    return () => observer.disconnect();
  }, []);

  return <canvas ref={ref} width={480} height={480} className="size-full object-contain" />;
}

export function HeroParticleAnchor() {
  const ready = useContext(ParticleReadyContext);
  return (
    <div
      data-particle-anchor="hero"
      aria-hidden="true"
      className="pointer-events-none relative h-85 w-full md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[48%]"
    >
      {!ready && <RobotFallback />}
    </div>
  );
}

export function PortraitParticleAnchor() {
  const ready = useContext(ParticleReadyContext);
  return (
    <div data-particle-anchor="portrait" className="relative grid aspect-square w-full max-w-[21.25rem] place-items-center">
      {!ready && (
        <Image src={PROFILE_IMAGE} alt="Illustrated portrait of Yuvraj Singh" width={1024} height={1024} sizes="(max-width: 380px) calc(100vw - 2rem), 340px" className="size-full rounded-full object-contain" />
      )}
    </div>
  );
}
