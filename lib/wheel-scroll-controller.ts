import type Lenis from "lenis";
import type { VirtualScrollData } from "lenis";
import { scrollConfig } from "./scroll-config";

// Lenis 1.3 converts its lerp to an exponential damping rate per second.
const dampingRate = scrollConfig.lerp * 60;
const maxPendingDistance = scrollConfig.maxWheelVelocity / dampingRate;
const lenisCompletionThreshold = 0.05;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export class WheelScrollController {
  private wheelEvents: WheelEvent[] = [];
  private active = false;
  private previousTime: number | null = null;
  private previousWallTime: number | null = null;
  private lastActualScroll: number | null = null;
  private direction = 0;
  private speed = 0;

  cancel() {
    this.active = false;
    this.wheelEvents.length = 0;
    this.lastActualScroll = null;
    this.direction = 0;
    this.speed = 0;
  }

  private reconcileNativeScroll(lenis: Lenis) {
    if (this.active && this.lastActualScroll !== null && lenis.actualScroll !== this.lastActualScroll) {
      // A scrollbar drag, restored position, or other native scroll has taken control.
      lenis.reset();
      this.cancel();
    }
  }

  limitInput(data: VirtualScrollData, lenis: Lenis) {
    const { event, deltaY } = data;
    if ((event.type === "touchstart" || event.ctrlKey) && lenis.isScrolling === "smooth") {
      lenis.reset();
      this.cancel();
    }
    // Other controls may already own the wheel event; don't start a second scroll.
    if (event instanceof WheelEvent && event.defaultPrevented) return false;
    if (!(event instanceof WheelEvent) || event.ctrlKey ||
        !deltaY || !lenis.options.smoothWheel || lenis.prefersReducedMotion || lenis.isStopped || lenis.isLocked) {
      return true;
    }

    this.reconcileNativeScroll(lenis);
    const pending = lenis.targetScroll - lenis.animatedScroll;
    // Discard the old direction's queued distance as soon as the gesture reverses.
    const remaining = pending * deltaY < 0 ? 0 : pending;
    const bounded = clamp(remaining + deltaY, -maxPendingDistance, maxPendingDistance);
    const limitedDelta = bounded - pending;

    // Preserve the event's orientation for Lenis's nested scroll detection. A tiny
    // nonzero delta at saturation lets Lenis consume the wheel event normally.
    data.deltaY = limitedDelta || Math.sign(deltaY) * Number.EPSILON;
    data.deltaX *= Math.abs(data.deltaY / deltaY);
    this.wheelEvents.push(event);
    return true;
  }

  advance(lenis: Lenis, timestamp: number, wallTime: number) {
    // The document timeline is synchronized with display frames, while wall time
    // also accounts for scheduling jitter. A delayed callback must not buy extra
    // scroll distance in either clock.
    const frameDelta = timestamp - (this.previousTime ?? timestamp);
    const wallDelta = wallTime - (this.previousWallTime ?? wallTime);
    const dt = clamp(Math.min(frameDelta, wallDelta) / 1000, 0, scrollConfig.maxFrameDelta);
    this.previousTime = timestamp;
    this.advanceFrame(lenis, wallTime, dt);
    // Measure from after the previous scroll write to before the next one. This
    // keeps the wall-clock budget conservative when the callback itself takes time.
    this.previousWallTime = performance.now();
  }

  private advanceFrame(lenis: Lenis, wallTime: number, dt: number) {
    // The virtualScroll hook runs before Lenis decides whether to consume an event.
    // Only wheel events actually handled by Lenis activate the frame limiter.
    this.reconcileNativeScroll(lenis);
    if (this.wheelEvents.some(event => event.defaultPrevented || !event.cancelable) && lenis.isScrolling === "smooth") {
      this.active = true;
    }
    this.wheelEvents.length = 0;

    if (!lenis.time) {
      lenis.raf(wallTime);
      return;
    }

    const distance = lenis.targetScroll - lenis.animatedScroll;
    if (!this.active || lenis.isScrolling !== "smooth" || !distance) {
      this.cancel();
      lenis.raf(lenis.time + dt * 1000);
      return;
    }

    const direction = Math.sign(distance);
    const remaining = Math.abs(distance);
    if (direction !== this.direction) this.speed = 0;
    this.direction = direction;
    this.speed = Math.min(
      scrollConfig.maxWheelVelocity,
      dampingRate * remaining,
      this.speed + scrollConfig.wheelAcceleration * dt,
    );

    // Cap real viewport displacement as well as Lenis's floating-point animation.
    // Allow for both CSS-pixel and device-pixel quantization of scroll positions.
    const maxDistance = scrollConfig.maxWheelVelocity * dt;
    const dpr = window.devicePixelRatio || 1;
    const pixelBudget = Math.min(Math.floor(maxDistance), Math.floor(maxDistance * dpr) / dpr);
    const actual = lenis.actualScroll;
    const viewportLimit = actual + direction * pixelBudget;
    const viewportAdvance = Math.max(0, direction * (viewportLimit - lenis.animatedScroll));
    let allowedAdvance = Math.min(this.speed * dt, viewportAdvance);

    // Lenis snaps to the target within a small epsilon. Avoid a snap past the
    // viewport budget, even when the animated position is already very close.
    if (direction * (lenis.targetScroll - viewportLimit) > 0) {
      allowedAdvance = Math.min(allowedAdvance, Math.max(0, remaining - lenisCompletionThreshold - 0.0001));
    }

    // Invert Lenis's exponential lerp to advance by at most the permitted distance.
    // Discard unused time instead of accumulating it for a later catch-up frame.
    const permittedTime = allowedAdvance >= remaining
      ? dt
      : -Math.log1p(-allowedAdvance / remaining) / dampingRate;
    const frameTime = Math.min(dt, permittedTime);
    if (frameTime > 0) lenis.raf(lenis.time + frameTime * 1000);
    this.lastActualScroll = lenis.actualScroll;

    if (lenis.isScrolling !== "smooth") this.cancel();
  }
}
