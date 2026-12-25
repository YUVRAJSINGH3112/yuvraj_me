export const vertexShader = /* glsl */ `
  attribute vec3 aTarget;
  attribute vec4 aParameters;
  attribute vec3 aScatter;

  uniform float uProgress;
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

  void main() {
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
