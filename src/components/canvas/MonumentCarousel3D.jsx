'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { projectsData } from '@/data/portfolioData';
import { generateMonument } from '@/lib/particleShapes';
import {
  voxelParticleVertexShader,
  voxelParticleFragmentShader,
} from '@/shaders/VoxelParticleShader';

const SCULPT_COUNT = 12000;

const monumentBackdropVert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const monumentBackdropFrag = /* glsl */ `
  uniform sampler2D uTexA;
  uniform sampler2D uTexB;
  uniform float uMix;
  uniform float uOpacity;
  uniform float uTime;

  varying vec2 vUv;

  void main() {
    vec2 centered = vUv - 0.5;
    // Slight breathing zoom + feathered dark edges so the 16:9 artwork blends naturally into obsidian
    vec2 uv = centered * 0.96 + 0.5;
    vec3 colA = texture2D(uTexA, uv).rgb;
    vec3 colB = texture2D(uTexB, uv).rgb;
    vec3 col = mix(colA, colB, smoothstep(0.0, 1.0, uMix));

    // Darken slightly so the foreground 3D voxel particle monument pops crisply
    col *= 0.62;

    // Subtle horizontal scanline pixel sheen for dark-shonen hologram feel
    float scan = 0.94 + 0.06 * sin(vUv.y * 220.0 + uTime * 1.4);
    col *= scan;

    // Irregular soft elliptical vignette around the framed relic artwork
    float edgeX = smoothstep(0.50, 0.24, abs(centered.x));
    float edgeY = smoothstep(0.50, 0.22, abs(centered.y));
    float mask = edgeX * edgeY;

    gl_FragColor = vec4(col, mask * uOpacity);
  }
`;

export default function MonumentCarousel3D({ stageRef, mouseRef, mouseVelRef, activeProjectIndex }) {
  const groupRef = useRef();
  const pointsRef = useRef();
  const matRef = useRef();
  const backdropRef = useRef();
  const backdropMatRef = useRef();
  const platformMatRef = useRef();
  const morphRef = useRef({ progress: 1, fromIdx: 0, toIdx: 0 });
  const lastIdxRef = useRef(activeProjectIndex);

  // Load all 5 cohesive 3D Anime Pixel project artworks
  const projectTextures = useTexture(
    projectsData.map((p) => p.pixelImage || p.image)
  );

  // Precompute all 5 voxel monument point clouds once
  const sculptures = useMemo(() => {
    return projectsData.map((p, idx) => generateMonument(p.sculptType, SCULPT_COUNT, 300 + idx * 77));
  }, []);

  const { geometry, uniforms } = useMemo(() => {
    const first = sculptures[0];
    const seeds = new Float32Array(SCULPT_COUNT);
    for (let i = 0; i < SCULPT_COUNT; i++) {
      seeds[i] = Math.abs(Math.sin(i * 19.19 + 41.31) * 43758.5453) % 1;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(first.positions), 3));
    geo.setAttribute('aTarget', new THREE.BufferAttribute(new Float32Array(first.positions), 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(first.colors), 3));
    geo.setAttribute('aTargetColor', new THREE.BufferAttribute(new Float32Array(first.colors), 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(new Float32Array(first.scales), 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const u = {
      uTime: { value: 0 },
      uMorph: { value: 1 },
      uExpand: { value: 0 },
      uPixelRatio: { value: Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2) },
      uSize: { value: 3.35 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uMouseVel: { value: new THREE.Vector2(0, 0) },
      uMouseActive: { value: 0 },
      uScatterRadius: { value: 0.25 },
      uScatterStrength: { value: 0.36 },
      uEnergyColorA: { value: new THREE.Color('#f59e0b') },
      uEnergyColorB: { value: new THREE.Color('#22d3ee') },
    };
    return { geometry: geo, uniforms: u };
  }, [sculptures]);

  const backdropUniforms = useMemo(
    () => ({
      uTexA: { value: projectTextures[0] },
      uTexB: { value: projectTextures[0] },
      uMix: { value: 1 },
      uOpacity: { value: 0 },
      uTime: { value: 0 },
    }),
    [projectTextures]
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  // Trigger fluid GPU morph & backdrop crossfade when user changes carousel slide
  useEffect(() => {
    if (activeProjectIndex === lastIdxRef.current) return;
    const fromData = sculptures[lastIdxRef.current];
    const toData = sculptures[activeProjectIndex];

    geometry.attributes.position.array.set(fromData.positions);
    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.aColor.array.set(fromData.colors);
    geometry.attributes.aColor.needsUpdate = true;

    geometry.attributes.aTarget.array.set(toData.positions);
    geometry.attributes.aTarget.needsUpdate = true;
    geometry.attributes.aTargetColor.array.set(toData.colors);
    geometry.attributes.aTargetColor.needsUpdate = true;

    if (backdropMatRef.current?.uniforms) {
      backdropMatRef.current.uniforms.uTexA.value = projectTextures[lastIdxRef.current];
      backdropMatRef.current.uniforms.uTexB.value = projectTextures[activeProjectIndex];
      backdropMatRef.current.uniforms.uMix.value = 0;
    }

    morphRef.current = { progress: 0, fromIdx: lastIdxRef.current, toIdx: activeProjectIndex };
    lastIdxRef.current = activeProjectIndex;
  }, [activeProjectIndex, geometry, sculptures, projectTextures]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const stage = stageRef.current;
    const vis = THREE.MathUtils.clamp(1.0 - Math.abs(stage - 5.0) * 1.25, 0, 1);

    groupRef.current.visible = vis > 0.01;
    if (!groupRef.current.visible) return;

    // Advance morph smoothly (~1.1s)
    if (morphRef.current.progress < 1) {
      morphRef.current.progress = Math.min(1, morphRef.current.progress + delta * 0.92);
    }

    if (matRef.current?.uniforms) {
      const u = matRef.current.uniforms;
      u.uTime.value = state.clock.elapsedTime;
      u.uMorph.value = morphRef.current.progress;
      u.uExpand.value = 1.0 - vis;
      u.uMouse.value.set(mouseRef.current.x, mouseRef.current.y);
      u.uMouseVel.value.set(mouseVelRef.current.x, mouseVelRef.current.y);
      u.uMouseActive.value = vis > 0.5 ? 1.0 : 0.0;
    }

    // Crossfade & gently parallax the project pixel-art diorama behind the sculpture
    if (backdropMatRef.current?.uniforms) {
      const bu = backdropMatRef.current.uniforms;
      bu.uMix.value = morphRef.current.progress;
      bu.uOpacity.value = vis * 0.78;
      bu.uTime.value = state.clock.elapsedTime;
    }
    if (backdropRef.current) {
      backdropRef.current.position.x = THREE.MathUtils.lerp(
        backdropRef.current.position.x,
        mouseRef.current.x * -0.22,
        Math.min(1, delta * 3.0)
      );
      backdropRef.current.position.y = THREE.MathUtils.lerp(
        backdropRef.current.position.y,
        0.15 + mouseRef.current.y * -0.14,
        Math.min(1, delta * 3.0)
      );
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.16 + mouseRef.current.x * 0.25;
      pointsRef.current.rotation.x = -mouseRef.current.y * 0.08;
    }
    if (platformMatRef.current) {
      platformMatRef.current.opacity = vis * 0.48;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.05, 0]}>
      {/* Recessed 3D Anime Pixel project artwork backdrop (crossfades with morph) */}
      <mesh ref={backdropRef} position={[0, 0.15, -1.75]}>
        <planeGeometry args={[7.8, 4.4]} />
        <shaderMaterial
          ref={backdropMatRef}
          vertexShader={monumentBackdropVert}
          fragmentShader={monumentBackdropFrag}
          uniforms={backdropUniforms}
          transparent
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* GPU morphing voxel monument sculpture */}
      <points ref={pointsRef} geometry={geometry} scale={[1.22, 1.22, 1.22]}>
        <shaderMaterial
          ref={matRef}
          vertexShader={voxelParticleVertexShader}
          fragmentShader={voxelParticleFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </points>

      {/* Subtle circular altar base ring under the monument */}
      <mesh position={[0, -1.36, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.65, 1.72, 64]} />
        <meshBasicMaterial
          ref={platformMatRef}
          color="#f59e0b"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
