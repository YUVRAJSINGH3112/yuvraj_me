import { MathUtils, Vector2, Vector4 } from "three";

export type ParticlePage = "/" | "/certificates";
export type ParticleState = "ROBOT" | "PORTRAIT" | "DISPERSING" | "AMBIENT_SIDES"
  | "CARD_APPROACH" | "CARD_ABSORB" | "CARD_TRANSFER";

type Point = [x: number, y: number];
export const PATH_SAMPLES = 48;
const { clamp, smoothstep } = MathUtils;

// All paths use CSS pixels in document space, positive Y down. Only measure
// on layout changes. The vertex shader projects them into the moving viewport.
function bounds(element: Element) {
  const { left, top, right, bottom, width, height } = element.getBoundingClientRect();
  return { left, right, top: top + window.scrollY, bottom: bottom + window.scrollY, width, height };
}

function anchor(element: Element) {
  const box = bounds(element);
  return {
    x: box.left + box.width / 2, y: box.top + box.height / 2,
    scale: Math.min(box.width / 3.05, box.height / 3.16),
    width: box.width, height: box.height,
  };
}

// Resample by distance so that long segments get more of the scroll range.
// Round turns locally, without spline overshoot into the faces of the cards.
function path(...vertices: Point[]) {
  const points = vertices.map(([x, y]) => new Vector2(x, y));
  const distances = [0];
  for (let i = 1; i < points.length; i++) {
    distances.push(distances[i - 1] + points[i].distanceTo(points[i - 1]));
  }
  const length = distances[distances.length - 1];
  const sample = (distance: number) => {
    const i = distances.findIndex((d, i) => i > 0 && d >= distance);
    if (i < 0) return points[points.length - 1].clone();
    const t = (distance - distances[i - 1]) / Math.max(0.01, distances[i] - distances[i - 1]);
    return points[i - 1].clone().lerp(points[i], t);
  };
  return Array.from({ length: PATH_SAMPLES }, (_, i) => {
    const d = length * i / (PATH_SAMPLES - 1);
    const r = Math.min(9, d, length - d);
    return sample(d).multiplyScalar(0.5).addScaledVector(sample(d - r), 0.25).addScaledVector(sample(d + r), 0.25);
  });
}

type Box = ReturnType<typeof bounds>;
function approach(card: Box, right: number, side: number) {
  const { left, top, height, width } = card;
  const y = top + height * 0.28;
  const primary = path([left - side, top - 42], [left - side * 0.85, top + 12],
    [left - side * 0.5, y - 20], [left - 5, y], [left + 3, y + 4]);
  // With two columns the right-hand path must go above the entire first row.
  const secondary = right > card.right + 8
    ? path([right + side, top - 50], [right + side * 0.5, top - 14], [right, top - 12],
      [card.right - width * 0.17, top - 12], [card.right - width * 0.23, top + 3])
    : path([right + side, top - 38], [right + side * 0.8, top + 34],
      [right + 5, y + 30], [right - 3, y + 36]);
  return { primary, secondary, gap: Math.min(side * 2, 20) };
}

function transfer(a: Box, b: Box, side: number) {
  let gap: number;
  let primary: Vector2[];
  if (Math.abs(a.top - b.top) < 2) {
    gap = b.left - a.right;
    const x = (a.right + b.left) / 2;
    const y1 = a.top + a.height * 0.24, y2 = b.top + b.height * 0.68;
    primary = path([a.right - 3, y1], [x, y1 + 18], [x, y2 - 18], [b.left + 3, y2]);
  } else if (b.top - a.bottom < 48) {
    gap = b.top - a.bottom;
    const y = (a.bottom + b.top) / 2;
    const direction = a.left > b.left ? -1 : 1;
    const x1 = a.left + a.width * (direction < 0 ? 0.63 : 0.22);
    const x2 = b.left + b.width * (direction < 0 ? 0.37 : 0.78);
    primary = path([x1, a.bottom - 3], [x1 + direction * 18, y],
      [x2 - direction * 18, y], [x2, b.top + 3]);
  } else {
    // Bypass the View All action and My Journey heading in the left margin.
    gap = Math.min(side * 2, 22);
    const x = b.left - side, y = b.top + b.height * 0.32;
    primary = path([a.left + a.width * 0.32, a.bottom - 3], [a.left + a.width * 0.26, a.bottom + 12],
      [b.left, a.bottom + 12], [x, a.bottom + 22], [x, y - 26], [b.left + 3, y]);
  }
  return { primary, secondary: primary, gap };
}

export function measureFlow(main: HTMLElement, page: ParticlePage) {
  const home = page === "/";
  const height = window.innerHeight;
  const width = document.documentElement.clientWidth;
  const cards = Array.from(main.querySelectorAll<HTMLElement>("[data-particle-card]"));
  if (!cards.length) return null;
  // The full-height grid cells don't move with the 4px hover lift of a card.
  const boxes = cards.map(el => bounds(el.parentElement!));
  const left = Math.min(...boxes.map(box => box.left));
  const right = Math.max(...boxes.map(box => box.right));
  const margin = Math.min(left, width - right);
  const side = Math.min(margin * 0.5, 86);
  const pad = margin < 40 ? 3 : 32;
  const sides = new Vector4(pad, left - pad, right + pad, width - pad);
  const ambientCount = margin < 11 ? 0 : Math.round(clamp((margin - pad * 2) * height / 940, 14, 470));
  const hero = home ? anchor(main.querySelector('[data-particle-anchor="hero"]')!) : null;
  const portrait = home ? anchor(main.querySelector('[data-particle-anchor="portrait"]')!) : null;
  const start = hero ? Math.max(0, hero.y - hero.height / 2 - height * 0.14) : 0;
  const end = portrait ? Math.max(start + 160, portrait.y - height * 0.52) : 0;
  const release = end + Math.min(76, height * 0.085);
  const dispersed = release + Math.min(490, height * 0.48);
  const approachStart = home ? Math.max(dispersed, boxes[0].top - height * 0.91) : 0;

  // Share the scroll distance of a row in DOM reading order. Reserve some
  // distance for the last row even when the viewport is taller than a card.
  const maxScroll = document.documentElement.scrollHeight - height;
  const spacing = clamp((maxScroll - approachStart) / (cards.length + 1), 0, 135);
  let previous = approachStart;
  const legs = boxes.map((box, index) => {
    const row = boxes.filter(other => Math.abs(other.top - box.top) < 2);
    const fraction = (row.indexOf(box) + 0.5) / row.length;
    const ideal = box.top + box.height * fraction - height * 0.52;
    const latest = maxScroll - (cards.length - 1 - index + 0.65) * spacing;
    const arrival = clamp(ideal, previous + spacing, latest);
    const route = index ? transfer(boxes[index - 1], box, side) : approach(box, right, side);
    const leg = { ...route, start: previous, end: arrival, card: cards[index] };
    previous = arrival;
    return leg;
  });
  return { home, hero, portrait, start, end, release, dispersed, sides, height, width, ambientCount,
    approachStart, legs, finish: previous + Math.min(80, spacing * 0.6) };
}

export type FlowLayout = NonNullable<ReturnType<typeof measureFlow>>;

export function flowAt(layout: FlowLayout, scroll: number) {
  const { legs, home, end, release, dispersed, approachStart } = layout;
  const detach = home ? clamp((scroll - release) / (dispersed - release), 0, 1) : 1;
  const index = legs.findIndex(leg => scroll < leg.end);
  const leg = legs[index < 0 ? legs.length - 1 : index];
  const progress = clamp((scroll - leg.start) / Math.max(1, leg.end - leg.start), 0, 1);
  let state: ParticleState;
  if (scroll < end) state = "ROBOT";
  else if (scroll < release && home) state = "PORTRAIT";
  else if (detach < 1) state = "DISPERSING";
  else if (scroll < approachStart) state = "AMBIENT_SIDES";
  else if (progress >= 0.72) state = "CARD_ABSORB";
  else state = index === 0 ? "CARD_APPROACH" : "CARD_TRANSFER";

  const pulseCard = progress < 0.2 ? legs[index - 1]?.card : leg.card;
  const pulse = progress < 0.2 ? 1 - smoothstep(progress, 0, 0.2)
    : smoothstep(progress, 0.72, 0.98) * (1 - smoothstep(scroll, leg.end, layout.finish));
  return { state, detach, progress, leg, index, pulseCard, pulse };
}
