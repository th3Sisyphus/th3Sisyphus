// src/shaders/VoxelParticleShader.js
// Crisp square GPU voxel/pixel particles with morphing, organic spiritual drift,
// cursor velocity scattering + color energy reaction, and Hero-to-Gallery expansion.

export const voxelParticleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uExpand;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform vec2 uMouse;       // NDC (-1..1)
  uniform vec2 uMouseVel;    // NDC velocity
  uniform float uMouseActive;
  uniform float uScatterRadius;
  uniform float uScatterStrength;
  uniform vec3 uEnergyColorA;
  uniform vec3 uEnergyColorB;

  attribute vec3 aTarget;
  attribute vec3 aColor;
  attribute vec3 aTargetColor;
  attribute float aScale;
  attribute float aSeed;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vEnergy;

  // Lightweight trig-based pseudo-curl turbulence
  vec3 organicDrift(vec3 p, float t, float seed) {
    float fx = sin(p.y * 2.1 + t * 0.85 + seed * 6.2831);
    float fy = cos(p.x * 1.9 + t * 0.72 + seed * 4.7123);
    float fz = sin((p.x + p.z) * 1.7 + t * 0.95 + seed * 3.1415);
    return vec3(fx, fy, fz);
  }

  void main() {
    float m = smoothstep(0.0, 1.0, uMorph);

    // Mid-flight swirl during morph transitions
    float arc = sin(m * 3.14159265);
    vec3 basePos = mix(position, aTarget, m);
    vec3 baseColor = mix(aColor, aTargetColor, m);

    // Swirl outward slightly along an angled orbital vector while morphing
    float angle = aSeed * 6.2831853 + m * 2.2;
    vec3 swirl = vec3(cos(angle), sin(angle * 0.7) * 0.65, sin(angle)) * arc * (0.45 + aSeed * 0.95);
    basePos += swirl;

    // Gentle idle organic turbulence
    vec3 drift = organicDrift(basePos, uTime, aSeed);
    basePos += drift * (0.028 + 0.018 * aSeed);

    // Subtle upward spiritual ember float for edge dust
    if (aSeed > 0.78) {
      basePos.y += fract(uTime * 0.14 + aSeed) * 0.22 - 0.11;
    }

    // Hero-to-Gallery camera dive expansion (Stage 03)
    if (uExpand > 0.001) {
      vec3 dir = normalize(basePos + vec3(0.001, 0.002, 0.001));
      basePos += dir * uExpand * (2.6 + aSeed * 3.8);
      basePos.z += uExpand * 2.4 * (0.4 + aSeed);
    }

    vec4 mvPosition = modelViewMatrix * vec4(basePos, 1.0);
    vec4 clipPos = projectionMatrix * mvPosition;
    vec2 ndc = clipPos.xy / max(clipPos.w, 0.0001);

    // Cursor scatter & energy reaction in screen space
    float energy = 0.0;
    if (uMouseActive > 0.01) {
      vec2 toParticle = ndc - uMouse;
      float dist = length(toParticle * vec2(1.35, 1.0));
      float falloff = smoothstep(uScatterRadius, 0.0, dist);
      float velMag = clamp(length(uMouseVel) * 18.0, 0.25, 2.2);

      if (falloff > 0.001) {
        vec2 pushDir = normalize(toParticle + vec2(0.0001, 0.0001));
        vec2 tangent = vec2(-pushDir.y, pushDir.x);
        vec2 disp = (pushDir * 0.65 + tangent * 0.35 * sin(uTime * 3.0 + aSeed * 12.0)) * falloff * uScatterStrength * velMag;
        disp += uMouseVel * falloff * 1.45;

        basePos.xy += disp;
        basePos.z += falloff * 0.42 * (aSeed - 0.25);

        mvPosition = modelViewMatrix * vec4(basePos, 1.0);
        energy = clamp(falloff * (0.85 + velMag * 0.4), 0.0, 1.0);
      }
    }

    // Color shift: affected particles glow warmly toward crimson / amber / cyan
    vec3 reactiveColor = mix(uEnergyColorA, uEnergyColorB, aSeed);
    vColor = mix(baseColor, reactiveColor, energy * 0.85);
    vEnergy = energy;

    // Fade gently when expanding past camera during Stage 03 transition
    float depthFade = smoothstep(-14.0, -2.5, mvPosition.z);
    vAlpha = clamp((0.72 + 0.28 * aSeed + energy * 0.3) * (1.0 - uExpand * 0.82) * depthFade, 0.0, 1.0);

    // Crisp perspective point sizing
    float pSize = uSize * aScale * uPixelRatio * (1.0 + energy * 0.55 + arc * 0.22);
    gl_PointSize = clamp(pSize * (4.6 / max(-mvPosition.z, 0.8)), 1.5, 16.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const voxelParticleFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vEnergy;

  void main() {
    // Crisp square voxel pixel (not a blurry circle)
    vec2 uv = gl_PointCoord;
    float edgeDist = max(abs(uv.x - 0.5), abs(uv.y - 0.5));
    if (edgeDist > 0.48) discard;

    // Subtle crisp inner highlight so particles feel like illuminated micro-voxels
    float innerBorder = smoothstep(0.48, 0.32, edgeDist);
    vec3 shaded = vColor * (0.88 + innerBorder * 0.24 + vEnergy * 0.35);

    gl_FragColor = vec4(shaded, vAlpha * smoothstep(0.49, 0.42, edgeDist));
  }
`;
