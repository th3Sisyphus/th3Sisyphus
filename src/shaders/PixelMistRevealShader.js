// src/shaders/PixelMistRevealShader.js
// Exclusive cursor-driven pixel-mist reveal shader for the 3D Glass Crystal sections.
// Uses a dynamic trail texture that smoothly heals within ~1.5–2 seconds after cursor stops.

export const pixelMistVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const pixelMistFragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform sampler2D uTrailMap;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec3 uBaseColor;
  uniform vec3 uAccentColor;
  uniform float uOpacity;

  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    // Aspect-cover UV so hidden artwork never stretches
    vec2 uv = vUv;
    float trail = texture2D(uTrailMap, uv).r;

    // Quantized pixel-grain coordinates for organic feathered pixel-mist erosion
    vec2 pixelGrid = floor(uv * vec2(180.0, 110.0)) / vec2(180.0, 110.0);
    float grain = hash21(pixelGrid + floor(uTime * 6.0) * 0.01);
    float mist = valueNoise(uv * 8.5 + vec2(uTime * 0.05, -uTime * 0.04));

    // Irregular feathered threshold — never a hard circular hole
    float reveal = smoothstep(0.12, 0.58, trail + (mist - 0.5) * 0.34 + (grain - 0.5) * 0.18);

    // Subtle edge ember/spiritual rim where pixel mist is actively parting
    float rim = smoothstep(0.06, 0.25, reveal) * (1.0 - smoothstep(0.25, 0.72, reveal));

    // Sample hidden artwork with faint pixel dither while revealing
    vec2 sampleUv = mix(pixelGrid, uv, reveal);
    vec3 artwork = texture2D(uTexture, sampleUv).rgb;

    // Dark obsidian mist cover hides artwork completely initially
    vec3 mistColor = uBaseColor + uAccentColor * (mist * 0.06 + grain * 0.03);
    vec3 finalColor = mix(mistColor, artwork, reveal * 0.92);
    finalColor += uAccentColor * rim * (0.28 + grain * 0.18);

    // Soft outer vignette blend
    float vig = 1.0 - smoothstep(0.35, 0.92, length((uv - 0.5) * vec2(1.3, 1.15)));
    finalColor *= mix(0.45, 1.0, vig);

    gl_FragColor = vec4(finalColor, uOpacity);
  }
`;
