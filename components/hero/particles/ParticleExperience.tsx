"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { ParticleReadyContext } from "./ParticleAnchor";

const ParticleCanvas = dynamic(() => import("./ParticleCanvas"), { ssr: false });

class CanvasBoundary extends Component<{ children: ReactNode; onFailure: (error?: unknown) => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    this.props.onFailure(error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function ParticleExperience({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const reduce = usePrefersReducedMotion();

  const onFailure = useCallback((error?: unknown) => {
    if (error) console.warn("Particle experience fallback:", error);
    setReady(false);
    setFailed(true);
  }, []);

  useEffect(() => {
    if (!stage.current) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) setHasEntered(true);
      update();
    });
    observer.observe(stage.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const showCanvas = hasEntered && !reduce && !failed;

  return (
    <ParticleReadyContext.Provider value={showCanvas && ready}>
      <div ref={stage} className="relative isolate flow-root" data-particle-experience data-particle-state={reduce ? "reduced-motion" : failed ? "fallback" : ready ? "ready" : "loading"}>
        {showCanvas && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <CanvasBoundary onFailure={onFailure}>
              <ParticleCanvas stage={stage} active={active} onReady={setReady} onFailure={onFailure} />
            </CanvasBoundary>
          </div>
        )}
        <div className="relative z-10 flow-root">
          {children}
        </div>
      </div>
    </ParticleReadyContext.Provider>
  );
}
