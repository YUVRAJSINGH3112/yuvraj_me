"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei/core/PerformanceMonitor";
import { cancelFrame, frame } from "framer-motion";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Color, MathUtils, SRGBColorSpace, Vector2, type BufferGeometry, type ShaderMaterial } from "three";
import { createAttributes, createRobot, loadPortrait, type PointCloud } from "./particle-data";
import { fragmentShader, vertexShader } from "./particle-shaders";
import { flowAt, measureFlow, type FlowLayout, type ParticlePage } from "./particle-flow";

type Props = {
  page: ParticlePage;
  active: boolean;
  onReady: (ready: boolean) => void;
  onFailure: (error?: unknown) => void;
};

function useParticleLayout(page: ParticlePage) {
  const state = useRef({
    layout: null as FlowLayout | null,
    pointer: null as { x: number; y: number } | null,
  });

  useLayoutEffect(() => {
    const current = state.current;
    let disposed = false;
    const measure = () => {
      const main = document.querySelector<HTMLElement>(`[data-particle-page="${page}"]`);
      if (!main) {
        // Next can commit the shared layout before the new route's children.
        if (!disposed) frame.read(measure);
        return;
      }
      current.layout = measureFlow(main, page);
      observer.observe(main);
      main.querySelectorAll("section, [data-particle-anchor], [data-about-profile], [data-particle-card]")
        .forEach(element => observer.observe(element));
    };
    const refresh = () => { if (!disposed) frame.read(measure); };
    const observer = new ResizeObserver(refresh);
    measure();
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
      current.layout?.legs.forEach(({ card }) => card.style.removeProperty("--particle-light"));
      current.layout = null;
      cancelFrame(measure);
      observer.disconnect();
      window.removeEventListener("resize", refresh);
      window.removeEventListener("pointermove", pointerMove);
      document.removeEventListener("pointerleave", pointerLeave);
      window.removeEventListener("blur", pointerLeave);
    };
  }, [page]);

  return state;
}

function ParticleScene({ page, active, onReady, onFailure, robot, portrait }: Props & { robot: PointCloud; portrait: PointCloud }) {
  const layout = useParticleLayout(page);
  const geometry = useRef<BufferGeometry>(null);
  const light = useRef<HTMLElement | null>(null);
  const dirty = useRef(true);
  const gl = useThree(state => state.gl);
  const advance = useThree(state => state.advance);
  const elapsed = useRef(0);
  const material = useRef<ShaderMaterial>(null);
  const readyFrame = useRef(false);
  const { parameters, scatter, flow } = useMemo(() => createAttributes(robot, portrait), [robot, portrait]);
  const uniforms = useMemo(() => ({
    uProgress: { value: 0 },
    uExit: { value: 0 },
    uScroll: { value: 0 },
    uRebase: { value: 0 },
    uDrift: { value: 0 },
    uHeight: { value: 0 },
    uSides: { value: null },
    uAmbientCount: { value: 0 },
    uRoute: { value: 0 },
    uTravel: { value: 0 },
    uRibbon: { value: 0 },
    uPrimary: { value: [] },
    uSecondary: { value: [] },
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

  const size = useThree(state => state.size);
  const dpr = useThree(state => state.viewport.dpr);
  useEffect(() => {
    dirty.current = true;
  }, [size, dpr]);

  useEffect(() => {
    if (!active) return;
    let lastLayout: FlowLayout | null = null;
    let lastScroll = -1;
    // Motion runs this after Lenis. Outside the introductory animation all
    // motion is scroll driven, so stationary frames need no WebGL redraw.
    const render = ({ delta }: { delta: number }) => {
      const metrics = layout.current.layout;
      if (!metrics) return;
      const y = Math.min(window.scrollY, metrics.finish);
      if (!dirty.current && metrics === lastLayout && y === lastScroll &&
          (!metrics.home || y >= metrics.release)) return;
      lastLayout = metrics;
      lastScroll = y;
      dirty.current = false;
      elapsed.current += Math.min(delta / 1000, 0.05);
      advance(elapsed.current, false);
    };
    frame.render(render, true);
    return () => cancelFrame(render);
  }, [active, advance, layout]);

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
      dirty.current = true;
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

  useFrame(({ camera, size }, delta) => {
    const uniforms = material.current?.uniforms;
    const { layout: metrics, pointer } = layout.current;
    if (!uniforms || !metrics || !geometry.current) return;
    const { hero, portrait, start, end, release, dispersed, sides, width, height, ambientCount } = metrics;
    const dt = MathUtils.clamp(delta, 0, 0.05);
    const scroll = window.scrollY;
    const { state, detach, leg, index, progress: travel, pulse, pulseCard } = flowAt(metrics, scroll);
    const approach = state === "CARD_APPROACH" || (state === "CARD_ABSORB" && index === 0);
    const routing = scroll >= metrics.approachStart;
    const safe = leg.gap >= 10;
    const finished = scroll >= metrics.finish;
    const streamCount = width < 768 ? 88 : 144;
    const count = !routing ? (detach < 1 ? robot.tones.length : ambientCount)
      : !safe || finished ? 0 : approach && metrics.home ? Math.max(ambientCount, streamCount) : streamCount;
    geometry.current.setDrawRange(0, count);

    // The original orthographic projection maps one drawing unit to one CSS
    // pixel, independent of device pixel ratio and the document's full height.
    camera.position.set(size.width / 2, -size.height / 2, 1000);
    const canvas = gl.domElement;
    if (canvas.dataset.phase !== state) canvas.setAttribute("data-phase", state);
    const lit = safe && pulse > 0 ? pulseCard : null;
    if (light.current && light.current !== lit) light.current.style.removeProperty("--particle-light");
    light.current = lit;
    if (lit) lit.style.setProperty("--particle-light", `${(pulse * 82).toFixed(1)}%`);

    // Preserve the original damped robot-to-portrait morph. Seek immediately
    // when restoring a page or crossing the end of the portrait hold.
    const target = metrics.home ? MathUtils.clamp((scroll - start) / (end - start), 0, 1) : 1;
    const previous = uniforms.uProgress.value;
    const damped = MathUtils.damp(previous, target, 7, dt);
    const next = previous + MathUtils.clamp(damped - previous, -1.5 * dt, 1.5 * dt);
    const progress = !readyFrame.current || scroll >= release || Math.abs(target - next) < 0.0001
      ? target : MathUtils.lerp(next, target, MathUtils.smoothstep(scroll, end, release));
    const yaw = pointer && hero ? MathUtils.clamp((pointer.x - hero.x) / hero.width, -1, 1) * 0.43 : 0;
    const pitch = pointer && hero ? MathUtils.clamp((pointer.y - hero.y + scroll) / hero.height, -1, 1) * 0.28 : 0;

    // Three.js owns these mutable shader uniforms; Fiber updates them in its render loop.
    // eslint-disable-next-line react-hooks/immutability
    uniforms.uLook.value.x = MathUtils.damp(uniforms.uLook.value.x, yaw, 5.5, dt);
    uniforms.uLook.value.y = MathUtils.damp(uniforms.uLook.value.y, pitch, 5.5, dt);
    uniforms.uTime.value += dt;
    uniforms.uProgress.value = progress;
    uniforms.uExit.value = detach;
    uniforms.uDpr.value = gl.getPixelRatio();
    uniforms.uScroll.value = scroll;
    uniforms.uRebase.value = Math.max(0, scroll - release);
    uniforms.uDrift.value = Math.max(0, Math.min(scroll, metrics.approachStart) - dispersed);
    uniforms.uHeight.value = height;
    uniforms.uSides.value = sides;
    uniforms.uAmbientCount.value = ambientCount;
    uniforms.uRoute.value = !routing ? 0 : approach && metrics.home ? 1 : 2;
    uniforms.uTravel.value = travel;
    uniforms.uRibbon.value = Math.min(4.2, leg.gap * 0.21);
    uniforms.uPrimary.value = leg.primary;
    uniforms.uSecondary.value = leg.secondary;
    if (hero && portrait) {
      uniforms.uHeroCenter.value.set(hero.x, scroll - hero.y);
      uniforms.uPortraitCenter.value.set(portrait.x, scroll - portrait.y);
      uniforms.uHeroScale.value = hero.scale;
      uniforms.uPortraitScale.value = portrait.scale;
      const densityScale = robot.tones.length < 10000 ? 1.18 : 1;
      uniforms.uDensity.value = MathUtils.clamp(MathUtils.lerp(hero.scale, portrait.scale, progress) / 105, 0.6, 1.15) * densityScale;
      uniforms.uSpread.value = width < 500 ? 0.66 : 0.94;
    }

    if (!readyFrame.current) {
      readyFrame.current = true;
      onReady(true);
    }
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry ref={geometry}>
        <bufferAttribute attach="attributes-aFlow" args={[flow, 4]} />
        <bufferAttribute attach="attributes-position" args={[robot.positions, 3]} />
        <bufferAttribute attach="attributes-aTarget" args={[portrait.positions, 3]} />
        <bufferAttribute attach="attributes-aParameters" args={[parameters, 4]} />
        <bufferAttribute attach="attributes-aScatter" args={[scatter, 3]} />
      </bufferGeometry>
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} transparent depthWrite={false} toneMapped={false} />
    </points>
  );
}

export default function ParticleCanvas({ page, active, onReady, onFailure }: Props) {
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
      <ParticleScene page={page} active={active} robot={clouds.robot} portrait={clouds.portrait} onReady={onReady} onFailure={onFailure} />
    </Canvas>
  );
}
