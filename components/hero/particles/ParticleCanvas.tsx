"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei/core/PerformanceMonitor";
import { cancelFrame, frame } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Color, MathUtils, SRGBColorSpace, Vector2, type ShaderMaterial } from "three";
import { createAttributes, createRobot, loadPortrait, type PointCloud } from "./particle-data";
import { fragmentShader, vertexShader } from "./particle-shaders";

type Props = {
  stage: RefObject<HTMLDivElement | null>;
  active: boolean;
  onReady: (ready: boolean) => void;
  onFailure: (error?: unknown) => void;
};

type Anchor = { x: number; y: number; scale: number; width: number; height: number };

function readAnchor(rect: DOMRect, stage: DOMRect): Anchor {
  return {
    // Project each DOM anchor into the shared orthographic canvas, including an
    // off-center portrait in the responsive About layout.
    x: rect.left - stage.left + rect.width / 2 - stage.width / 2,
    y: stage.height / 2 - (rect.top - stage.top + rect.height / 2),
    scale: Math.min(rect.width / 3.05, rect.height / 3.16),
    width: rect.width,
    height: rect.height,
  };
}

function useParticleLayout(stage: Props["stage"]) {
  const state = useRef({
    hero: { x: 0, y: 0, scale: 0, width: 1, height: 1 } as Anchor,
    portrait: { x: 0, y: 0, scale: 0, width: 1, height: 1 } as Anchor,
    scrollStart: 0,
    scrollEnd: 160,
    pointer: null as { x: number; y: number } | null,
    pageLeft: 0,
    pageTop: 0,
    stageWidth: 0,
    stageHeight: 0,
  });

  useEffect(() => {
    const root = stage.current;
    const hero = root?.querySelector<HTMLElement>('[data-particle-anchor="hero"]');
    const portrait = root?.querySelector<HTMLElement>('[data-particle-anchor="portrait"]');
    if (!root || !hero || !portrait) return;

    const current = state.current;
    const measure = () => {
      const bounds = root.getBoundingClientRect();
      const heroBounds = hero.getBoundingClientRect();
      const portraitBounds = portrait.getBoundingClientRect();
      const scrollY = window.scrollY;
      current.hero = readAnchor(heroBounds, bounds);
      current.portrait = readAnchor(portraitBounds, bounds);
      current.pageLeft = bounds.left + window.scrollX;
      current.pageTop = bounds.top + scrollY;
      current.stageWidth = bounds.width;
      current.stageHeight = bounds.height;
      current.scrollStart = Math.max(0, heroBounds.top + scrollY - window.innerHeight * 0.14);
      current.scrollEnd = Math.max(
        current.scrollStart + 160,
        portraitBounds.top + scrollY + portraitBounds.height / 2 - window.innerHeight * 0.52,
      );
    };
    measure();

    let disposed = false;
    const refresh = () => {
      if (!disposed) frame.read(measure);
    };
    const observer = new ResizeObserver(refresh);
    observer.observe(root);
    observer.observe(hero);
    observer.observe(portrait);
    // The portrait can shift vertically when its profile column reflows, even
    // when the About section's viewport-sized wrapper stays the same height.
    if (portrait.parentElement) observer.observe(portrait.parentElement);
    const about = portrait.closest("section");
    if (about) observer.observe(about);
    window.addEventListener("resize", refresh);
    document.fonts.ready.then(refresh);

    const pointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "touch") current.pointer = { x: event.clientX, y: event.clientY };
    };
    const pointerLeave = () => { current.pointer = null; };
    window.addEventListener("pointermove", pointerMove, { passive: true });
    document.addEventListener("pointerleave", pointerLeave);
    window.addEventListener("blur", pointerLeave);

    return () => {
      disposed = true;
      cancelFrame(measure);
      observer.disconnect();
      window.removeEventListener("resize", refresh);
      window.removeEventListener("pointermove", pointerMove);
      document.removeEventListener("pointerleave", pointerLeave);
      window.removeEventListener("blur", pointerLeave);
    };
  }, [stage]);

  return state;
}

function ParticleScene({ stage, active, onReady, onFailure, robot, portrait }: Props & { robot: PointCloud; portrait: PointCloud }) {
  const layout = useParticleLayout(stage);
  const gl = useThree(state => state.gl);
  const advance = useThree(state => state.advance);
  const elapsed = useRef(0);
  const material = useRef<ShaderMaterial>(null);
  const readyFrame = useRef(false);
  const { parameters, scatter } = useMemo(() => createAttributes(robot, portrait), [robot, portrait]);
  const uniforms = useMemo(() => ({
    uProgress: { value: 0 },
    uTime: { value: 0 },
    uDpr: { value: 1 },
    uDensity: { value: 1 },
    uSpread: { value: 1 },
    uHeroScale: { value: 0 },
    uPortraitScale: { value: 0 },
    uHeroCenter: { value: new Vector2() },
    uPortraitCenter: { value: new Vector2() },
    uLook: { value: new Vector2() },
    uDark: { value: 0 },
    uChart1: { value: new Color() },
    uChart2: { value: new Color() },
    uChart3: { value: new Color() },
    uChart4: { value: new Color() },
    uChart5: { value: new Color() },
  }), []);

  useEffect(() => {
    if (!active) return;

    // Fiber still owns rendering and useFrame callbacks. Advance this canvas once
    // from Motion's render phase, after Lenis has updated the native scroll position.
    const render = ({ delta }: { delta: number }) => {
      elapsed.current += Math.min(delta / 1000, 0.05);
      advance(elapsed.current, false);
    };
    frame.render(render, true);
    return () => cancelFrame(render);
  }, [active, advance]);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) {
      onFailure(new Error("Theme color sampling is unavailable"));
      return;
    }
    let previousTheme = "";
    const sync = () => {
      const live = material.current?.uniforms;
      if (!live) return;
      const root = document.documentElement;
      const style = getComputedStyle(root);
      const palette = [1, 2, 3, 4, 5].map(index => style.getPropertyValue(`--chart-${index}`).trim());
      const dark = root.classList.contains("dark");
      const theme = `${dark}:${palette.join(",")}`;
      if (theme === previousTheme) return;
      previousTheme = theme;
      const colors = [live.uChart1, live.uChart2, live.uChart3, live.uChart4, live.uChart5];
      colors.forEach((uniform, index) => {
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = palette[index];
        context.fillRect(0, 0, 1, 1);
        const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
        uniform.value.setRGB(r / 255, g / 255, b / 255, SRGBColorSpace);
      });
      live.uDark.value = Number(dark);
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });
    return () => observer.disconnect();
  }, [onFailure]);

  useEffect(() => {
    const handleLost = (event: Event) => {
      event.preventDefault();
      onFailure(new Error("WebGL context was lost"));
    };
    gl.domElement.addEventListener("webglcontextlost", handleLost);
    return () => {
      gl.domElement.removeEventListener("webglcontextlost", handleLost);
      readyFrame.current = false;
      onReady(false);
    };
  }, [gl, onFailure, onReady]);

  useFrame((_, delta) => {
    const uniforms = material.current?.uniforms;
    if (!uniforms) return;
    const { hero, portrait, scrollStart, scrollEnd, pointer, stageWidth, stageHeight, pageLeft, pageTop } = layout.current;
    if (!hero.scale || !portrait.scale) return;

    const dt = MathUtils.clamp(delta, 0, 0.05);
    const scrollY = window.scrollY;
    // Lenis writes to the native viewport. Sampling it also handles native touch,
    // keyboard, restored scroll positions and fragment navigation without another listener.
    const targetProgress = MathUtils.clamp((scrollY - scrollStart) / (scrollEnd - scrollStart), 0, 1);
    const previousProgress = uniforms.uProgress.value;
    const dampedProgress = MathUtils.damp(previousProgress, targetProgress, 7, dt);
    // Cap timeline travel even for a jump spanning the full stage. Small deltas
    // still ease exponentially, and reverse scrolling follows the same path.
    const maxStep = 1.5 * dt;
    const nextProgress = previousProgress + MathUtils.clamp(dampedProgress - previousProgress, -maxStep, maxStep);
    const progress = !readyFrame.current || Math.abs(targetProgress - nextProgress) < 0.0001
      ? targetProgress
      : nextProgress;
    const heroX = pageLeft - window.scrollX + stageWidth / 2 + hero.x;
    const heroY = pageTop - scrollY + stageHeight / 2 - hero.y;
    const yaw = pointer ? MathUtils.clamp((pointer.x - heroX) / Math.max(hero.width, 1), -1, 1) * 0.43 : 0;
    const pitch = pointer ? MathUtils.clamp((pointer.y - heroY) / Math.max(hero.height, 1), -1, 1) * 0.28 : 0;

    // Three.js owns these mutable shader uniforms; Fiber updates them in its render loop.
    // eslint-disable-next-line react-hooks/immutability
    uniforms.uLook.value.x = MathUtils.damp(uniforms.uLook.value.x, yaw, 5.5, dt);
    uniforms.uLook.value.y = MathUtils.damp(uniforms.uLook.value.y, pitch, 5.5, dt);
    uniforms.uTime.value += dt;
    uniforms.uProgress.value = progress;
    uniforms.uDpr.value = gl.getPixelRatio();
    uniforms.uHeroCenter.value.set(hero.x, hero.y);
    uniforms.uPortraitCenter.value.set(portrait.x, portrait.y);
    uniforms.uHeroScale.value = hero.scale;
    uniforms.uPortraitScale.value = portrait.scale;
    const densityScale = robot.tones.length < 10000 ? 1.18 : 1;
    uniforms.uDensity.value = MathUtils.clamp(MathUtils.lerp(hero.scale, portrait.scale, progress) / 105, 0.6, 1.15) * densityScale;
    uniforms.uSpread.value = stageWidth < 500 ? 0.66 : 0.94;

    if (!readyFrame.current) {
      readyFrame.current = true;
      onReady(true);
    }
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[robot.positions, 3]} />
        <bufferAttribute attach="attributes-aTarget" args={[portrait.positions, 3]} />
        <bufferAttribute attach="attributes-aParameters" args={[parameters, 4]} />
        <bufferAttribute attach="attributes-aScatter" args={[scatter, 3]} />
      </bufferGeometry>
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} transparent depthWrite={false} toneMapped={false} />
    </points>
  );
}

export default function ParticleCanvas({ stage, active, onReady, onFailure }: Props) {
  const [count] = useState(() => window.matchMedia("(max-width: 767px), (pointer: coarse)").matches ? 9000 : 18000);
  const maxDpr = count === 9000 ? 1.25 : 1.5;
  const [dpr, setDpr] = useState(maxDpr);
  const [clouds, setClouds] = useState<{ robot: PointCloud; portrait: PointCloud } | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadPortrait(count).then(portrait => {
      if (!cancelled) setClouds({ robot: createRobot(count), portrait });
    }).catch(error => {
      if (!cancelled) onFailure(error);
    });
    return () => { cancelled = true; };
  }, [count, onFailure]);

  if (!clouds) return null;

  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 1000], near: 0.1, far: 2000 }}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      dpr={[1, dpr]}
      frameloop="never"
      style={{ pointerEvents: "none" }}
    >
      {active && <PerformanceMonitor onDecline={() => setDpr(value => Math.max(1, value - 0.25))} />}
      <ParticleScene stage={stage} active={active} robot={clouds.robot} portrait={clouds.portrait} onReady={onReady} onFailure={onFailure} />
    </Canvas>
  );
}
