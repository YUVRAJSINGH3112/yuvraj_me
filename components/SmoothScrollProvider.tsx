"use client";

import { MotionConfig, cancelFrame, frame } from "framer-motion";
import Lenis from "lenis";
import { ReactLenis, type LenisRef } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { scrollConfig } from "@/lib/scroll-config";
import { WheelScrollController } from "@/lib/wheel-scroll-controller";

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const pathname = usePathname();
  const reduceMotion = usePrefersReducedMotion();
  const wheel = useMemo(() => new WheelScrollController(), []);

  useEffect(() => {
    if (reduceMotion) return;

    // Advance scrolling before Motion's animations and the particle canvas render.
    const update = ({ timestamp }: { timestamp: number }) => {
      const lenis = lenisRef.current?.lenis ?? Lenis.get(document.documentElement);
      const timeline = document.timeline?.currentTime;
      if (lenis) wheel.advance(lenis, typeof timeline === "number" ? timeline : timestamp, performance.now());
    };
    frame.update(update, true);
    return () => {
      cancelFrame(update);
      wheel.cancel();
    };
  }, [reduceMotion, wheel]);

  useEffect(() => {
    wheel.cancel();
    lenisRef.current?.lenis?.reset();
  }, [pathname, wheel]);

  useEffect(() => {
    const stopInertia = () => {
      wheel.cancel();
      lenisRef.current?.lenis?.reset();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        lenisRef.current?.lenis?.isScrolling === "smooth" &&
        ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Tab", "Enter"].includes(event.key)
      ) {
        // Let the browser handle scrolling and focus after cancelling wheel inertia.
        stopInertia();
      }
    };
    const onVisibilityChange = () => {
      if (document.hidden) stopInertia();
    };
    const onPointerDown = () => {
      if (lenisRef.current?.lenis?.isScrolling === "smooth") stopInertia();
    };

    window.addEventListener("keydown", onKeyDown, { capture: true });
    window.addEventListener("pointerdown", onPointerDown, { capture: true });
    window.addEventListener("popstate", stopInertia);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown, { capture: true });
      window.removeEventListener("pointerdown", onPointerDown, { capture: true });
      window.removeEventListener("popstate", stopInertia);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [wheel]);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: scrollConfig.lerp,
        wheelMultiplier: scrollConfig.wheelMultiplier,
        virtualScroll: data => {
          const lenis = lenisRef.current?.lenis ?? Lenis.get(document.documentElement);
          return lenis ? wheel.limitInput(data, lenis) : true;
        },
        smoothWheel: !reduceMotion,
        syncTouch: false,
        smoothKeyboard: false,
        anchors: !reduceMotion,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
      }}
    >
      <MotionConfig reducedMotion={reduceMotion ? "always" : "user"}>
        {children}
      </MotionConfig>
    </ReactLenis>
  );
}
