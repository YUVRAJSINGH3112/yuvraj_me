"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Component, useCallback, useEffect, useState, type ReactNode } from "react";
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
  const page = usePathname();
  const enabled = page === "/" || page === "/certificates";
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(false);
  const [mounted, setMounted] = useState(false);
  const reduce = usePrefersReducedMotion();

  const onFailure = useCallback((error?: unknown) => {
    if (error) console.warn("Particle experience fallback:", error);
    setReady(false);
    setFailed(true);
  }, []);

  useEffect(() => {
    const update = () => {
      setActive(!document.hidden);
      if (!document.hidden) setMounted(true);
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const showCanvas = mounted && enabled && !reduce && !failed;

  return (
    <ParticleReadyContext.Provider value={showCanvas && ready}>
      {children}
      {enabled && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          data-particle-experience data-particle-state={reduce ? "reduced-motion" : failed ? "fallback" : ready ? "ready" : "loading"}>
          {showCanvas && (
            <CanvasBoundary onFailure={onFailure}>
              <ParticleCanvas page={page} active={active} onReady={setReady} onFailure={onFailure} />
            </CanvasBoundary>
          )}
        </div>
      )}
    </ParticleReadyContext.Provider>
  );
}
