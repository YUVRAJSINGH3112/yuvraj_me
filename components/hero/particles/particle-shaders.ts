import { PATH_SAMPLES } from "./particle-flow";

export const vertexShader = /* glsl */ `
  attribute vec3 aTarget;
  attribute vec4 aParameters;
  attribute vec3 aScatter;
  attribute vec4 aFlow;

  uniform float uProgress;
  uniform float uExit;
  uniform float uTime;
  uniform float uDpr;
  uniform float uDark;
  uniform float uDensity;
  uniform float uSpread;
  uniform float uHeroScale;
  uniform float uPortraitScale;
  uniform vec2 uHeroCenter;
  uniform vec2 uPortraitCenter;
  uniform vec2 uLook;
  uniform float uScroll;
  uniform float uRebase;
  uniform float uDrift;
  uniform float uHeight;
  uniform vec4 uSides;
  uniform float uAmbientCount;
  uniform float uRoute;
  uniform float uTravel;
  uniform float uRibbon;
  uniform vec2 uPrimary[${PATH_SAMPLES}];
  uniform vec2 uSecondary[${PATH_SAMPLES}];

  varying float vTone;
  varying float vAlpha;
  varying float vBurst;
  varying float vPortrait;

  vec3 rotateHead(vec3 point, vec2 look) {
    vec3 pivot = vec3(0.0, 0.58, 0.0);
    vec3 p = point - pivot;
    float cx = cos(look.y), sx = sin(look.y);
    float cy = cos(look.x), sy = sin(look.x);
    p = vec3(p.x, cx * p.y - sx * p.z, sx * p.y + cx * p.z);
    p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z);
    return p + pivot;
  }

  vec2 samplePath(float t) {
    float f = clamp(t, 0.0, 1.0) * ${PATH_SAMPLES - 1}.0;
    int i = min(int(f), ${PATH_SAMPLES - 2});
    if (aFlow.x < 0.5) return mix(uPrimary[i], uPrimary[i+1], f - float(i));
    return mix(uSecondary[i], uSecondary[i+1], f - float(i));
  }

  // Return a screen-space point in one of three fine, gently bending strands.
  vec2 stream(float t) {
    vec2 tangent = samplePath(t + 0.02) - samplePath(t - 0.02);
    vec2 normal = vec2(-tangent.y, tangent.x) / max(0.1, length(tangent));
    float lane = floor(aFlow.z * 3.0) - 1.0;
    float arc = sin(t * 3.141593);
    float offset = lane * 0.57 + 0.31 * sin(9.0 * t + lane) + (aFlow.y - 0.5) * 0.23;
    return samplePath(t) + normal * offset * arc * uRibbon - vec2(0.0, uScroll);
  }

  void flow() {
    float seed = aParameters.w;
    float id = float(gl_VertexID);
    float delay = 0.39 * aFlow.w;
    float t = smoothstep(delay, 0.76 + 0.24 * aFlow.w, uExit);
    float released = smoothstep(0.0, 0.92, t);
    vec2 origin = vec2(uPortraitCenter.x, -uPortraitCenter.y) + aTarget.xy * vec2(1.0, -1.0) * uPortraitScale;
    // Free each particle from page movement at its own release point.
    // Loose grains drift down in screen space and wrap beyond the viewport.
    vec2 birth = origin + vec2(0.0, uRebase);
    vec2 band = aFlow.x < 0.5 ? uSides.xy : uSides.zw;
    float spread = fract(2.0 * aFlow.x);
    float sway = sin(seed * 41.0 + uDrift * 0.0025) * 0.055;
    float x = mix(band.x, band.y, 0.06 + 0.88 * spread + sway);
    float y = birth.y + (0.26 + 1.12 * aFlow.y) * uHeight + uDrift * (0.14 + aFlow.z * 0.26);
    vec2 pos = mix(origin, birth, smoothstep(0.0, 0.23, t));
    float breeze = (aTarget.x * 0.43 + aScatter.x + sin(aFlow.z * 36.0 + t * 6.0) * 0.28);
    pos.x += breeze * uPortraitScale * sin(t * 3.141593);
    pos.x = mix(pos.x, x, smoothstep(0.07, 0.82, t));
    pos.y = mix(pos.y, y, t * t);
    pos.y = mod(pos.y + 0.06 * uHeight, 1.12 * uHeight) - 0.06 * uHeight;

    float inBand = aFlow.x < 0.5 ? 1.0 - smoothstep(band.y, band.y + 3.0, pos.x)
      : smoothstep(band.x - 3.0, band.x, pos.x);
    // The portrait slot is the only opening in the content column. Occlude
    // grains behind the profile copy and About cards on the way to the sides.
    vec2 edge = vec2(uPortraitCenter.x, -uPortraitCenter.y) + uPortraitScale * 1.53;
    float slot = 1.0 - smoothstep(0.0, 7.0, max(pos.x - edge.x, pos.y - edge.y));
    float visible = max(slot, inBand) * smoothstep(60.0, 84.0, pos.y);
    float keep = 1.0 - step(uAmbientCount, id);
    float alpha = mix(0.65 + seed * 0.35, keep * (0.42 + seed * 0.55), released);
    float tone = mix(aParameters.y, 0.27 + aFlow.z * 0.7, released);
    float originalSize = mix(3.35 - aParameters.y * 1.55, 2.05 + aParameters.y * 0.8, uDark);
    float size = mix(originalSize * (0.72 + seed * 0.52) * uDensity, 1.7 + seed * 1.85, released);

    if (uRoute > 0.0) {
      bool approach = uRoute == 1.0;
      float q = clamp((uTravel - aFlow.w * 0.43) / 0.57, 0.0, 1.0);
      float gather = approach ? smoothstep(0.0, 0.46, q) : 1.0;
      float travel = approach ? smoothstep(0.34, 1.0, q) : q;
      pos = mix(pos, stream(travel), gather);
      float arrival = 1.0 - smoothstep(0.87, 1.0, travel);
      float emerge = approach ? 1.0 : smoothstep(0.0, 0.13, travel);
      float envelope = arrival * emerge;
      visible = mix(visible, smoothstep(60.0, 84.0, pos.y), gather);
      alpha = mix(alpha, (0.56 + seed * 0.44) * envelope, gather);
      size = mix(size, (2.0 + seed * 1.45) * envelope, gather);
      tone = mix(tone, 0.54 + aFlow.z * 0.42, gather);
    }
    vAlpha = visible * alpha;
    vTone = tone;
    vBurst = 0.0;
    vPortrait = 1.0 - released;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos.x, -pos.y, 0.0, 1.0);
    gl_PointSize = size * uDpr;
  }

  void main() {
    if (uExit > 0.0 || uRoute > 0.0) {
      flow();
      return;
    }
    float seed = aParameters.w;
    float p = uProgress;
    float localProgress = smoothstep(seed * 0.13, 0.86 + seed * 0.14, p);
    float burst = sin(localProgress * 3.14159265);
    float morph = smoothstep(0.22, 0.93, localProgress);
    float travel = smoothstep(0.08, 0.92, p);
    float idle = 1.0 - smoothstep(0.0, 0.31, p);

    vec3 robot = mix(position, rotateHead(position, uLook * idle), aParameters.z);
    robot.y += sin(uTime * 1.35) * 0.027 * idle;
    robot.x *= 1.0 + sin(uTime * 1.15) * 0.013 * idle * (1.0 - aParameters.z);
    robot += vec3(sin(uTime * 1.6 + seed * 70.0), cos(uTime * 1.2 + seed * 100.0), sin(uTime + seed * 50.0)) * 0.006 * idle;

    // Every particle keeps one identity through a deterministic, reversible arc.
    vec3 turbulence = vec3(
      sin(position.y * 6.0 + seed * 16.0 + p * 9.0),
      cos(position.x * 7.0 + seed * 12.0 + p * 11.0),
      sin(position.z * 8.0 + seed * 20.0 + p * 12.0)
    );
    vec3 cloud = mix(robot, aTarget, morph);
    cloud += (aScatter + turbulence * 0.22) * burst * uSpread;
    cloud.y -= 0.22 * burst;

    vec2 center = mix(uHeroCenter, uPortraitCenter, travel);
    float scale = mix(uHeroScale, uPortraitScale, travel);
    vec3 world = cloud * scale + vec3(center, 0.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);

    vTone = mix(aParameters.x, aParameters.y, morph);
    vBurst = burst;
    vPortrait = morph;
    float facing = mix(0.62 + 0.38 * smoothstep(-0.55, 0.48, robot.z), 1.0, morph);
    vAlpha = facing * (0.65 + seed * 0.35);
    float portraitSize = mix(3.35 - aParameters.y * 1.55, 2.05 + aParameters.y * 0.8, uDark);
    float size = mix(2.25 + aParameters.x * 1.35, portraitSize, morph);
    size *= (0.72 + seed * 0.52) * uDensity;
    gl_PointSize = (size + burst * 0.9) * uDpr;
  }
`;

export const fragmentShader = /* glsl */ `
  uniform vec3 uChart1;
  uniform vec3 uChart2;
  uniform vec3 uChart3;
  uniform vec3 uChart4;
  uniform vec3 uChart5;
  uniform float uDark;

  varying float vTone;
  varying float vAlpha;
  varying float vBurst;
  varying float vPortrait;

  void main() {
    float r = length(gl_PointCoord - vec2(0.5)) * 2.0;
    if (r > 1.0) discard;
    float core = 1.0 - smoothstep(0.12, 0.53, r);
    float halo = (1.0 - smoothstep(0.28, 1.0, r)) * mix(0.21, 0.52, uDark);

    vec3 low = mix(uChart5, uChart4, smoothstep(0.0, 0.32, vTone));
    vec3 mid = mix(low, uChart3, smoothstep(0.22, 0.6, vTone));
    vec3 high = mix(uChart2, uChart1, smoothstep(0.68, 1.0, vTone));
    vec3 color = mix(mid, high, smoothstep(0.48, 0.85, vTone));
    color = mix(color, uChart1, uDark * (1.0 - vTone) * mix(0.20, 0.11, vPortrait));
    color = mix(color, uChart1, vBurst * 0.24 * uDark);
    // Dark features need greater coverage on a light background to retain the
    // illustration's eyes, glasses, hair and facial contours in both themes.
    float portraitDetail = mix(1.0 - vTone * 0.57, 0.53 + vTone * 0.47, uDark);
    float detail = mix(0.74 + vTone * 0.26, portraitDetail, vPortrait);
    float alpha = min(1.0, (core + halo) * vAlpha * detail * mix(1.0, 0.84, vBurst));
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;
