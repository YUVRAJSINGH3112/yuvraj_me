export type PointCloud = {
  positions: Float32Array;
  tones: Float32Array;
  heads: Float32Array;
};

export const PROFILE_IMAGE = "/images/avatar.png";

function randomGenerator(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

type Sample = [x: number, y: number, z: number, tone: number, head: number];

// A sculpted cross-section of the helmet, from the chin to the crown.
const helmet = [
  [0.08, 0.17, 0.25], [0.19, 0.36, 0.43], [0.41, 0.52, 0.53],
  [0.65, 0.62, 0.58], [0.95, 0.65, 0.60], [1.19, 0.61, 0.55],
  [1.39, 0.47, 0.43], [1.54, 0.25, 0.25], [1.59, 0.015, 0.015],
];

function helmetRadius(y: number) {
  const index = helmet.findIndex(([height]) => height >= y);
  const a = helmet[Math.max(0, index - 1)];
  const b = helmet[Math.max(1, index)];
  const t = (y - a[0]) / (b[0] - a[0]);
  return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

export function createRobot(count: number): PointCloud {
  const random = randomGenerator(71421);
  const positions = new Float32Array(count * 3);
  const tones = new Float32Array(count);
  const heads = new Float32Array(count);
  const angle = () => random() * Math.PI * 2;
  const between = (a: number, b: number) => a + (b - a) * random();
  const ellipsoid = (cx: number, cy: number, cz: number, rx: number, ry: number, rz: number) => {
    const y = between(-1, 1);
    const theta = angle();
    const r = Math.sqrt(1 - y * y);
    return [cx + rx * r * Math.sin(theta), cy + ry * y, cz + rz * r * Math.cos(theta)];
  };

  function sampleHelmet(): Sample {
    for (;;) {
      const y = between(0.08, 1.59);
      const [rx, rz] = helmetRadius(y);
      if (random() > rx / 0.65) continue;
      const theta = angle();
      const x = rx * Math.sin(theta);
      const front = Math.cos(theta);
      const z = rz * front;
      const eyeLine = 0.86 + 0.15 * (Math.abs(x) - 0.28);
      const eyeSlot = front > 0.55 && Math.abs(x) > 0.075 && Math.abs(x) < 0.53 && Math.abs(y - eyeLine) < 0.085;
      const mouthSlot = front > 0.7 && Math.abs(x) < 0.25 && Math.abs(y - 0.39) < 0.024;
      const cheekSeam = front > 0.3 && y < 0.74 && y > 0.25 && Math.abs(Math.abs(x) - (0.20 + y * 0.40)) < 0.018;
      const crownSeam = y > 1.03 && Math.abs(Math.abs(x) - 0.24) < 0.014;
      if (eyeSlot || mouthSlot || cheekSeam || crownSeam) continue;
      const light = Math.max(0, front) * 0.37 + (y - 0.08) * 0.13;
      const edge = Math.abs(Math.sin(theta)) > 0.88 ? 0.2 : 0;
      return [x, y, z, 0.13 + light + edge + random() * 0.17, 1];
    }
  }

  function sample(index: number): Sample {
    const part = index / count;
    const side = random() < 0.5 ? -1 : 1;
    if (part < 0.43) return sampleHelmet();
    if (part < 0.49) {
      // Recessed, tapered optical sensors follow the curved faceplate.
      const x = side * between(0.10, 0.51);
      const edge = Math.sin(((Math.abs(x) - 0.10) / 0.41) * Math.PI);
      const y = 0.86 + 0.15 * (Math.abs(x) - 0.28) + between(-0.049, 0.049) * edge;
      const [rx, rz] = helmetRadius(y);
      const z = rz * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2)) - 0.035;
      return [x, y, z, 0.86 + random() * 0.14, 1];
    }
    if (part < 0.55) {
      // Circular temple actuators and luminous concentric rims.
      const theta = angle();
      const r = random() < 0.7 ? between(0.18, 0.22) : between(0.02, 0.18);
      return [side * between(0.61, 0.73), 0.77 + r * Math.sin(theta), 0.04 + r * Math.cos(theta), r > 0.18 ? 0.82 : 0.32, 1];
    }
    if (part < 0.60) {
      // Articulated neck with horizontal machined rings.
      const theta = angle();
      const y = between(-0.48, 0.16);
      const ring = Math.sin(y * 64) > 0.5;
      const r = ring ? 0.29 : 0.24;
      return [r * Math.sin(theta), y, r * Math.cos(theta), ring ? 0.59 : 0.26, Math.max(0, y) * 2];
    }
    if (part < 0.72) {
      const [x, y, z] = ellipsoid(side * 0.82, -0.70, 0, 0.50, 0.37, 0.42);
      return [x, y, z, 0.25 + Math.max(0, z) * 0.8 + random() * 0.16, 0];
    }
    if (part < 0.94) {
      const y = between(-1.33, -0.38);
      const theta = angle();
      const t = (y + 1.33) / 0.95;
      const rx = 0.73 + 0.39 * Math.sin(t * Math.PI * 0.84);
      const rz = 0.28 + 0.26 * Math.sin(t * Math.PI);
      const x = rx * Math.sin(theta);
      const z = rz * Math.cos(theta);
      const seam = Math.abs(Math.abs(x) - (0.18 + 0.48 * (1 - t))) < 0.035;
      return [x, y, z, seam ? 0.13 : 0.23 + Math.max(0, z) * 0.55 + random() * 0.18, 0];
    }
    // The circular chest actuator sits on the front of the torso.
    const theta = angle();
    const r = random() < 0.75 ? between(0.16, 0.19) : Math.sqrt(random()) * 0.13;
    return [r * Math.cos(theta), -0.81 + r * Math.sin(theta), 0.56 + between(0, 0.025), r > 0.15 ? 0.94 : 0.67, 0];
  }

  // Shuffle the sampled regions so every device gets the same shape distribution.
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  for (let i = 0; i < count; i++) {
    const [x, y, z, tone, head] = sample(order[i]);
    positions.set([x, y - 0.12, z], i * 3);
    tones[i] = Math.min(1, tone);
    heads[i] = head;
  }
  return { positions, tones, heads };
}

// Silhouette traced from the existing avatar, in normalized image coordinates.
// This excludes the room, chair, screens and other background objects.
const silhouette = [
  [0.00, 1], [0.01, 0.94], [0.15, 0.86], [0.17, 0.76], [0.24, 0.69],
  [0.32, 0.66], [0.27, 0.57], [0.24, 0.51], [0.24, 0.43], [0.20, 0.39],
  [0.16, 0.36], [0.19, 0.31], [0.23, 0.25], [0.18, 0.22], [0.27, 0.18],
  [0.31, 0.13], [0.26, 0.12], [0.34, 0.105], [0.34, 0.065], [0.41, 0.018],
  [0.39, 0.09], [0.48, 0.025], [0.59, 0.047], [0.67, 0.022], [0.65, 0.085],
  [0.75, 0.115], [0.78, 0.086], [0.75, 0.15], [0.81, 0.19], [0.84, 0.23],
  [0.81, 0.29], [0.79, 0.35], [0.82, 0.40], [0.76, 0.41], [0.76, 0.49],
  [0.74, 0.56], [0.69, 0.65], [0.76, 0.69], [0.82, 0.76], [0.85, 0.84],
  [0.98, 0.91], [1, 1],
];

function insideSilhouette(x: number, y: number) {
  let inside = false;
  for (let i = 0, j = silhouette.length - 1; i < silhouette.length; j = i++) {
    const [ax, ay] = silhouette[i];
    const [bx, by] = silhouette[j];
    if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside;
  }
  return inside;
}

export async function loadPortrait(count: number): Promise<PointCloud> {
  const image = new Image();
  image.src = PROFILE_IMAGE;
  await image.decode();

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Portrait image sampling is unavailable");
  context.drawImage(image, 0, 0, 512, 512);
  const { data } = context.getImageData(0, 0, 512, 512);
  const luma = new Float32Array(512 * 512);
  for (let i = 0; i < luma.length; i++) {
    luma[i] = (data[i * 4] * 0.2126 + data[i * 4 + 1] * 0.7152 + data[i * 4 + 2] * 0.0722) / 255;
  }

  const random = randomGenerator(8243);
  const positions = new Float32Array(count * 3);
  const tones = new Float32Array(count);
  const heads = new Float32Array(count);
  let i = 0;
  while (i < count) {
    const x = random();
    const y = random();
    if (!insideSilhouette(x, y)) continue;
    const px = Math.min(510, Math.max(1, Math.floor(x * 512)));
    const py = Math.min(510, Math.max(1, Math.floor(y * 512)));
    const index = py * 512 + px;
    const brightness = luma[index];
    const edge = Math.abs(luma[index + 1] - luma[index - 1]) + Math.abs(luma[index + 512] - luma[index - 512]);
    if (random() > Math.min(1, 0.48 + 0.42 * brightness + edge * 0.8)) continue;

    // An elliptical face volume, tapered neck and luminance relief give the
    // single-view illustration depth while keeping the glasses and eyes aligned.
    const oval = 1 - ((x - 0.5) / 0.35) ** 2 - ((y - 0.45) / 0.43) ** 2;
    const faceDepth = Math.sqrt(Math.max(0, oval)) * 0.52;
    const nose = 0.16 * Math.exp(-(((x - 0.5) / 0.065) ** 2 + ((y - 0.54) / 0.10) ** 2));
    const depth = faceDepth + nose + (brightness - 0.5) * 0.14 + (random() - 0.5) * 0.035;
    positions.set([(x - 0.5) * 2.85, (0.5 - y) * 2.85, depth], i * 3);
    tones[i] = Math.min(1, Math.max(0, (brightness - 0.07) / 0.88));
    i++;
  }
  canvas.width = canvas.height = 0;
  return { positions, tones, heads };
}

export function createAttributes(robot: PointCloud, portrait: PointCloud) {
  const count = robot.tones.length;
  const random = randomGenerator(9713);
  const parameters = new Float32Array(count * 4);
  const scatter = new Float32Array(count * 3);
  const flow = new Float32Array(count * 4);
  const drift = randomGenerator(6170);
  for (let i = 0; i < count; i++) {
    const x = robot.positions[i * 3];
    const y = robot.positions[i * 3 + 1];
    const z = robot.positions[i * 3 + 2];
    flow.set([drift(), drift(), drift(), drift()], i * 4);
    parameters.set([robot.tones[i], portrait.tones[i], robot.heads[i], random()], i * 4);
    // Outward radial velocity plus seeded, three-dimensional turbulence.
    scatter.set([x * 0.55 + (random() - 0.5) * 0.95, y * 0.46 + (random() - 0.5) * 1.24, z * 0.8 + (random() - 0.5) * 1.5], i * 3);
  }
  return { parameters, scatter, flow };
}
