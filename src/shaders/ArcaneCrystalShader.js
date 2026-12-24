// src/shaders/ArcaneCrystalShader.js
// Faceted 3D glass crystal shell + interior parallax diorama shaders for Stage 04.

export const crystalShellVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uHover;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Subtle liquid harmonic ripple on hover
    float ripple = sin(pos.y * 5.0 + uTime * 3.0) * cos(pos.x * 4.0 + uTime * 2.3);
    pos += normal * ripple * 0.025 * uHover;

    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPos.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const crystalShellFragmentShader = /* glsl */ `
  uniform vec3 uAccent;
  uniform vec3 uSecondary;
  uniform float uHover;
  uniform float uTime;
  uniform float uOpacity;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying vec2 vUv;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewDir);

    // Physical Fresnel rim
    float ndv = max(dot(N, V), 0.0);
    float fresnel = pow(1.0 - ndv, 2.6);

    // Faceted specular reflection from upper-right warm light & secondary left fill
    vec3 lightKey = normalize(vec3(0.7, 0.8, 0.6));
    vec3 lightRim = normalize(vec3(-0.8, -0.3, 0.5));
    vec3 H1 = normalize(lightKey + V);
    vec3 H2 = normalize(lightRim + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 42.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 22.0);

    // Subtle chromatic crystal glint along beveled ridges
    float shimmer = 0.5 + 0.5 * sin(vWorldPos.y * 4.0 + vWorldPos.x * 3.0 + uTime * 1.4);
    vec3 rimCol = mix(uAccent, uSecondary, shimmer * 0.6 + 0.2);

    vec3 color = rimCol * (fresnel * (0.95 + uHover * 0.65));
    color += vec3(1.0, 0.96, 0.88) * spec1 * (0.65 + uHover * 0.45);
    color += uSecondary * spec2 * 0.35;

    // Slight tinted glass veil while keeping inner diorama crystal-clear
    float alpha = clamp((fresnel * 0.72 + spec1 * 0.55 + spec2 * 0.25 + 0.08) * uOpacity, 0.0, 0.92);
    gl_FragColor = vec4(color, alpha);
  }
`;

export const crystalInnerVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const crystalInnerFragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec2 uParallax;
  uniform float uHover;
  uniform float uTime;
  uniform vec3 uAccent;
  uniform float uOpacity;

  varying vec2 vUv;

  void main() {
    // Refracted liquid magnification & independent parallax depth
    vec2 centered = vUv - 0.5;
    float r = length(centered);
    float zoom = mix(1.06, 0.96, uHover);
    float warp = sin(r * 10.0 - uTime * 2.2) * 0.012 * uHover;

    vec2 uv = centered * zoom + 0.5 + uParallax * 0.07 + centered * warp;
    uv = clamp(uv, 0.01, 0.99);

    // Subtle chromatic edge split on hover (glass refraction feel)
    float chroma = (0.002 + 0.007 * uHover) * r;
    float cr = texture2D(uTexture, uv + vec2(chroma, 0.0)).r;
    float cg = texture2D(uTexture, uv).g;
    float cb = texture2D(uTexture, uv - vec2(chroma, 0.0)).b;
    vec3 col = vec3(cr, cg, cb);

    // Faceted crystal mask so inner diorama tapers smoothly inside shell
    float edgeMask = 1.0 - smoothstep(0.38, 0.53, max(abs(centered.x) * 1.18, abs(centered.y) * 0.92));
    col += uAccent * (1.0 - edgeMask) * 0.25;

    gl_FragColor = vec4(col, edgeMask * uOpacity);
  }
`;
