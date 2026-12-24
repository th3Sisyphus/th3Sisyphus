// src/lib/particleShapes.js
// Deterministic seeded 3D voxel/pixel point-cloud generators.
// Every generator returns { positions: Float32Array, colors: Float32Array, scales: Float32Array }
// with exact length matching `count`, enabling seamless GPU morphing between shapes.

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Palette helpers (RGB 0..1)
const PALETTE = {
  bone: [0.957, 0.945, 0.918],
  ash: [0.60, 0.58, 0.54],
  slate: [0.22, 0.23, 0.30],
  obsidian: [0.10, 0.10, 0.15],
  crimson: [0.90, 0.14, 0.18],
  reiatsu: [1.0, 0.22, 0.34],
  amber: [0.96, 0.62, 0.05],
  goldLight: [0.99, 0.80, 0.35],
  cyan: [0.13, 0.83, 0.93],
  cyanSoft: [0.45, 0.92, 0.98],
};

function mixColor(a, b, t) {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function quantize(v, step) {
  return Math.round(v / step) * step;
}

/**
 * Stage 01 — Arcane Shonen Circular Seal (concentric engraved voxel rings & sigil).
 */
export function generateArcaneSeal(count = 14000, seed = 101) {
  const rand = mulberry32(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const scales = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const rChoice = rand();
    let x = 0, y = 0, z = 0;
    let col = PALETTE.bone;
    let s = 1.0;

    if (rChoice < 0.34) {
      // Outer main engraved ring
      const angle = rand() * Math.PI * 2;
      const radius = 1.72 + (rand() - 0.5) * 0.11;
      const tick = Math.abs(Math.sin(angle * 24)) > 0.86 ? 0.09 : 0.0;
      x = Math.cos(angle) * (radius + tick * (rand() - 0.3));
      y = Math.sin(angle) * (radius + tick * (rand() - 0.3));
      z = (rand() - 0.5) * 0.09;
      col = mixColor(PALETTE.amber, PALETTE.bone, rand() * 0.55);
      s = 0.85 + rand() * 0.9;
    } else if (rChoice < 0.60) {
      // Mid segmented ring with crimson rune arcs
      const angle = rand() * Math.PI * 2;
      const gap = Math.sin(angle * 6) > -0.25 ? 1 : 0;
      const radius = gap ? 1.24 + (rand() - 0.5) * 0.08 : 1.08 + (rand() - 0.5) * 0.05;
      x = Math.cos(angle) * radius;
      y = Math.sin(angle) * radius;
      z = (rand() - 0.5) * 0.12;
      col = gap ? mixColor(PALETTE.crimson, PALETTE.amber, rand() * 0.5) : PALETTE.ash;
      s = 0.75 + rand() * 1.1;
    } else if (rChoice < 0.80) {
      // Inner geometric 6-point hexagram lines
      const seg = Math.floor(rand() * 6);
      const t = rand();
      const triOffset = seg >= 3 ? Math.PI / 3 : 0;
      const a0 = triOffset + (seg % 3) * ((Math.PI * 2) / 3);
      const a1 = triOffset + ((seg + 1) % 3) * ((Math.PI * 2) / 3);
      const R = 1.02;
      x = Math.cos(a0) * R * (1 - t) + Math.cos(a1) * R * t + (rand() - 0.5) * 0.04;
      y = Math.sin(a0) * R * (1 - t) + Math.sin(a1) * R * t + (rand() - 0.5) * 0.04;
      z = (rand() - 0.5) * 0.08;
      col = mixColor(PALETTE.cyan, PALETTE.bone, rand() * 0.65);
      s = 0.7 + rand() * 0.9;
    } else {
      // Floating ambient orbital dust & core embers
      const angle = rand() * Math.PI * 2;
      const radius = rand() < 0.4 ? rand() * 0.36 : 1.9 + rand() * 1.4;
      x = Math.cos(angle) * radius;
      y = Math.sin(angle) * radius;
      z = (rand() - 0.5) * 0.85;
      col = rand() < 0.35 ? PALETTE.crimson : mixColor(PALETTE.amber, PALETTE.ash, rand());
      s = 0.5 + rand() * 1.1;
    }

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    colors[i * 3] = col[0];
    colors[i * 3 + 1] = col[1];
    colors[i * 3 + 2] = col[2];
    scales[i] = s;
  }

  return { positions, colors, scales };
}

/**
 * Stage 02 — Hooded / Cloaked Shonen "Developer / Architect" Bust Silhouette.
 * Slightly rotated 3/4 profile matching the iconic Lost Empires central figure composition.
 */
export function generateHoodedFigure(count = 14000, seed = 202) {
  const rand = mulberry32(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const scales = new Float32Array(count);

  const yaw = -0.32; // slight 3/4 turn toward viewer's right/upper-right light
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);

  for (let i = 0; i < count; i++) {
    const part = rand();
    let x = 0, y = 0, z = 0;
    let lit = 0.5;
    let accent = false;
    let isEdgeDust = false;

    if (part < 0.30) {
      // Hooded head (slightly oval, deep shadow cavity in front face, draped rim)
      const u = rand() * Math.PI * 2;
      const v = Math.acos(2 * rand() - 1);
      const rBase = 0.42 + (rand() < 0.12 ? 0.04 : 0.0);
      x = rBase * Math.sin(v) * Math.cos(u) * 0.90;
      y = rBase * Math.cos(v) * 1.12 + 0.55;
      z = rBase * Math.sin(v) * Math.sin(u) * 1.02;

      // Subtle hood peak pulling slightly backward/top
      if (y > 0.72 && z < 0.05) {
        z -= (y - 0.72) * 0.45;
        y += (y - 0.72) * 0.18;
      }

      // Hollow shadowed face opening on the front-left
      if (z > 0.18 && y > 0.34 && y < 0.74 && Math.abs(x) < 0.22) {
        z -= 0.16;
        lit = 0.08 + rand() * 0.12;
        if (rand() < 0.16 && Math.abs(y - 0.56) < 0.035 && Math.abs(Math.abs(x) - 0.09) < 0.03) {
          // Faint glowing spiritual cyan/crimson eyes inside shadow
          accent = true;
          lit = 0.95;
        }
      } else {
        lit = Math.max(0.18, Math.min(1.0, 0.42 + x * 1.15 + (y - 0.4) * 0.55 + z * 0.25));
      }
    } else if (part < 0.44) {
      // High collar / scarf wrapping neck & shoulders
      const angle = rand() * Math.PI * 2;
      const h = rand();
      const radius = 0.34 + (1 - h) * 0.18 + Math.sin(angle * 3) * 0.03;
      x = Math.cos(angle) * radius * 1.08;
      y = 0.02 + h * 0.26;
      z = Math.sin(angle) * radius * 0.85;
      lit = Math.max(0.15, 0.35 + x * 1.2 + h * 0.35);
      if (rand() < 0.14 && y > 0.18) accent = true;
    } else if (part < 0.91) {
      // Draped cloak / broad shoulders descending below frame
      const h = rand(); // 0 = bottom, 1 = shoulder line
      const yPos = -1.65 + h * 1.80;
      const width = 0.46 + (1 - h) * 0.74 + Math.sin(h * Math.PI) * 0.12;
      const depth = 0.30 + (1 - h) * 0.24;
      const angle = rand() * Math.PI * 2;

      // Natural cloth folds
      const fold = Math.sin(angle * 5 + h * 2.5) * 0.055 * (1.2 - h);
      const shell = 0.78 + rand() * 0.22;

      x = Math.cos(angle) * (width + fold) * shell;
      z = Math.sin(angle) * (depth + fold * 0.6) * shell;
      y = yPos + (rand() - 0.5) * 0.03;

      // Taper softly at very bottom
      if (h < 0.14 && rand() > h / 0.14) {
        y -= rand() * 0.25;
        isEdgeDust = true;
      }

      // Rim light strongest from upper-right
      lit = Math.max(0.14, Math.min(1.0, 0.30 + (x / Math.max(width, 0.1)) * 0.52 + h * 0.35 + (rand() - 0.5) * 0.12));
    } else {
      // Porous scattered floating pixel-grains drifting around silhouette edges
      isEdgeDust = true;
      const angle = rand() * Math.PI * 2;
      const spread = 0.55 + rand() * 0.75;
      y = -1.3 + rand() * 2.35;
      x = Math.cos(angle) * spread * (y > 0.2 ? 0.68 : 1.15);
      z = (rand() - 0.5) * 0.85;
      lit = 0.45 + rand() * 0.55;
      if (rand() < 0.32) accent = true;
    }

    // Subtle voxel quantization for crisp anime-pixel sculpture feel
    const qStep = isEdgeDust ? 0.008 : 0.016;
    x = quantize(x, qStep);
    y = quantize(y, qStep);
    z = quantize(z, qStep);

    // Apply 3/4 yaw rotation
    const rx = x * cosY + z * sinY;
    const rz = -x * sinY + z * cosY;

    positions[i * 3] = rx;
    positions[i * 3 + 1] = y - 0.05;
    positions[i * 3 + 2] = rz;

    // Dark-shonen warm sand-ash + obsidian core + selective crimson/amber/cyan energy
    let col;
    if (accent) {
      col = y > 0.35 && y < 0.75 ? PALETTE.cyan : rand() < 0.6 ? PALETTE.crimson : PALETTE.amber;
    } else if (lit > 0.74) {
      col = mixColor(PALETTE.bone, PALETTE.amber, (lit - 0.74) * 1.6);
    } else if (lit > 0.42) {
      col = mixColor(PALETTE.ash, PALETTE.bone, (lit - 0.42) / 0.32);
    } else {
      col = mixColor(PALETTE.obsidian, PALETTE.slate, lit / 0.42);
    }

    colors[i * 3] = col[0];
    colors[i * 3 + 1] = col[1];
    colors[i * 3 + 2] = col[2];
    scales[i] = isEdgeDust ? 0.55 + rand() * 0.9 : 0.75 + rand() * 0.95;
  }

  return { positions, colors, scales };
}

/**
 * Stage 06 — 3D Voxel Monument Sculptures for the 5 Portfolio Projects.
 */
export function generateMonument(type = 'turret', count = 14000, seed = 303) {
  const rand = mulberry32(seed);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const scales = new Float32Array(count);

  const q = (v) => quantize(v, 0.032);

  for (let i = 0; i < count; i++) {
    let x = 0, y = 0, z = 0;
    let col = PALETTE.bone;
    let s = 0.8 + rand() * 0.8;

    // Shared circular voxel platform base (14% of particles)
    if (i < count * 0.14) {
      const a = rand() * Math.PI * 2;
      const r = 0.55 + Math.sqrt(rand()) * 1.05;
      x = Math.cos(a) * r;
      y = -1.08 + (rand() < 0.25 ? 0.08 : 0.0);
      z = Math.sin(a) * r;
      col = r > 1.38 ? PALETTE.amber : mixColor(PALETTE.obsidian, PALETTE.slate, rand());
      s = 0.7 + rand() * 0.6;
    } else if (type === 'turret') {
      // Wave of Zombies: voxel survival shrine turret + glowing cyan cross-ring
      const p = rand();
      if (p < 0.35) {
        // Armored octagonal base tower
        const a = Math.floor(rand() * 8) * (Math.PI / 4) + (rand() - 0.5) * 0.3;
        const h = rand();
        const r = 0.58 - h * 0.18;
        x = Math.cos(a) * r;
        y = -1.0 + h * 1.15;
        z = Math.sin(a) * r;
        col = mixColor(PALETTE.slate, PALETTE.bone, h * 0.5);
      } else if (p < 0.62) {
        // Twin energy barrel + housing
        x = (rand() - 0.5) * 0.42;
        y = 0.25 + (rand() - 0.5) * 0.28;
        z = -0.15 + rand() * 1.05;
        col = z > 0.6 ? PALETTE.cyan : mixColor(PALETTE.bone, PALETTE.ash, rand());
      } else if (p < 0.85) {
        // Tactical threat shield ring (crimson & cyan)
        const a = rand() * Math.PI * 2;
        const r = 1.08 + (rand() - 0.5) * 0.06;
        x = Math.cos(a) * r;
        y = -0.82 + Math.sin(a * 4) * 0.05;
        z = Math.sin(a) * r;
        col = rand() < 0.5 ? PALETTE.crimson : PALETTE.cyan;
      } else {
        // Floating survival energy sparks
        x = (rand() - 0.5) * 2.2;
        y = -0.8 + rand() * 2.0;
        z = (rand() - 0.5) * 2.0;
        col = rand() < 0.6 ? PALETTE.cyanSoft : PALETTE.crimson;
        s = 0.55 + rand() * 0.7;
      }
    } else if (type === 'reactor') {
      // CBAM: industrial eco-reactor twin towers + orbiting sensor data prism
      const p = rand();
      if (p < 0.46) {
        const side = rand() < 0.5 ? -0.58 : 0.58;
        const h = rand();
        const a = rand() * Math.PI * 2;
        const waist = 0.30 + Math.pow(h - 0.58, 2) * 0.75;
        x = side + Math.cos(a) * waist;
        y = -1.0 + h * 1.75;
        z = Math.sin(a) * waist;
        col = h > 0.86 ? PALETTE.amber : mixColor(PALETTE.slate, PALETTE.bone, h * 0.45);
      } else if (p < 0.76) {
        // Center floating data octahedron prism
        const u = rand() * 2 - 1;
        const v = rand() * 2 - 1;
        const rem = Math.max(0, 1 - Math.abs(u) - Math.abs(v));
        const sign = rand() < 0.5 ? 1 : -1;
        x = u * 0.48;
        y = 0.25 + sign * rem * 0.65;
        z = v * 0.48;
        col = mixColor(PALETTE.cyan, PALETTE.amber, Math.abs(y - 0.25));
      } else {
        // Horizontal emission telemetry rings
        const ringIdx = Math.floor(rand() * 3);
        const a = rand() * Math.PI * 2;
        const r = 0.75 + ringIdx * 0.26;
        x = Math.cos(a) * r;
        y = -0.35 + ringIdx * 0.48;
        z = Math.sin(a) * r;
        col = ringIdx === 1 ? PALETTE.amber : PALETTE.cyan;
      }
    } else if (type === 'tome') {
      // Celoteh: open glowing folklore storybook + rising voice-wave spiral
      const p = rand();
      if (p < 0.50) {
        const side = rand() < 0.5 ? -1 : 1;
        const u = rand(); // page span outward
        const v = rand() * 2 - 1; // top-bottom along page
        x = side * u * 0.92;
        y = -0.35 + Math.sin(u * Math.PI) * 0.26 + v * 0.16;
        z = v * 0.68;
        col = mixColor(PALETTE.bone, PALETTE.amber, u * 0.55);
      } else if (p < 0.80) {
        // Rising harmonic voice-wave helix
        const t = rand();
        const a = t * Math.PI * 6;
        const r = 0.25 + (1 - t) * 0.52;
        x = Math.cos(a) * r;
        y = -0.1 + t * 1.55;
        z = Math.sin(a) * r;
        col = mixColor(PALETTE.amber, PALETTE.cyan, t);
      } else {
        // Pedestal sparks / origami fireflies
        x = (rand() - 0.5) * 1.8;
        y = -0.7 + rand() * 2.0;
        z = (rand() - 0.5) * 1.4;
        col = rand() < 0.55 ? PALETTE.goldLight : PALETTE.cyanSoft;
        s = 0.55 + rand() * 0.75;
      }
    } else if (type === 'cube') {
      // Kameka: nested architectural wireframe voxel cube + warm inner lantern core
      const p = rand();
      if (p < 0.45) {
        // Outer hollow cube edges
        const edge = Math.floor(rand() * 12);
        const t = rand() * 2 - 1;
        const E = 0.82;
        const b1 = edge % 2 === 0 ? E : -E;
        const b2 = edge % 4 < 2 ? E : -E;
        if (edge < 4) { x = t * E; y = b1; z = b2; }
        else if (edge < 8) { x = b1; y = t * E; z = b2; }
        else { x = b1; y = b2; z = t * E; }
        col = mixColor(PALETTE.amber, PALETTE.bone, rand() * 0.4);
      } else if (p < 0.82) {
        // Inner stepped lattice cube (warm café glow)
        const face = Math.floor(rand() * 6);
        const u = (rand() * 2 - 1) * 0.48;
        const v = (rand() * 2 - 1) * 0.48;
        const d = 0.48;
        if (face === 0) { x = d; y = u; z = v; }
        else if (face === 1) { x = -d; y = u; z = v; }
        else if (face === 2) { x = u; y = d; z = v; }
        else if (face === 3) { x = u; y = -d; z = v; }
        else if (face === 4) { x = u; y = v; z = d; }
        else { x = u; y = v; z = -d; }
        col = rand() < 0.3 ? PALETTE.cyan : mixColor(PALETTE.amber, PALETTE.goldLight, rand());
      } else {
        // Outer tilted orbital ring
        const a = rand() * Math.PI * 2;
        x = Math.cos(a) * 1.25;
        y = Math.sin(a) * 0.35;
        z = Math.sin(a) * 1.25;
        col = PALETTE.cyan;
      }
      y += 0.1;
    } else {
      // CMS KnowledgeHub: towering archive monolith pillars + floating data tablets
      const p = rand();
      if (p < 0.52) {
        // Central grand monolith slab
        const face = Math.floor(rand() * 4);
        const u = (rand() * 2 - 1) * 0.42;
        const h = rand();
        y = -1.0 + h * 2.05;
        if (face === 0) { x = u; z = 0.22; }
        else if (face === 1) { x = u; z = -0.22; }
        else if (face === 2) { x = 0.42; z = u * 0.52; }
        else { x = -0.42; z = u * 0.52; }
        col = Math.abs(Math.sin(y * 10)) > 0.8 ? PALETTE.cyan : mixColor(PALETTE.slate, PALETTE.bone, h * 0.5);
      } else if (p < 0.82) {
        // Orbiting floating archive tablets
        const tab = Math.floor(rand() * 5);
        const a = tab * ((Math.PI * 2) / 5);
        const cx = Math.cos(a) * 0.98;
        const cz = Math.sin(a) * 0.98;
        const cy = -0.25 + (tab % 3) * 0.4;
        x = cx + (rand() - 0.5) * 0.26;
        y = cy + (rand() - 0.5) * 0.36;
        z = cz + (rand() - 0.5) * 0.08;
        col = tab % 2 === 0 ? PALETTE.amber : PALETTE.cyan;
      } else {
        // Vertical index beams linking tablets
        const beam = Math.floor(rand() * 5);
        const a = beam * ((Math.PI * 2) / 5);
        const t = rand();
        x = Math.cos(a) * (0.35 + t * 0.62);
        y = -0.15 + t * 0.45;
        z = Math.sin(a) * (0.35 + t * 0.62);
        col = PALETTE.cyanSoft;
        s = 0.55 + rand() * 0.5;
      }
    }

    positions[i * 3] = q(x);
    positions[i * 3 + 1] = q(y);
    positions[i * 3 + 2] = q(z);
    colors[i * 3] = col[0];
    colors[i * 3 + 1] = col[1];
    colors[i * 3 + 2] = col[2];
    scales[i] = s;
  }

  return { positions, colors, scales };
}
